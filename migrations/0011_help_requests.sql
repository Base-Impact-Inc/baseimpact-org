-- Help requests: a person asks Base Impact for help applying or navigating.
-- These are reviewed by staff; they never publish anything to the directory.

CREATE TABLE IF NOT EXISTS help_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  need_type TEXT NOT NULL,
  situation TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  status TEXT NOT NULL DEFAULT 'new'
);

CREATE INDEX IF NOT EXISTS idx_help_requests_created ON help_requests(created_at);
CREATE INDEX IF NOT EXISTS idx_help_requests_status ON help_requests(status);