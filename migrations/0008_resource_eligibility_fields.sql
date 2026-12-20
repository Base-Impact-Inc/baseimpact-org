-- Resource detail fields for eligibility, documents, languages, and access.
-- These power the directory's "Full details" panel and the 211-aligned data
-- model. Added after 0005 so the table already has the core third-party fields.

ALTER TABLE resources ADD COLUMN eligibility TEXT;
ALTER TABLE resources ADD COLUMN documents TEXT;
ALTER TABLE resources ADD COLUMN languages TEXT; -- JSON array of language codes/names
ALTER TABLE resources ADD COLUMN accessibility TEXT;

CREATE INDEX IF NOT EXISTS idx_resources_eligibility ON resources(eligibility);