-- Base Impact — production resource follow-up patch (run-65, 2026-12-26)
-- Two data corrections found by re-reading the post-patch audit output.
-- Applies to the same production D1 (baseimpact-verify).
--
-- Do NOT wrap in BEGIN/COMMIT (wrangler rejects explicit transactions).
-- One statement per row so a partial apply is easy to see.
--
-- Row 1: res-job-2 — Goodwill Industries of Central Florida, Career Services
--   Old domain goodwillcf.org does not exist (NXDOMAIN). The organization's
--   canonical domain is goodwillcfl.org (200). Its job openings are posted on
--   the organization's Paycom career portal, which returns 200 and lands on the
--   career page. All three URL fields now point at live, working destinations.
--
-- Row 2: res-tech-1 — Xfinity Internet Essentials
--   https://www.internetessentials.com/apply carries a certificate whose SAN
--   list has no www.internetessentials.com entry, so browsers throw a cert
--   error. The apex host (internetessentials.com) has the same content and a
--   valid certificate. Switching to the apex removes the cert error.
--
-- After applying, re-run:
--   python3 scripts/audit-resource-links.py /tmp/audit.csv
--   python3 scripts/check-production-link-patch.py /tmp/audit.csv docs/production-link-patch-2026-12-26.sql

UPDATE resources
SET website = 'https://www.goodwillcfl.org/',
    service_url = 'https://www.paycomonline.net/v4/ats/web.php/portal/32E954E2CDA35AB3EDFED87C404E3A85/career-page',
    source_url = 'https://www.goodwillcfl.org/'
WHERE id = 'res-job-2';

UPDATE resources
SET service_url = 'https://internetessentials.com/apply'
WHERE id = 'res-tech-1';