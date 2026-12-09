# Corrected Fiscal Sponsorship Options (Post-OCF Dissolution)

## ⚠️ Open Collective Foundation — **DISSOLVED**

- Fiscal sponsorship program ended: **September 30, 2024**
- Full dissolution: **December 31, 2024**
- All collectives frozen, must spend down or transfer

---

## ✅ Current Best Options for Base Impact

### Option 1: File Form 1023-EZ Yourself (RECOMMENDED PRIMARY PATH)

**Your own 501(c)(3) — Gold standard, permanent, donor-preferred**

| Factor              | Details                                                                                                                |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Cost**            | $275 filing fee                                                                                                        |
| **Timeline**        | ~4 weeks (if eligible)                                                                                                 |
| **Eligibility**     | ✅ Projected receipts ≤ $50K/yr<br>✅ Assets ≤ $250K<br>✅ FL nonprofit corporation<br>✅ Not a church/school/hospital |
| **You have**        | EIN, Articles of Incorp, FDACS, Bank account                                                                           |
| **Need to prepare** | Bylaws, Conflict of Interest Policy, 3-year budget, narrative                                                          |

**Action:** File THIS WEEK. While waiting, you can accept non-tax-deductible donations + corporate sponsorships.

---

### Option 2: Open Source Collective (OSC) — For OSS Projects

**501(c)(6) trade association — On Open Collective platform, accepting projects**

| Factor         | Details                                                           |
| -------------- | ----------------------------------------------------------------- |
| **Status**     | ✅ Operational, accepting projects                                |
| **Type**       | 501(c)(6) — NOT 501(c)(3)                                         |
| **Fee**        | ~5% + payment processing                                          |
| **Donations**  | **NOT tax-deductible** for donors (501(c)(6) = trade association) |
| **Best for**   | Pure open-source software projects                                |
| **Your fit**   | Yes — MIT-licensed, Astro/TypeScript, community tech              |
| **Limitation** | Foundations/corporate donors often require 501(c)(3)              |

**Apply:** https://opensourcecollective.org/join

---

### Option 3: 501(c)(3) Fiscal Sponsors (Tax-Deductible Donations NOW)

| Sponsor                       | Type      | Fee           | Focus                               | Apply                                          |
| ----------------------------- | --------- | ------------- | ----------------------------------- | ---------------------------------------------- |
| **Social Good Fund**          | 501(c)(3) | 7-9%          | General charitable                  | https://socialgoodfund.org/fiscal-sponsorship/ |
| **Fiscal Sponsorship Allies** | 501(c)(3) | ~8-10%        | Software-powered Model C            | https://fiscalsponsorshipallies.org/           |
| **Common Good**               | 501(c)(3) | Varies        | Software-based, community econ      | https://commongood.works/                      |
| **Aspiration**                | 501(c)(3) | ~8-10%        | Tech, digital rights, open data     | https://aspiration.org/fiscal-sponsorship/     |
| **Edward Charles Foundation** | 501(c)(3) | ~5-7%         | All 41 jurisdictions, audited       | https://edwardcharlesfoundation.org/           |
| **Hack Club Bank**            | 501(c)(3) | 3.5% + Stripe | Grassroots, youth, software/climate | https://hackclub.com/bank/                     |
| **Community Initiatives**     | 501(c)(3) | 10%           | CA-based, national, $24K min budget | https://communityin.org/                       |

**Best for Base Impact:** **Social Good Fund** or **Fiscal Sponsorship Allies** — both 501(c)(3), accept tech/community projects, established.

---

### Option 4: Local Florida Fiscal Sponsors

**Check with these first — may have FL-specific knowledge/networks**

| Organization                        | Notes                                               |
| ----------------------------------- | --------------------------------------------------- |
| **Community Foundation of Brevard** | May offer fiscal sponsorship or know local sponsors |
| **United Way of Brevard**           | Sometimes sponsors aligned programs                 |
| **Florida Nonprofit Alliance**      | Directory of fiscal sponsors                        |
| **Local community foundations**     | Volusia, Orange county foundations                  |

---

## 🎯 Recommended Strategy for Base Impact

