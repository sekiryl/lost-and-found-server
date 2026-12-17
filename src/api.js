// ---- helpers ----------------------------------------------------------------

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function err(message, status = 400) {
  return json({ error: message }, status);
}

async function requireAdmin(request, env) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.replace('Bearer ', '').trim();
  if (!token) return false;
  const row = await env.DB.prepare(
    'SELECT token FROM admin_sessions WHERE token = ?'
  ).bind(token).first();
  return !!row;
}

// SHA-256 hex digest
async function sha256(text) {
  const buf = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(text)
  );
  return Array.from(new Uint8Array(buf))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// ---- router -----------------------------------------------------------------

export async function handleApi(request, env, url) {
  const method = request.method.toUpperCase();
  const path = url.pathname;

  // POST /api/admin/login
  if (method === 'POST' && path === '/api/admin/login') {
    return adminLogin(request, env);
  }

  // POST /api/admin/logout
  if (method === 'POST' && path === '/api/admin/logout') {
    return adminLogout(request, env);
  }

  // GET /api/items
  if (method === 'GET' && path === '/api/items') {
    return getItems(request, env, url);
  }

  // POST /api/items
  if (method === 'POST' && path === '/api/items') {
    return addItem(request, env);
  }

  // GET /api/items/:id
  const itemIdMatch = path.match(/^\/api\/items\/(\d+)$/);
  if (method === 'GET' && itemIdMatch) {
    return getItem(env, parseInt(itemIdMatch[1]));
  }

  // GET /api/items/:id/image
  const imageMatch = path.match(/^\/api\/items\/(\d+)\/image$/);
  if (method === 'GET' && imageMatch) {
    return getItemImage(env, parseInt(imageMatch[1]));
  }

  // POST /api/items/:id/reclaim
  const reclaimMatch = path.match(/^\/api\/items\/(\d+)\/reclaim$/);
  if (method === 'POST' && reclaimMatch) {
    return submitReclaim(request, env, parseInt(reclaimMatch[1]));
  }

  // GET /api/requests  (admin: all, or ?phone= for user tracking)
  if (method === 'GET' && path === '/api/requests') {
    return getRequests(request, env);
  }

  // GET /api/requests/mine?phone=xxx
  if (method === 'GET' && path === '/api/requests/mine') {
    return getMyRequests(request, env, url);
  }

  // PATCH /api/requests/:id  (admin approve/reject)
  const reqMatch = path.match(/^\/api\/requests\/(\d+)$/);
  if (method === 'PATCH' && reqMatch) {
    return reviewRequest(request, env, parseInt(reqMatch[1]));
  }

  // PATCH /api/items/:id  (admin edit)
  const itemMatch = path.match(/^\/api\/items\/(\d+)$/);
  if (method === 'PATCH' && itemMatch) {
    return editItem(request, env, parseInt(itemMatch[1]));
  }

  // DELETE /api/items/:id  (admin delete)
  if (method === 'DELETE' && itemMatch) {
    return deleteItem(request, env, parseInt(itemMatch[1]));
  }

  return err('Not found', 404);
}

// ---- admin auth -------------------------------------------------------------

async function adminLogin(request, env) {
  let body;
  try { body = await request.json(); } catch { return err('Invalid JSON'); }

  const { password } = body || {};
  if (!password) return err('Password required');

  const hash = await sha256(password);
  const row = await env.DB.prepare(
    'SELECT hash FROM admin_credentials WHERE id = 1'
  ).first();

  if (!row || row.hash !== hash) {
    return err('Invalid password', 401);
  }

  // Issue a session token
  const token = Array.from(
    crypto.getRandomValues(new Uint8Array(32)),
    b => b.toString(16).padStart(2, '0')
  ).join('');

  await env.DB.prepare(
    "INSERT INTO admin_sessions (token) VALUES (?)"
  ).bind(token).run();

  return json({ token });
}

async function adminLogout(request, env) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.replace('Bearer ', '').trim();
  if (token) {
    await env.DB.prepare('DELETE FROM admin_sessions WHERE token = ?').bind(token).run();
  }
  return json({ ok: true });
}

