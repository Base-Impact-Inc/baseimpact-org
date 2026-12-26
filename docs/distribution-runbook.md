# Distribution & check-in runbook — `/operations`

**Scope.** `/operations` is a device-local MVP for staff and volunteers: check people in at
events and donation distribution days, record what was given, and export records. Data lives
in this browser (`localStorage`) on one device. It is not sent to a server and is not shown
to other visitors. This runbook covers the MVP and the path to a shared, multi-staff list.

## Before the event

- Decide what you will collect: a name or alias is enough. Do **not** enter SSNs, medical
  information, shelter addresses, or other sensitive data — the tool cannot protect a lost
  device.
- Ask before collecting names, e.g. *"We're keeping a sign-in sheet for this distribution.
  You can decline, or ask us to remove it later."* Record consent the same way you would for
  any paper sheet.
- Use a device you control. On a shared tablet/phone, tap **Lock** when done and **Clear all
  data** only after a verified export (see below).

## First-time setup (per device)

1. Open `https://baseimpact.org/operations/`.
2. Tap **New session**, enter a name (e.g. `December Distribution`), a type (`Event` or
   `Distribution day`), and the date, then **Create**.
3. If the event has items that are not in the catalog, add them under **Item catalog** with
   **Add item** (e.g. `Socks`, `hygiene kits`, `size L`).

## During the event

- Check someone in by typing a name in the check-in field and pressing **Check in**. An
  existing name is matched case-insensitively; a new name is added.
- Select a person, then tap items in the giving panel to record quantities. Use **Undo last**
  for the most recent entry and **Clear items** to reset that person's items.
- Keep the **Check In** tab open while handing out. Use **Report** for totals and the
  who-got-what table.
- Mistakes: correct the record before exporting; the exports reflect the current state, not
  a history of edits.

## After the event (do this before closing the device)

1. Switch to **Report**.
2. Export what you need:
   - **Attendance CSV** — who checked in.
   - **Distribution CSV** — what was given, per person.
   - **Export all data (JSON)** — the full backup (sessions, people, items).
3. Save the exports to the event folder or shared drive — not only on the device.
4. Compare the attendance count with the paper/whatever sign-in source, and the distribution
   totals with inventory or weights. Note any discrepancy on the event record.
5. On a shared device, tap **Lock** when finished. **Clear all data** erases this device's
   data; only do it after the exports are saved and verified. Note: the clear-all control
   lives on the lock screen (tap **Lock** first), not in the check-in view.
6. To move data to another device or restore, use **Import data (JSON)** with the exported
   file. Verified 2026-12-25 (`tests/operations.spec.mjs`): import **replaces** the device's
   sessions/people/items with the backup's — it does not merge — and it strips the PIN, so
   you must set a new PIN before the records appear. The JSON backup never contains PIN
   material. Export/import sit in a persistent **Backup / restore** card, so a restore works
   from a clean device with no session open (verified after the wipe, no placeholder
   session needed). The round trip is covered by `tests/operations.spec.mjs`; re-run it after
   any change to export or import.

## Data handling and retention

- Back up after every event; the device is the only copy until you export.
- Keep exports per your organization's retention policy; delete old exports when they expire.
- A lost or stolen device is a data-loss event: exported files off-device are the recovery
  path, which is why step 3 is not optional.
- Never put the exported PII into an unencrypted email or a public link. Use the org's
  approved storage and access controls.

## Moving to a shared, multi-staff list (not built yet)

The current MVP is intentionally single-device. A shared list needs a hosted backend with
multi-staff access, central storage, consent/export, and an audit trail. Options that fit
this stack:

- **Cloudflare Access + a D1 table** — same stack as the site; staff authenticate through
  Access, rows live in D1, and exports stay under org control.
- **Airtable / Google Sheets + n8n** — fast to stand up; use a shared drive with
  permissions, and keep the same consent, retention, and export rules.
- **Spreadsheet + shared drive** — lowest effort, weakest audit/permissions; acceptable only
  with a clear owner, access control, and a backup routine.

Until one of those exists, `/operations` stays device-local. Reconcile multiple devices by
exporting from each and merging in the shared sheet, keeping one canonical record and noting
the source device/time for each row. Do not merge duplicate check-ins silently — resolve
them against the sign-in source.

### Minimum shared-sheet schema (when you move off the MVP)

Use one workbook or Airtable base with these fields. Keep one canonical person row; check-ins
and distributions reference it.

| Table | Fields |
|---|---|
| `sessions` | `session_id`, `event_name`, `event_type` (Event / Distribution day), `event_date`, `location`, `created_by`, `created_at` |
| `people` | `person_id`, `display_name_or_alias`, `consent_recorded` (Yes / No / Unknown), `consent_date`, `consent_method` (paper / verbal / digital), `created_at` |
| `check_ins` | `session_id`, `person_id`, `checked_in_at`, `source_device` |
| `distributions` | `session_id`, `person_id`, `item_id`, `quantity`, `unit`, `given_at`, `source_device` |
| `items` | `item_id`, `name`, `unit`, `category` |
| `exports` | `export_id`, `generated_at`, `exported_by`, `schema_version`, `row_count`, `file_name` |

Rules:
- Capture consent before the first check-in for that person. The device-local MVP does not
  store a consent field, so record it on the paper sign-in or a separate consent line; do not
  backfill "Yes" from memory. Unknown consent means the row stays restricted and out of any
  wide export.
- Never put SSNs, medical information, shelter addresses, or other sensitive data in these
  fields. If a volunteer needs to record a need, use a separate restricted record with its own
  access controls.
- Merge duplicate people only against the paper sign-in source, and record the merge (old ID →
  new ID, who/when) in an audit note.
- Include `schema_version` and `generated_at` in every export so a sheet can be validated after
  import; keep the JSON backup as the restore path.
- Delete or anonymize rows on the organization's retention schedule. An export is only as safe
  as the shared drive's permissions.

The device-local MVP's JSON backup (sessions, people, items) is the migration source; map its
fields into these tables and keep one canonical record per person.

**Retired / not needed:** a separate public "distribution" page. The tool is staff-only in
practice (it holds PII) and stays at `/operations/`.