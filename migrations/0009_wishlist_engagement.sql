-- Wishlist engagement: visitor votes, suggestions, inventory, and giveaways.
-- Applied to the remote baseimpact-verify database; idempotent where possible.

CREATE TABLE IF NOT EXISTS wishlist_votes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id INTEGER NOT NULL,
  ip_hash TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(item_id, ip_hash)
);

CREATE INDEX IF NOT EXISTS idx_wishlist_votes_item ON wishlist_votes(item_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_votes_created ON wishlist_votes(created_at);

CREATE TABLE IF NOT EXISTS wishlist_suggestions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL DEFAULT 'other',
  name TEXT,
  email TEXT,
  message TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_wishlist_suggestions_created ON wishlist_suggestions(created_at);

-- Inventory is deliberately separate from the donation wishlist. `needed` is the
-- starter tranche from the public list; available/reserved/given_out are operational
-- counts updated by Base Impact staff. NULL available means "not reported yet".
CREATE TABLE IF NOT EXISTS wishlist_inventory (
  item_id INTEGER PRIMARY KEY,
  needed INTEGER NOT NULL DEFAULT 0,
  available INTEGER,
  reserved INTEGER NOT NULL DEFAULT 0,
  given_out INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT DEFAULT (datetime('now')),
  note TEXT
);

CREATE TABLE IF NOT EXISTS wishlist_giveaways (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id INTEGER,
  item_name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  recipient_area TEXT,
  partner TEXT,
  given_on TEXT NOT NULL,
  note TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_wishlist_giveaways_date ON wishlist_giveaways(given_on DESC);

-- Seed the starter tranche for every wishlist item. Available counts are intentionally
-- left NULL so the page does not present invented stock as real.
INSERT INTO wishlist_inventory (item_id, needed) VALUES
  (17, 1),
  (1, 1),
  (2, 1),
  (3, 1),
  (4, 1),
  (5, 1),
  (6, 1),
  (7, 1),
  (8, 1),
  (9, 1),
  (10, 1),
  (11, 1),
  (12, 1),
  (13, 1),
  (14, 1),
  (15, 2),
  (16, 2),
  (18, 1),
  (19, 1)
ON CONFLICT(item_id) DO NOTHING;

-- A real, published giveaway: two 2XL jackets & hoodies for a Scottsmoor neighbor
-- (see src/content/posts/donated-2xl-jackets.md). This gives the highlights feed
-- a genuine starting entry without inventing stock counts.
INSERT INTO wishlist_giveaways
  (item_name, quantity, recipient_area, partner, given_on, note)
VALUES
  (
    '2XL winter jackets & hoodies',
    2,
    'Scottsmoor, FL',
    'Base Impact volunteers',
    '2026-11-01',
    'From the donated-2xl-jackets story: two 2XL jackets and hoodies were given to neighbors.'
  )
ON CONFLICT DO NOTHING;