-- Provider-submitted resource listings.
-- Submissions are always stored as pending. Nothing is inserted into `resources`
-- until a staff member reviews the submission and adds the listing manually.

CREATE TABLE IF NOT EXISTS resource_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  organization TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  website TEXT,
  service_type TEXT NOT NULL,
  program_name TEXT,
  description TEXT NOT NULL,
  eligibility TEXT,
  documents TEXT,
  hours_text TEXT NOT NULL,
  address TEXT,
  city TEXT,
  state TEXT NOT NULL DEFAULT 'FL',
  zip TEXT,
  county TEXT,
  services TEXT NOT NULL DEFAULT '[]',
  languages TEXT NOT NULL DEFAULT '[]',
  accessibility TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  reviewed_at TEXT,
  reviewed_by TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_resource_submissions_status
  ON resource_submissions(status, created_at);
CREATE INDEX IF NOT EXISTS idx_resource_submissions_org
  ON resource_submissions(organization);