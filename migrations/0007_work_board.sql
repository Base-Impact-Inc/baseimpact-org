-- Job gig board (/find-work) + trade/give item marketplace (/trade).
CREATE TABLE IF NOT EXISTS gigs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Other',
  work_type TEXT NOT NULL DEFAULT 'Other',
  location TEXT,
  pay_text TEXT,
  summary TEXT NOT NULL,
  details TEXT,
  contact TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gigs_status_created ON gigs(status, created_at);
CREATE INDEX IF NOT EXISTS idx_gigs_category ON gigs(category);

CREATE TABLE IF NOT EXISTS marketplace_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Other',
  exchange TEXT NOT NULL DEFAULT 'trade',
  condition TEXT,
  location TEXT,
  description TEXT NOT NULL,
  details TEXT,
  contact TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_marketplace_items_status_created ON marketplace_items(status, created_at);
CREATE INDEX IF NOT EXISTS idx_marketplace_items_category ON marketplace_items(category);