// ---- items ------------------------------------------------------------------

async function getItems(request, env, url) {
  const q = url.searchParams.get('q') || '';
  const status = url.searchParams.get('status') || '';

  let query = 'SELECT id, name, description, location, found_at, created_at, status FROM items';
  const params = [];
  const conditions = [];

  if (q) {
    conditions.push('(name LIKE ? OR description LIKE ? OR location LIKE ?)');
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (status) {
    conditions.push('status = ?');
    params.push(status);
  }

  if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
  query += ' ORDER BY created_at DESC';

  const { results } = await env.DB.prepare(query).bind(...params).all();
  return json(results);
}

async function getItem(env, id) {
  const row = await env.DB.prepare(
    'SELECT id, name, description, location, found_at, created_at, status FROM items WHERE id = ?'
  ).bind(id).first();
  if (!row) return err('Not found', 404);
  return json(row);
}

async function getItemImage(env, id) {
  const row = await env.DB.prepare(
    'SELECT image_data, image_type FROM items WHERE id = ?'
  ).bind(id).first();

  if (!row) return err('Not found', 404);

  const binary = Uint8Array.from(atob(row.image_data), c => c.charCodeAt(0));
  return new Response(binary, {
    headers: { 'Content-Type': row.image_type, 'Cache-Control': 'public, max-age=86400' },
  });
}

async function addItem(request, env) {
  let body;
  try { body = await request.json(); } catch { return err('Invalid JSON'); }

  const { name, description, image_data, image_type, location, found_at } = body || {};

  if (!name || !description || !image_data || !image_type || !location || !found_at) {
    return err('All fields are required');
  }

  if (!image_type.startsWith('image/')) return err('Invalid image type');
  if (image_data.length > 5 * 1024 * 1024 * 1.4) return err('Image too large (max 5 MB)');

  const result = await env.DB.prepare(
    `INSERT INTO items (name, description, image_data, image_type, location, found_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).bind(name.trim(), description.trim(), image_data, image_type, location.trim(), found_at).run();

  return json({ id: result.meta.last_row_id }, 201);
}

async function editItem(request, env, id) {
  const isAdmin = await requireAdmin(request, env);
  if (!isAdmin) return err('Unauthorized', 401);

  const item = await env.DB.prepare('SELECT id FROM items WHERE id = ?').bind(id).first();
  if (!item) return err('Item not found', 404);

  let body;
  try { body = await request.json(); } catch { return err('Invalid JSON'); }

  const { name, description, location, found_at, image_data, image_type } = body || {};

  // Build dynamic update — only fields that were sent
  const sets = [];
  const params = [];

  if (name        !== undefined) { sets.push('name = ?');        params.push(name.trim()); }
  if (description !== undefined) { sets.push('description = ?'); params.push(description.trim()); }
  if (location    !== undefined) { sets.push('location = ?');    params.push(location.trim()); }
  if (found_at    !== undefined) { sets.push('found_at = ?');    params.push(found_at); }
  if (image_data  !== undefined && image_type !== undefined) {
    if (!image_type.startsWith('image/')) return err('Invalid image type');
    if (image_data.length > 5 * 1024 * 1024 * 1.4) return err('Image too large (max 5 MB)');
    sets.push('image_data = ?', 'image_type = ?');
    params.push(image_data, image_type);
  }

  if (!sets.length) return err('Nothing to update');

  params.push(id);
  await env.DB.prepare(`UPDATE items SET ${sets.join(', ')} WHERE id = ?`).bind(...params).run();

  return json({ ok: true });
}

async function deleteItem(request, env, id) {
  const isAdmin = await requireAdmin(request, env);
  if (!isAdmin) return err('Unauthorized', 401);

  const item = await env.DB.prepare('SELECT id FROM items WHERE id = ?').bind(id).first();
  if (!item) return err('Item not found', 404);

  await env.DB.prepare('DELETE FROM items WHERE id = ?').bind(id).run();
  return json({ ok: true });
}

// ---- reclaim ----------------------------------------------------------------

async function submitReclaim(request, env, itemId) {
  const item = await env.DB.prepare(
    'SELECT id, status FROM items WHERE id = ?'
  ).bind(itemId).first();

  if (!item) return err('Item not found', 404);
  if (item.status === 'claimed') return err('Item already claimed');

  let body;
  try { body = await request.json(); } catch { return err('Invalid JSON'); }

  const { name, phone, note } = body || {};
  if (!name || !phone || !note) return err('Name, phone, and note are required');

  // Check for duplicate pending request from same phone
  const dup = await env.DB.prepare(
    "SELECT id FROM reclaim_requests WHERE item_id = ? AND phone = ? AND status = 'pending'"
  ).bind(itemId, phone.trim()).first();

  if (dup) return err('You already have a pending request for this item');

  await env.DB.prepare(
    `INSERT INTO reclaim_requests (item_id, name, phone, note) VALUES (?, ?, ?, ?)`
  ).bind(itemId, name.trim(), phone.trim(), note.trim()).run();

  // Mark item as pending if not already
  if (item.status === 'unclaimed') {
    await env.DB.prepare("UPDATE items SET status = 'pending' WHERE id = ?").bind(itemId).run();
  }

  return json({ ok: true }, 201);
}

// ---- requests ---------------------------------------------------------------

async function getRequests(request, env) {
  const isAdmin = await requireAdmin(request, env);
  if (!isAdmin) return err('Unauthorized', 401);

  const { results } = await env.DB.prepare(`
    SELECT r.id, r.name, r.phone, r.note, r.status, r.submitted_at, r.reviewed_at,
           i.name AS item_name, i.id AS item_id
    FROM reclaim_requests r
    JOIN items i ON i.id = r.item_id
    ORDER BY r.submitted_at DESC
  `).all();

  return json(results);
}

async function getMyRequests(request, env, url) {
  const phone = url.searchParams.get('phone') || '';
  if (!phone) return err('Phone number required');

  const { results } = await env.DB.prepare(`
    SELECT r.id, r.status, r.submitted_at, r.reviewed_at,
           i.name AS item_name, i.id AS item_id
    FROM reclaim_requests r
    JOIN items i ON i.id = r.item_id
    WHERE r.phone = ?
    ORDER BY r.submitted_at DESC
  `).bind(phone.trim()).all();

  return json(results);
}

async function reviewRequest(request, env, reqId) {
  const isAdmin = await requireAdmin(request, env);
  if (!isAdmin) return err('Unauthorized', 401);

  let body;
  try { body = await request.json(); } catch { return err('Invalid JSON'); }

  const { status } = body || {};
  if (!['approved', 'rejected'].includes(status)) {
    return err('Status must be "approved" or "rejected"');
  }

  const req = await env.DB.prepare(
    'SELECT id, item_id FROM reclaim_requests WHERE id = ?'
  ).bind(reqId).first();

  if (!req) return err('Request not found', 404);

  await env.DB.prepare(
    "UPDATE reclaim_requests SET status = ?, reviewed_at = datetime('now') WHERE id = ?"
  ).bind(status, reqId).run();

  if (status === 'approved') {
    await env.DB.prepare("UPDATE items SET status = 'claimed' WHERE id = ?")
      .bind(req.item_id).run();
    // Reject all other pending requests for the same item
    await env.DB.prepare(
      "UPDATE reclaim_requests SET status = 'rejected', reviewed_at = datetime('now') WHERE item_id = ? AND id != ? AND status = 'pending'"
    ).bind(req.item_id, reqId).run();
  } else {
    // If all requests for this item are rejected, revert item to unclaimed
    const pending = await env.DB.prepare(
      "SELECT COUNT(*) as cnt FROM reclaim_requests WHERE item_id = ? AND status = 'pending'"
    ).bind(req.item_id).first();
    if (pending.cnt === 0) {
      await env.DB.prepare("UPDATE items SET status = 'unclaimed' WHERE id = ?")
        .bind(req.item_id).run();
    }
  }

  return json({ ok: true });
}