### Immediate (This Week)

1. **File Form 1023-EZ** ($275, 4 weeks) — Your own 501(c)(3) is the strongest position
2. **Apply to Social Good Fund** as backup bridge (2-4 weeks, 7-9% fee) — only if you NEED tax-deductible donations BEFORE 1023-EZ approval
3. **Accept non-tax-deductible** individual donations + corporate sponsorships immediately

### While 1023-EZ Processes (4 weeks)

- Corporate sponsorships (L3Harris, Northrop, Health First, local tech) — not tax-dependent
- Individual donors who don't need deduction
- Grant applications that accept "501(c)(3) pending" (many do)
- OSS maintainer programs (Codex, [PERSON_NAME], Copilot) — no 501c3 needed

### After 1023-EZ Approval

- **Cancel fiscal sponsor** (if used)
- Apply to **OpenAI for Nonprofits**, **Google for Nonprofits**, **TechSoup**
- Full grant eligibility unlocked

---

## 📋 Updated Application Priority Order

| Priority | Program                       | 501c3 Required?  | Timeline                   |
| -------- | ----------------------------- | ---------------- | -------------------------- |
| 1        | **Form 1023-EZ**              | N/A (creates it) | File NOW, ~4 weeks         |
| 2        | **OpenAI Codex for OSS**      | ❌ No            | Rolling, apply NOW         |
| 3        | **[PERSON_NAME] for OSS**     | ❌ No            | Rolling, 10K cap           |
| 4        | **GitHub Copilot Pro**        | ❌ No            | Immediate check            |
| 5        | **OpenAI Researcher Access**  | ❌ No            | Dec cycle (apply now)      |
| 6        | **Cohere Catalyst Grants**    | ❌ No            | Rolling                    |
| 7        | **Lambda Research Grant**     | ❌ No            | Rolling                    |
| 8        | **NVIDIA Inception**          | ❌ No            | Rolling (needs pitch deck) |
| 9        | **Social Good Fund (bridge)** | ❌ No            | 2-4 weeks (only if needed) |
| 10       | **Mozilla Builders / NLnet**  | ❌ No            | Cohort-based               |
| 11       | **OpenAI for Nonprofits**     | ✅ **YES**       | After 1023-EZ approval     |
| 12       | **Google for Nonprofits**     | ✅ **YES**       | After 1023-EZ + TechSoup   |

---

## 🔧 Updated FUNDING.yml for GitHub

```yaml
# Open Source Collective (501c6 - for OSS project hosting on Open Collective platform)
open_collective: baseimpact # If you join OSC

# GitHub Sponsors (personal)
github: [YOUR-GITHUB-USERNAME]

# Custom - your own donation page (Zeffy, Stripe, etc.)
custom:
  - 'https://baseimpact.org/donate'
  - 'https://github.com/sponsors/[YOUR-GITHUB-USERNAME]'
  # Add fiscal sponsor URL here IF you use one as bridge:
  # - "https://opencollective.com/baseimpact"  # Only if using OSC or other OC host
```

---

## ⚡ Quick Commands (Updated)

```bash
# 1. File 1023-EZ THIS WEEK (primary path)
# https://www.irs.gov/forms-pubs/about-form-1023-ez

# 2. Apply to OSS programs (no 501c3 needed)
# OpenAI Codex: https://openai.com/form/codex-for-oss/
# [PERSON_NAME] for OSS: https://claude.com/contact-sales/claude-for-oss
# GitHub Copilot: https://github.com/settings/copilot
# OpenAI Researcher: https://openai.smapply.org/prog/openai_researcher_access_program/
# Cohere Catalyst: https://cohere.com/research/grants/application
# Lambda Research: https://lambda.ai/research

# 3. If you NEED tax-deductible bridge BEFORE 1023-EZ:
# Social Good Fund: https://socialgoodfund.org/fiscal-sponsorship/
# Fiscal Sponsorship Allies: https://fiscalsponsorshipallies.org/

# 4. Update package.json with proper metadata (see REPO-CHANGES.md)

# 5. Verify build after fixes
npm run build
```
