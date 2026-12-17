#!/usr/bin/env node
// Seeds the remote database with test data.
// Usage: node scripts/seed-remote.js [base-url] [admin-password]
// Defaults: https://lfb.sekiryl.is-a.dev

import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT   = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE   = process.argv[2] || 'https://lfb.sekiryl.is-a.dev';
const PASS   = process.env.ADMIN_PASSWORD || process.argv[3];

if (!PASS) {
  console.error('Error: set the ADMIN_PASSWORD environment variable before running this script.');
  process.exit(1);
}

// ---- helpers ----------------------------------------------------------------

async function post(path, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(BASE + path, { method: 'POST', headers, body: JSON.stringify(body) });
  return res.json();
}

async function patch(path, body, token) {
  const res = await fetch(BASE + path, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
    body: JSON.stringify(body),
  });
  return res.json();
}

async function imageB64(filename) {
  // Look for prepared images in assets/seed/; fall back to a coloured placeholder.
  try {
    const buf = await readFile(join(ROOT, 'assets', 'seed', filename));
    return buf.toString('base64');
  } catch {
    return null;
  }
}

// A tiny unique-coloured 2x2 PNG as a last-resort placeholder (valid base64)
const PLACEHOLDER_COLORS = [
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAADklEQVQI12P4z8BQDwAEgAF/QualIQAAAABJRU5ErkJggg==', // dark
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAADklEQVQI12P4//9/AwAI/AL+hc2rNAAAAABJRU5ErkJggg==',
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAADklEQVQI12NgyM+vBwADggGAWjR9awAAAABJRU5ErkJggg==',
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAADklEQVQI12NgYmJqAAABBAABXiYXkAAAAABJRU5ErkJggg==',
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAADklEQVQI12NgAAIABQAABjAB6wAAAABJRU5ErkJggg==',
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAADklEQVQI12NgqK+vBwADggGBHRlT5QAAAABJRU5ErkJggg==',
];

// ---- seed data --------------------------------------------------------------

const ITEMS = [
  {
    // unclaimed
    name: 'Black Laptop Bag',
    description: 'Medium-sized black laptop bag with a yellow zipper pull. Has a small keychain attached. Appears to contain a charger.',
    image: 'laptop-bag.jpg',
    location: 'Library, 2nd floor study area',
    found_at: '2024-12-15T14:30',
  },
  {
    // unclaimed
    name: 'Wireless Earbuds Case',
    description: 'White earbuds charging case, no visible brand markings. One earbud still inside. Battery indicator shows half charge.',
    image: 'earbuds.jpg',
    location: 'Computer lab, Row C seat 7',
    found_at: '2024-12-16T11:00',
  },
  {
    // unclaimed
    name: 'Green Spiral Notebook',
    description: 'A5 green spiral notebook with handwritten notes inside, looks like chemistry or biology. Name written on the inside cover but partially smudged.',
    image: 'notebook.jpg',
    location: 'Canteen, table near the window',
    found_at: '2024-12-16T13:15',
  },
  {
    // unclaimed
    name: 'Key Bundle',
    description: 'Three keys on a metal ring with a small blue rubber fob. Looks like a room key, padlock key, and one unidentified key.',
    image: 'keys.jpg',
    location: 'Sports ground, near the bleachers',
    found_at: '2024-12-17T09:45',
  },
  {
    // pending — reclaim submitted, not yet reviewed
    name: 'Student ID Card',
    description: 'ID card issued by the college. Name and roll number visible. Department appears to be Computer Science.',
    image: 'id-card.jpg',
    location: 'Main gate security desk',
    found_at: '2024-12-17T08:30',
    reclaim: {
      name: 'Goro Takamura',
      phone: '+91 98765 43210',
      note: 'My roll number on the card is 22CS047 and the photo is mine. I lost it near the gate on Tuesday morning.',
    },
  },
  {
    // claimed — reclaim submitted and approved
    name: 'Black Umbrella',
    description: 'Standard black folding umbrella with a curved wooden handle. One of the panels has a small tear near the tip.',
    image: 'umbrella.jpg',
    location: 'Main building entrance, left umbrella stand',
    found_at: '2024-12-14T17:00',
    reclaim: {
      name: 'Linus Torvalds',
      phone: '+91 91234 56789',
      note: 'It has a small tear on the second panel from the right. I left it there after the rain on Saturday evening.',
    },
    approve: true,
  },
];

// ---- main -------------------------------------------------------------------

console.log(`Target: ${BASE}\n`);

// Admin login
process.stdout.write('Logging in as admin... ');
const { token, error: loginErr } = await post('/api/admin/login', { password: PASS });
if (!token) { console.error(`FAILED — ${loginErr}`); process.exit(1); }
console.log('OK');

const approveIds = [];

for (let i = 0; i < ITEMS.length; i++) {
  const item = ITEMS[i];
  process.stdout.write(`Adding "${item.name}"... `);

  const b64 = (await imageB64(item.image)) || PLACEHOLDER_COLORS[i % PLACEHOLDER_COLORS.length];
  const mime = item.image.endsWith('.png') ? 'image/png' : 'image/jpeg';

  const { id, error } = await post('/api/items', {
    name:        item.name,
    description: item.description,
    image_data:  b64,
    image_type:  mime,
    location:    item.location,
    found_at:    item.found_at,
  });

  if (!id) { console.error(`FAILED — ${error}`); continue; }
  console.log(`id=${id}`);

  if (item.reclaim) {
    process.stdout.write(`  Submitting reclaim for "${item.reclaim.name}"... `);
    const { ok, error: rErr } = await post(`/api/items/${id}/reclaim`, item.reclaim);
    if (!ok) { console.error(`FAILED — ${rErr}`); continue; }
    console.log('OK');

    if (item.approve) approveIds.push({ itemId: id, name: item.name });
  }
}

// Approve flagged requests
if (approveIds.length) {
  const { results } = await fetch(BASE + '/api/requests', {
    headers: { 'Authorization': 'Bearer ' + token },
  }).then(r => r.json()).then(data => ({ results: data }));

  for (const { itemId, name } of approveIds) {
    const req = results.find(r => r.item_id === itemId && r.status === 'pending');
    if (!req) { console.error(`Could not find pending request for "${name}"`); continue; }

    process.stdout.write(`  Approving reclaim for "${name}"... `);
    const { ok, error } = await patch(`/api/requests/${req.id}`, { status: 'approved' }, token);
    if (!ok) { console.error(`FAILED — ${error}`); continue; }
    console.log('OK');
  }
}

// Logout
await post('/api/admin/logout', {}, token);

console.log('\nDone. Summary:');
console.log('  4 unclaimed items');
console.log('  1 pending  (Student ID Card — reclaim from Arjun Sharma)');
console.log('  1 claimed  (Black Umbrella — approved for Priya Nair)');
