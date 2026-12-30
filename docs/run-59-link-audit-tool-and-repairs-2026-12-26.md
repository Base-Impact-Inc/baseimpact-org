# Run 59 — link audit tool corrected (GET fallback, `--local`); 3 more dead URLs repaired on local D1 only; production patch ready — 2026-12-26

**What this run did**

- Fixed `scripts/audit-resource-links.py`, whose HEAD-only method misreported real
  dead links and missed HEAD-only quirks:
  - added `--local` to audit the local D1 snapshot instead of production (remote);
  - HEAD `404`/`410`/`5xx` now falls back to GET before being called broken
    (titusville.com returns 200 on GET but 404 on HEAD);
  - a `200` that lands on a `/404` path is treated as a broken soft-404;
  - the Node path fallback is `/home/ubuntu` first, `/home/eric` second; docstring updated.
- Re-audited the local D1 after the run-58 patch: the old HEAD-only audit showed
  **14 broken / 6 URLs**, of which **8 were HEAD false positives** (6 slots on the
  Titusville 6092 document and `res-mil-2` `source_url`). The corrected audit showed
  **6 real broken / 3 URLs** that the run-58 record's 21-slot/10-URL summary had not
  carried into its patch: `res-apd-1` (APD apply page), `cand-expand-012` (APD
  customers/services page), and `res-88` (Grace Life Church pantry page).
- HTTP-verified replacements and applied a **3-row / 6-field patch to the local D1
  only**. **Production D1 was not modified** — remote reads still show the old URLs
  on `res-apd-1`, `cand-expand-012`, and `res-88`.
- No code/content deploy. The live Worker remains run-57's `c46c4553-2a56-482f-b0f5-b92b9f8f15d4`.

**Verification (real runs)**

- Corrected local audit **before** the run-59 patch: **6 broken slots / 3 URLs**
  (`cand-expand-012` website, `res-88` website/service/source, `res-apd-1`
  service/source).
- After the patch, the immediate re-run showed **3 broken / 1 URL** — all three were
  the new APD apply URL returning the site's 315-byte rate-limit/block page 404.
  After a 90-second wait and a re-run: **0 broken / 0 unique URLs**
  (**470 ok, 183 blocked, 6 error, 13 other-http**). The 6 errors are DNS/TLS
  (`res-57`, `res-job-2`, `res-tech-1`), not 404s; the 183 blocked are 403 bot
  walls; the 13 other-http are 400/405, not 404s.
- HTTP evidence for the replacements:
  - `https://apd.myflorida.com/pathways-to-services/apply-for-services` — **200,
    176,226 bytes** (two consecutive 200s before the rate-limit window; 200 again
    after 90s). The old `/services/apply.htm` and `/customers/services/` are 404.
  - `https://gracebrevard.org/ministries/grace-pantry` — **200, 492,124 bytes**,
    title "Grace Pantry · Grace Life Church", content confirms Mondays 9:00am,
    Simon Cole, Rockledge. The old `/grace-pantry` 404s (redirects to `www` then
    404).
- Production D1 still has the old URLs on the three rows (remote read above).
  No deploy; live Worker unchanged.

## Link repair: verified replacements (local D1 applied, production patch ready)

| Listing | Field(s) repaired locally | Old URL (404) | New URL (HTTP-verified 200) |
|---|---|---|---|
| `res-apd-1` | `service_url`, `source_url` | `https://apd.myflorida.com/services/apply.htm` | `https://apd.myflorida.com/pathways-to-services/apply-for-services` |
| `cand-expand-012` | `website` | `https://apd.myflorida.com/customers/services/` | `https://apd.myflorida.com/pathways-to-services/apply-for-services` |
| `res-88` | `website`, `service_url`, `source_url` | `https://www.gracebrevard.org/grace-pantry` | `https://gracebrevard.org/ministries/grace-pantry` |

Notes:

- The APD site intermittently returns a 315-byte 404/block page under rapid
  automated requests (it also 404'd the root after several hits). It returned
  200 with the full 176 KB apply page before and after the rate-limit window, so
  the URL is valid; the audit's transient 3 APD 404s were that rate limit, not a
  dead link. Re-run the audit after a pause if APD is flagged again.
- `cand-expand-012` is a verified candidate (`last_verified` 2026-11-27), not one
  of the 8 never-verified candidates (`cand-expand-033`–`040`).
- `res-88` is the canonical Grace Life Church pantry page; the church's sitemap
  lists it, and the page carries the pantry details.

## Production patch (reviewed, NOT applied — apply after the run-58 block)

Apply through the normal data-entry/review process, not by direct production D1
edit. Do not wrap in `BEGIN`/`COMMIT` (wrangler rejects explicit transactions).
The run-58 block is in `docs/run-58-link-repair-patch-2026-12-26.md`; apply that
block first, then this one.

```sql
UPDATE resources
SET service_url = 'https://apd.myflorida.com/pathways-to-services/apply-for-services',
    source_url = 'https://apd.myflorida.com/pathways-to-services/apply-for-services'
WHERE id = 'res-apd-1';

UPDATE resources
SET website = 'https://apd.myflorida.com/pathways-to-services/apply-for-services'
WHERE id = 'cand-expand-012';

UPDATE resources
SET website = 'https://gracebrevard.org/ministries/grace-pantry',
    service_url = 'https://gracebrevard.org/ministries/grace-pantry',
    source_url = 'https://gracebrevard.org/ministries/grace-pantry'
WHERE id = 'res-88';
```

After applying, re-run the corrected audit against production:

```bash
python3 scripts/audit-resource-links.py docs/resource-link-audit.csv
```

Expect **0 broken**. If APD is rate-limited, wait a minute and re-run; do not
treat a 315-byte 404 block page as a dead link without retrying.

## Data hygiene (unchanged, read-only)

- 8 never-verified candidates: `cand-expand-033`–`040`.
- 14 rows with no phone (13 have a website): `res-113`, `res-20`, `res-22`,
  `res-24`, `res-27`, `res-31`, `res-54`, `res-70`, `res-8`, `res-findhelp-1`,
  `res-nat-6`, `res-tech-6`, `res-tech-7`, `res-tech-8`.
- 1 open resource report: `res-1` (`[other]`, since 2026-11-13, no details/email) —
  left untouched.
- No rows were edited in production; the local patch is test/local-state only.

## Recommendations

1. Human applies the run-58 block + this 6-field block through the normal
   data-entry path, then re-runs the remote audit; expect 0 broken (APD retries).
2. Human-push `main` so CI/Dependabot run; check GitHub Dependabot alerts after
   the push (the push hook may report alerts even when local is clean).
3. Review the audit's 6 DNS/TLS errors and 13 other-http slots separately; they
   are not 404s and were not patched.
4. Directory SSR pagination remains the performance watch item (TBT ~300ms,
   Lighthouse 0.92 on `/directory/`).
5. Data hygiene stays a human task: 8 candidates, 14 no-phone, `res-1`,
   `res-31`/`res-83` duplicate decision.

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet,
report #1, Turnstile/CRM options, directory SSR pagination, `/jobs/index.astro`
dead-code decision. Retired — run 58's assumption that only `res-mil-2`
`source_url` remained (the corrected audit found 3 more real dead URLs; they are
now repaired locally with a production patch ready).