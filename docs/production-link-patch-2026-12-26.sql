-- Base Impact — production resource-link repair patch (APPLIED 2026-12-26)
-- Generated 2026-12-26; consolidates the run-58 and run-59 blocks.
--
-- APPLIED to production D1 (baseimpact-verify) on 2026-12-26 by the run-65
-- recurring job: 12 statements, 14 rows written, bookmark
-- 00000ce6-00000006-0000514d-b3498950bbaa9aee00079760c71a4609.
-- Follow-up corrections for res-job-2 and res-tech-1 are in
-- docs/production-link-patch-2026-12-26-followup.sql (2 rows).
--
-- Why this file exists
-- --------------------
-- The production D1 carried old URLs found by the link audit:
--   26 broken slots across 12 listings / 14 unique URLs.
-- This file is the complete, reviewed patch. It includes cand-findhelp-022,
-- which the run-58 SQL block listed in its table but omitted from its SQL;
-- applying only that block would leave one published listing broken.
--
-- Apply through the normal data-entry / review process, not by a direct
-- production D1 edit. If it is run with wrangler instead, do NOT wrap it in
-- BEGIN/COMMIT (wrangler rejects explicit transactions). One statement per
-- row is intentional so a partial apply is easy to see.
--
-- After applying, re-run:
--   python3 scripts/audit-resource-links.py docs/resource-link-audit.csv
--   python3 scripts/check-production-link-patch.py \
--     docs/resource-link-audit.csv docs/production-link-patch-2026-12-26.sql
-- Expect 0 broken and the checker to report every broken slot covered.
--
-- Verify the new URLs return 200 (browser UA, redirects followed) before
-- publishing. APD intermittently rate-limits automated requests; a transient
-- 315-byte 404 block page is not a dead link — retry after a pause.

-- ── run-58 block (Titusville 2025 list, Christian Service Center, River Run,
--    Love INC, FloridaJOBS, HUD, T-Mobile, Everyone On) ────────────────────

UPDATE resources
SET service_url = 'https://titusville.com/DocumentCenter/View/6092/Food-Pantries-List-North-Brevard-as-of-October-2025',
    source_url = 'https://titusville.com/DocumentCenter/View/6092/Food-Pantries-List-North-Brevard-as-of-October-2025'
WHERE id IN ('res-12', 'res-13', 'res-18');

UPDATE resources
SET service_url = 'https://www.christianservicecenter.org/',
    source_url = 'https://www.christianservicecenter.org/'
WHERE id = 'res-58';

UPDATE resources
SET website = 'https://www.riverrunchristian.com/findhelp',
    service_url = 'https://www.riverrunchristian.com/findhelp',
    source_url = 'https://www.riverrunchristian.com/findhelp'
WHERE id = 'res-99';

UPDATE resources
SET service_url = 'https://loveincbrevard.com/work/',
    source_url = 'https://loveincbrevard.com/work/'
WHERE id = 'res-gas-brev-3';

UPDATE resources
SET service_url = 'https://www.employflorida.com/vosnet/guest.aspx?guesttype=IND&whereto=JOBSEEKER&plang=E'
WHERE id = 'res-job-1';

UPDATE resources
SET service_url = 'https://www.hud.gov/topics/rental_assistance'
WHERE id = 'res-nat-4';

UPDATE resources
SET website = 'https://www.t-mobile.com/brand/project-10-million',
    service_url = 'https://www.t-mobile.com/brand/project-10-million',
    source_url = 'https://www.t-mobile.com/brand/project-10-million'
WHERE id = 'res-tech-2';

UPDATE resources
SET service_url = 'https://www.everyoneon.org/programs'
WHERE id = 'res-tech-4';

-- ── run-59 block (APD apply page, candidate 012, Grace Life Church pantry) ─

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

-- ── run-58 table entry that was missing from the run-58 SQL ────────────────
-- Published CCR&R listing; old URL 404s, new coalition CCR&R page is 200 and
-- is the actual service the row describes. Also clears the old double-encoded
-- %2526 / %2528 parameters.

UPDATE resources
SET website = 'https://elcbrevard.org/about/parents/resource-and-referral/',
    service_url = 'https://elcbrevard.org/about/parents/resource-and-referral/',
    source_url = 'https://elcbrevard.org/about/parents/resource-and-referral/'
WHERE id = 'cand-findhelp-022';