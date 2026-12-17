-- Lost and Found Box - D1 Schema

CREATE TABLE IF NOT EXISTS items (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT    NOT NULL,
  description TEXT    NOT NULL,
  image_data  TEXT    NOT NULL,  -- base64 encoded image data
  image_type  TEXT    NOT NULL,  -- MIME type, e.g. image/jpeg
  location    TEXT    NOT NULL,
  found_at    TEXT    NOT NULL,  -- ISO 8601 datetime
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  status      TEXT    NOT NULL DEFAULT 'unclaimed' -- unclaimed | pending | claimed
);

CREATE TABLE IF NOT EXISTS reclaim_requests (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id      INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  name         TEXT    NOT NULL,
  phone        TEXT    NOT NULL,
  note         TEXT    NOT NULL,
  status       TEXT    NOT NULL DEFAULT 'pending', -- pending | approved | rejected
  submitted_at TEXT    NOT NULL DEFAULT (datetime('now')),
  reviewed_at  TEXT
);

CREATE TABLE IF NOT EXISTS admin_credentials (
  id   INTEGER PRIMARY KEY CHECK (id = 1),
  hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  token      TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Default password is "admin123". Change it after first login by updating the hash.
-- SHA-256("admin123") = 240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9
INSERT OR IGNORE INTO admin_credentials (id, hash)
VALUES (1, '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9');
