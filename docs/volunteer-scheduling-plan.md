# Base Impact Volunteer Scheduling & Event Signup — Working Plan

**Status:** Planning plus live-demo/pilot design. No production changes or code written yet.
**Date:** December 30, 2026
**Owner:** Eric Douglas, Base Impact Inc.
**Working name:** *ShiftMatch* (placeholder; rename if something better fits)

---

## 0.5 Live demo and pilot mode

**Goal:** one staged codebase that can do two jobs:

1. **Prospect demo** — a believable, guided walkthrough using synthetic data, with no real PII, no live notifications, a clear “Demo” banner, and a reset action.
2. **Internal pilot** — the same flows with real, consented volunteers and rosters, behind staff access controls, with real email/reminders and audit logs.

### Keeping demo and pilot separate

- Use a separate demo database/environment (for example a `DEMO_D1` binding or a clearly marked demo database). Never mix prospect data with live pilot data.
- A `DEMO_MODE` flag controls data, notifications, and access. Demo mode should not send real email or SMS. If the flow needs to show email delivery, display the magic link in the UI or use a test inbox.
- Staff/prospect access: staff and coordinators behind Cloudflare Access or a staff login with MFA. The prospect demo can be public/read-only or link-based, but it must not have edit access or real data.
- Include a **Reset demo** action that clears demo availability/assignments and reseeds sample events.
- Show persistent status: “Demo data — not a real volunteer schedule.”
- Keep production feature-flagged off until the pilot passes review.

### Suggested demo storyline (5–10 minutes)

1. A volunteer sets availability on a phone: Thursday 4–8 p.m., Saturday 8 a.m.–noon, and “flexible overnight sometimes.”
2. The system shows matched Lifepointe roles with exact times, prep/cleanup duties, capacity, and approval flags.
3. The volunteer chooses one role and adds standby for another, then sees a proposed draft summary and confirms.
4. Staff view shows the same event with a gap, a suggested backup, and the volunteer’s pending/confirmed status.
5. A check-in/actuals view shows how the shift is marked and hours recorded.

Use the Dec 30/31/Jan 1 sheets as sample data, but label everything “sample.”

### Pilot entry criteria

- Demo works on mobile and desktop, keyboard/screen reader, and low bandwidth.
- Demo contains no real PII; real pilot data has consent, access control, and a retention/deletion policy.
- Staff can import a roster and create/import events with verified times.
- Draft vs confirmed vs published is unmistakable.
- Manual phone/paper/staff-assisted fallback works.

---

## 1. The idea in one paragraph

Volunteers tell us **when they are available**, and the system shows them **which events, roles, and prep/cleanup tasks fit those windows**. They opt in to one or more fits. Staff see a **draft schedule** with coverage gaps and suggested backups, review it, and publish only what volunteers have confirmed. The same calendar feeds the public events page, recurring events, and a simple way for the community to suggest new events.

The shift is from "find a signup sheet and pick a slot" to **"tell us your time, we'll show the fit, you choose."**

---

## 2. Why this matters now

### What we see today

- **LifePointe / Breezechms** sends volunteer signup links by email and phone. Volunteers open a sheet, read roles and times, and click Sign Up. The current sheets are overnight event operations:
  - Dec 30, 2026 — **confirmed**
  - Dec 31, 2026 — **tentative**
  - Jan 1, 2027 — **tentative**
- Each sheet mixes event roles with as-needed support tasks:
  - Event/service roles: LEAD, ATTENDANT, SUPPORT, CHECK-IN
  - Support/ops roles: BREAKDOWN, LAUNDRY, CLEAN UP, RESET BUILDING
- Roles have capacities from 1 to 4. Lead roles are marked **MUST BE APPROVED**. Some shifts run overnight, crossing midnight (e.g. 12:00–6:15 a.m.).
- The same small volunteer pool is covering multiple consecutive nights, so availability, fatigue/rest, and fair distribution matter.
- The Breezechms pages label a group of roles with "5pm," but the actual start times differ by role. A naive import could misread the group label as every shift's start time. Data import must use the real role times.

### What exists on the Base Impact side

- **`/volunteer`** is a static page with four recurring shifts described in text. It does not list live openings, capacities, or rosters.
- **`/events`** has:
  - a FullCalendar month view with four hardcoded recurring events;
  - a simple signup form with four recurring shifts plus "Any / flexible";
  - a POST endpoint that stores name, contact, shift, and notes in the `volunteer_signups` D1 table, with rate limiting and Cloudflare Turnstile.
  - It does not store per-slot capacity, assigned volunteers, availability, drafts, or confirmation status.
- **`/operations`** is a device-local check-in and distribution tracker (localStorage, PIN, CSV/JSON export). It is useful and privacy-conscious, but it is not a scheduling or roster system.
- **`baseimpact-distribution.ai.studio`** is a volunteer/shift management prototype. Its "Volunteers & Shifts" tab currently **logs** a shift manually: name or initials, station/role, date, hours, notes. It does not collect availability, match volunteers to events, or generate drafts. In the demo it has zero logged shifts.
- The repo is Astro 7 + Cloudflare Workers/D1. `main` currently has unrelated local edits and is behind the GitHub mirror; any new branch should be built from a clean, synced commit and must not mix in unrelated work.

### The gap

We have pieces — a public event page, a signup form, a device-local check-in tool, and a manual shift log — but no shared model of **volunteer availability, event roles, capacity, draft coverage, confirmation, and actual hours**. That is why scheduling still depends on links, email, and manual coordination.

---

## 3. Goals and non-goals

### Goals for v1

1. **Volunteer first:** a person can set availability once and see realistic matches without hunting through sheets.
2. **Draft before commitment:** volunteers see a proposed assignment and confirm or decline; staff do not auto-confirm anyone.
3. **Make prep and cleanup visible:** setup, breakdown, laundry, cleanup, and building reset are real shifts, not invisible extras.
4. **Reduce coordinator busywork:** import or create events once; generate a draft; review gaps; publish; notify.
5. **One calendar:** public events, recurring events, volunteer shifts, and prep/cleanup windows in one coherent view, with an add-to-calendar/ICS option.
6. **Community input:** a lightweight way for visitors and partners to suggest events or needs, with moderation.
7. **Accessible and mobile-first:** plain language, large tap targets, keyboard/screen-reader support, low-bandwidth use, and a manual fallback.

### Non-goals for v1

- Replacing Breezechms or LifePointe's case management.
- Payroll, credentials, background checks, or HR workflows.
- Medical, shelter, or case-detail data in the volunteer system.
- A social network or messenger.
- Fully automated decision-making without human review.
- A full CRM or donor system.

---

## 4. Design principles

1. **Availability before events.** Ask "when are you free?" before "which event do you want?" This respects volunteers' time and reduces bad fits.
2. **Opt-in, not auto-assigned.** A draft is a proposal. Confirmation is explicit.
3. **Show the real work.** Include prep, event, cleanup, and standby windows. Volunteers should know what they are agreeing to.
4. **Human in the loop.** Staff review and approve drafts, lead coverage, and any exception. Rules can suggest; people decide.
5. **No double-booking, no overreach.** Enforce capacity, max hours, rest/fatigue rules, and existing commitments.
6. **Explain the match.** Show why a shift fits (time, skills, preference, flexible pool).
7. **Private by default.** Volunteer contact details and availability are not public. Only approved roster info is shared with the event owner as needed.
8. **Graceful fallback.** Phone, text, paper, and a staff-assisted path must still work when the web tool is down or a volunteer is not online.
9. **Accessible by design.** WCAG 2.1 AA target, mobile-first, large targets, plain language, correct date/time handling, and support for cross-midnight and time zones.
10. **Useful data, minimal data.** Collect only what is needed to schedule and follow up. Do not collect medical, case, or sensitive shelter information.

---

## 5. The volunteer experience

### Step 1 — Start from the right door

A volunteer can arrive from:

- `/volunteer`
- `/events`
- a link in an email or text
- a partner/poster QR code
- a staff-assisted tablet or phone

The first screen should say plainly:

> **"Tell us when you're free, and we'll show the shifts that fit."**
>
> [Set my availability] [See upcoming events] [I just want to help this once]

Avoid a wall of forms. The primary action is availability; event browsing is a secondary path.

### Step 2 — Set availability

Support several patterns so volunteers are not forced to build a calendar from scratch:

- **Recurring:** "Every Thursday 4–8 p.m." / "First and third Saturday 8 a.m.–noon."
- **One-off:** "Dec 30, 5 p.m.–midnight."
- **Flexible blocks:** "Any weekday evening," "Saturday mornings," "overnight when needed."
- **Windows:** morning / afternoon / evening / overnight, with start and end times.
- **Constraints (optional):** commute/transport, children at home, physical limitations, preferred roles, languages, max hours per week, rest after overnight shifts.
- **Confidence:** "I can commit" vs "I might be available" vs "flexible/standby." The system can treat these differently in drafts.

Important UX details:

- Use a simple week/month grid, but also a list view for screen readers and low-bandwidth users.
- Show time zone and AM/PM clearly. Avoid ambiguous "5pm" labels.
- Show cross-midnight shifts as "Dec 30, 5:00 p.m. – Dec 31, 12:15 a.m."
- Let volunteers save, edit, and expire availability. Show a "last updated" date.
- Do not require a full profile before showing matches. Minimum: name + one contact method + availability.

### Step 3 — See what fits

Present matches in two layers:

1. **Events** — date, time, location, purpose, status (confirmed/tentative), and a short description.
2. **Roles/shifts** — role name, kind (event / prep / cleanup / standby), exact start/end, capacity, required skills or approvals, and whether it is a lead role.

For each role, show:

- Why it fits: "You said Thursdays 4–8 p.m."
- What it involves: setup, guest contact, meal service, cleaning, etc.
- Time commitment and any approval requirement.
- Spots left / waitlist status.
- A clear **Choose this** / **Maybe later** / **Not for me** action.

Include a **flexible pool** option: "Add me to the standby list for this event." This helps without overcommitting the volunteer.

### Step 4 — Opt in and confirm

- Volunteer selects one or more roles. The system shows a **draft summary**: total hours, dates, travel/location, and any conflicts.
- The assignment starts as **proposed / pending confirmation**, not confirmed.
- Volunteer gets a confirmation link or code. They can confirm, change, or decline.
- If a role requires approval (e.g. LEAD), the system flags it for staff. Volunteer confirmation and staff approval are separate states.
- "Add to calendar" gives an ICS/calendar file or link for each confirmed role.

### Step 5 — After the shift

- Reminder before the shift (e.g. 48 hours and 24 hours, based on preference).
- Easy ways to swap, withdraw, or ask for help.
- After the event: a short confirmation/mark that the shift happened, and an invitation to log hours or give feedback. Do not require a form for basic check-in.
- Optional: volunteer hours/transcript, but keep it private and useful for the volunteer.

### A simple example (illustrative, not real data)

A volunteer says: "Thursdays 4–8 p.m.; Saturdays 8 a.m.–noon; flexible for overnight sometimes."

The system might show:

- Thursday, Dec 31 — Lifepointe support role, 5–9 p.m. — **fits evening**.
- Friday, Jan 1 — an overnight lead role, 12–6:15 a.m. — **fits only if they selected overnight/flexible**; flagged as overnight and requiring approval.
- Saturday, Jan 2 — FUMC breakfast, 8–9:30 a.m. — **fits Saturday morning**.

The volunteer chooses the Thursday support role and adds themselves to the Saturday standby list. Staff see a draft with the overnight lead still open and a suggested backup. Nobody is auto-confirmed.

---

## 6. The coordinator / staff experience

### Event and role setup

Staff can create or import:

- **Event:** title, partner/organization, description, date, start/end, time zone, location, status, public/private, contact.
- **Role/shift:** name, kind (event/prep/cleanup/standby), start/end, capacity, required skills, approval required, notes, and whether it is optional/as-needed.
- **Bulk import:** CSV or a structured export from Breezechms/LifePointe, with a mapping screen. Verify counts and times before publishing.
- **Recurring events:** weekly/biweekly patterns, with exceptions and date overrides.

### Draft generation

Staff click **"Build draft schedule"** and the system suggests assignments using transparent rules:

1. Cover required/lead roles first.
2. Match volunteers who selected that exact time/role.
3. Respect capacity, existing assignments, max hours, rest/fatigue rules, and skills.
4. Fill optional/as-needed roles last.
5. Flag gaps, conflicts, and unfilled lead roles.
6. Suggest backups or waitlist candidates where appropriate.

The draft is a **working document**, not a published schedule. Staff can drag/swap, override suggestions, and save versions. The system shows:

- roster by role and by volunteer;
- coverage status per role;
- unassigned gaps;
- volunteers with pending confirmations;
- total hours and optional prep/cleanup coverage;
- a "what changed" summary.

### Publish and communicate

- **Draft** → staff review.
- **Sent** → volunteers receive a proposal/confirmation request.
- **Confirmed** → volunteer confirms; staff approval if required.
- **Published** → final roster shared with the event owner/partner as permitted; calendar updated; reminders scheduled.
- **Cancelled/changed** → notify affected volunteers and update the calendar.

### On-site and actuals

- Link the existing `/operations` check-in tool or the Base Impact Distributed app to the roster.
- Mark attended / no-show / partial / swapped.
- Record actual hours and role, with a note if it differs from the plan.
- Keep the device-local fallback for shared tablets; use a centralized roster only for scheduling and reporting.
- Do not expose case or medical details in the volunteer app.

---

## 7. Core data model (conceptual)

Keep the first version small. A workable starting point:

- **Volunteer**
  - id, display name, preferred name
  - contact: email, phone (with consent/preference)
  - skills/tags: food service, hospitality, tech help, driving, bilingual, setup/cleanup, etc.
  - preferences: roles, locations, max hours, rest/overnight constraints
  - status: active/inactive; consent and communication preferences
  - timestamps

- **Availability**
  - id, volunteer_id
  - pattern: recurring (weekday + time) or one-off (date + start/end)
  - time zone, all-day? no; start/end, cross-midnight flag
  - confidence: committed / possible / flexible
  - exceptions or notes
  - created/updated, expires/revisit date

- **Event**
  - id, title, partner, description, date, start/end, time zone
  - location, status (draft/tentative/confirmed/cancelled), source (manual/Breezechms import)
  - public visibility, contact, created/updated

- **Role / Shift**
  - id, event_id, name, kind (event/prep/cleanup/standby)
  - start/end, time zone, cross-midnight
  - capacity, required skills, approval required, optional/as-needed
  - notes/instructions, published status

- **Assignment / Enrollment**
  - id, volunteer_id, role_id
  - status: proposed / pending confirmation / confirmed / declined / cancelled / waitlist / completed / no-show / partial
  - staff approval state (for lead/approval-required roles)
  - created_at, confirmed_at, notes
  - unique constraint: one active assignment per volunteer per role; no overlapping active assignments

- **Draft Schedule**
  - id, event_id or date range, status (draft/review/approved/published)
  - generated_at, generated_by, rules/notes, version
  - assignments or proposed assignments
  - coverage/gaps summary

- **Suggestion / Idea**
  - id, title, description, category, preferred dates/location, contact (optional), status (new/under review/approved/declined), moderation notes, timestamps

- **Notification / Log**
  - id, volunteer_id or staff_id, type, channel, status, sent_at, related event/assignment

Data rules:

- Never store sensitive case/medical data in these tables.
- Enforce time zones and store UTC where possible; display local time.
- Use explicit start/end datetimes for roles; derive cross-midnight correctly.
- Keep an audit trail for staff changes and confirmations.
- Define retention: e.g. availability reviewed every 90 days; old contact data minimized/archived per policy.

---

## 7.5 Authentication and access recommendation: hybrid roster + magic link

**Recommendation: hybrid — rosters as the partner/staff control layer, magic links as the volunteer front door.**

Why:

- LifePointe already has people and contact data; asking them to rebuild the roster cold is unnecessary friction.
- Volunteers should not manage passwords. Magic links are lower-friction and easier to secure than passwords.
- Staff still need a way to create/import rosters, assign roles, and help volunteers who lose access or prefer phone.
- One system, two entry paths, one identity record.

### Staff/partner rosters

- CSV/structured import: name, email required, phone optional, skills/tags, availability notes, communication consent, preferred language.
- Dry-run/validation report: missing emails, duplicate emails/phones, malformed dates/times, unknown skills.
- Deduplicate by normalized email; keep phone as a secondary contact; allow merge/split.
- A roster is not the same as account creation: the import creates a volunteer record; the magic link claims/verifies it.
- Staff can keep “roster-only” volunteers who never use the web; staff-assisted scheduling still works.

### Volunteer magic link

- Volunteer enters email → system sends a one-time link → link opens a small “claim/create” page → set availability or see matches.
- Token: random, high entropy, hashed at rest, single-use, short expiry (for example 15–30 minutes), bound to the email address. Rate-limit requests. Do not put sensitive data in the token or URL.
- If the email matches an existing volunteer, link the session to that record; if not, ask for minimal information and create. Avoid duplicate accounts.
- No password. Optional “remember this device” only if the organization accepts the risk; require re-auth for sensitive actions such as roster changes or PII export.
- Fallback: staff-assisted lookup by name/phone or a one-time signup code. Do not rely on magic link alone for a live event.

### Staff/admin access

- Staff/partner coordinators behind Cloudflare Access (email OTP/SSO) or a staff login with MFA; role-based permissions: view roster, manage events, publish draft, export, etc.
- Separate admin and event-owner permissions. LifePointe staff should see only their events/rosters as agreed.
- Audit log for roster changes, publishes, exports, and permission changes.

### Demo auth

- Demo mode should not send real email. Options: display a magic link in the UI, use a documented test inbox, or use a demo access code. The prospect should see the flow, including “we would email you this link.”
- If the prospect expects real email delivery, use a dedicated demo sender/domain and a test mailbox. Never send to real addresses without consent.

### Security/privacy basics

- HTTPS, secure cookies, CSRF protection, rate limiting, generic error messages, token expiry/revocation.
- Minimize data: email required; phone optional; no medical/case data; retention and deletion policy.
- Consent for communications; easy opt-out; log consent.
- Backups and restore test; review D1 migrations.
- If SMS is added later: separate consent, carrier costs, and opt-out; email first for v1.

### Recommended v1 stack

- Astro pages + Cloudflare Workers + D1 (fits the existing repo).
- Resend/Postmark for email magic links; a test inbox for demo.
- Cloudflare Access for staff; magic links for volunteers.
- CSV import with server-side validation; no direct Breezechms write in v1.
- Feature flags for demo/pilot/production.

---

## 8. Integration map

| Area | What we have | What the new system needs | Notes |
|---|---|---|---|
| `/volunteer` | Static recurring shifts | Entry point to availability/matches; link to current openings | Keep the friendly "ways to help" content; add the scheduling action |
| `/events` | Hardcoded 4-event calendar; simple signup form | Live event/role data; draft/confirm flow; ICS; public idea form | Reuse the design system; avoid a second competing signup flow |
| `/operations` | Device-local check-in/distribution | Link to roster; mark actuals/hours; fallback | Keep device-local privacy model for on-site data; centralize only what is needed |
| `baseimpact-distribution.ai.studio` | Manual shift log, volunteer/shift tab | Import roster/actuals; replace manual log with assignments + check-in | Treat as a prototype; decide whether to embed, extend, or retire it |
| LifePointe / Breezechms | Public signup sheets; email/phone distribution | Read-only import of events/roles; export/roster sharing; optional write-back only with permission | Do not assume an API. Ask for a structured export or use a controlled manual entry. Keep existing links as a fallback |
| Calendar | None live; hardcoded recurring events | ICS feed per event/role; Google/Outlook; public calendar | Include prep/cleanup windows; show tentative status clearly |
| Notifications | Confirmation email from Breezechms; none in Base Impact form | Email/SMS confirmation, reminders, changes, cancellations | Consent, opt-out, delivery logging; SMS cost and privacy |
| Public ideas | None | Lightweight suggestion form + moderation queue | No login required; anti-spam; clear status and follow-up |

**Important:** the goal is not to create a fourth signup system. It is to become the clear front door for volunteering, while keeping partner systems and on-site tools connected where they are better.

---

## 9. Phased plan

### Phase 0 — Discover, map, and design (about 1–2 weeks)

**Deliverables**

- Data map: current events, roles, capacities, times, approval flags, volunteer pool, and what Breezechms can/cannot export.
- Short interviews: 3–5 current volunteers, 1–2 staff/coordinators, and a LifePointe contact if available.
- User flows and wireframes for volunteer availability, matches, draft review, and on-site check-in.
- Accessibility/privacy review; minimal-data inventory; notification preferences.
- Decision log: source of truth, pilot event, roles to include, auth approach, hosting/staging.
- Branch and staging setup.

**Acceptance criteria**

- The team can explain the exact data flow from volunteer availability → draft → confirmation → actual hours.
- We know what will be imported, what will be entered manually, and what will stay in Breezechms.
- Prototype scope and success metrics are agreed.

### Phase 1 — Live demo + pilot prototype (about 2–3 weeks)

**Scope**

- A staging page (not production) using the Dec 30/31 and Jan 1 sheets as realistic sample data.
- A prospect demo mode: synthetic data, clear demo banner, no real emails/SMS, reset action, and a guided 5–10 minute walkthrough.
- Volunteer view: set availability, see matches, choose roles, see a draft summary, confirm/decline.
- Staff view: build a draft, see gaps/conflicts, swap assignments, export a roster.
- Mobile-first; keyboard/screen-reader pass; plain language.
- No real volunteer data; synthetic or sanitized examples. Manual fallback clearly shown.

**Acceptance criteria**

- A volunteer can set availability and see relevant roles in under 2 minutes on a phone.
- A coordinator can generate a draft with no overlapping assignments and visible gaps.
- Draft vs confirmed vs published states are unmistakable.
- The prototype works with keyboard and a screen reader; contrast and tap targets meet the team's standard.
- The user testing group says they understand what they are agreeing to.

### Phase 2 — Pilot with one real event/partner (about 4–6 weeks)

**Scope**

- Real data with consent for a small pilot (e.g. one overnight event or one recurring service).
- D1/backend tables, email verification or staff-assisted identity, availability storage, draft generation, confirmations, reminders, and a basic roster export.
- Integration with `/events` and `/volunteer`; link from `/operations` or the distribution app for check-in/actuals.
- Manual fallback: phone/text/paper with staff entry.
- Measure and iterate.

**Acceptance criteria**

- All pilot roles are either filled, flagged as gaps, or intentionally left open; no silent overbooking.
- Volunteers understand proposed vs confirmed; confirmations are delivered and logged.
- Staff can produce a roster and actual-hours report without manual spreadsheet glue.
- No data breach or privacy incident; retention/access rules are followed.
- Pilot metrics are reviewed before expanding.

### Phase 3 — Expand (after pilot success)

- More events/partners; recurring event templates; waitlists and swaps.
- Public idea board with moderation and status tracking.
- Calendar subscriptions/ICS; richer reminders; SMS if justified.
- Partner co-scheduling (LifePointe sees the same draft with permission).
- Optional AI assistance for natural-language asks ("find me Thursday evening prep") and gap-filling suggestions, always explainable and human-reviewed.
- Analytics: fill rate, time to fill, volunteer retention, hours, no-shows, idea volume.

---

## 10. Branch, staging, and deployment

- **Current branch:** `feature/volunteer-scheduling`, with the plan committed. It is not pushed yet. Base it on a clean, synced commit when starting implementation; keep unrelated local edits out of the branch.
- **Source of truth:** Forgejo `http://localhost:3001/eric/baseimpact-org.git`; GitHub is the deploy mirror.
- **Base:** a clean, synced commit from `main` or `staging` — not the current dirty worktree. Current `main` has unrelated local edits and is behind the GitHub mirror; separate them first.
- **First commits:** this plan and design notes only. Then the staging prototype. No production data in the prototype.
- **Staging:** Cloudflare Workers preview or a protected `staging.baseimpact.org` / Pages preview. Use synthetic data initially; add real pilot data only with consent and a clear data map.
- **Deploy gate:** `npm run build`, typecheck/tests, accessibility checks on affected routes, mobile/keyboard/screen-reader checks, CSP/security headers, D1 migration review, and cache-busted verification of the built artifact. Never use `wrangler pages deploy` for a production release.
- **Rollback:** keep the current production path working; feature-flag the new page; maintain the existing signup form as a fallback during the pilot.

---

## 11. Discussion topics and open questions

### Decisions we need from Douglas / the team

1. **Source of truth:** should the new system become the master schedule, or stay a planning/recommendation layer that feeds Breezechms and the distribution app?
2. **Pilot scope:** which event or partner should we pilot first? The Dec 30/31 overnight work is realistic, but it is high-pressure. Would a smaller recurring event be a better first test?
3. **Volunteer identity:** recommendation is hybrid — staff/partner roster import plus volunteer magic links, with staff-assisted lookup as fallback. Confirm that LifePointe can supply a usable roster and whether any volunteers prefer phone-only access.
4. **Data and privacy:** what contact/availability data can we store, where, for how long? Who can see it? How do we handle partner/tenant data?
5. **Breezechms:** can LifePointe provide a structured export or API? If not, what is the safest manual/import process? Should the old signup links remain as a fallback?
6. **Roles:** should the new model keep the exact Breezechms role names, or normalize them into event/prep/cleanup/standby categories? How do we handle "as needed" and lead-approval roles?
7. **Notifications:** email, SMS, or both? What are the costs, consent rules, and volunteer preferences? What is the minimum viable reminder cadence?
8. **Public ideas:** who moderates? Can anyone submit? Should ideas be public, and how do we avoid spam or duplicate suggestions?
9. **Accessibility/language:** what languages and assistive-tech needs must the pilot support? Is Spanish needed for the volunteer audience?
10. **Success:** what does "better" mean — fewer coordinator hours, higher fill rate, more volunteer retention, fewer no-shows, or happier volunteers? Pick 2–3 metrics for the pilot.

### Questions to ask volunteers and staff

- What is frustrating about the current signup sheet?
- When are you usually available, and how far ahead do you plan?
- Do you prefer choosing a specific role or being matched?
- What would make you abandon the signup process?
- How do you want to hear about changes/reminders?
- What should we never ask volunteers to store or share?
- For staff: how do you build a roster today, and where does it break down?
- What would make a draft schedule trustworthy?

### Ideas worth exploring

- **Availability-first, event-second:** the volunteer's time is the anchor; events are matched to it.
- **Flexible pool:** "put me on standby" without a firm commitment.
- **Prep-day bundles:** show setup + event + cleanup as one coherent commitment, with the option to do only part.
- **Overnight-aware scheduling:** explicit overnight flags, rest rules, and warning labels; no accidental 8 a.m. assignments for overnight availability.
- **Skill and preference tags:** food, hospitality, tech help, driving, bilingual, heavy lifting, etc.
- **Bring a friend / team shifts:** let a volunteer bring a guest or sign up a small group (with separate confirmations).
- **Event idea board:** visitors suggest events or needs; staff review and publish. Include "this would help me" context, but keep it light.
- **Calendar subscription:** a public or private ICS feed so volunteers and partners can add events to their own calendars.
- **Partner co-scheduling:** LifePointe and Base Impact see the same draft, with clear permissions and no shared case data.
- **Volunteer hours passport:** a private, useful record of service and skills, not a public scoreboard.
- **Weather/cancellation awareness:** if an event changes, affected volunteers see it first and the calendar updates.
- **No wrong door:** a phone/paper/staff path that feeds the same schedule, so the web tool is an improvement, not a gate.

---

## 12. Metrics for the pilot

- Volunteer signups/availability entries.
- Match acceptance rate (offers accepted vs declined).
- Draft-to-confirmed conversion.
- Role fill rate and gap count.
- Coordinator time to build/publish a draft (before/after).
- Volunteer hours scheduled vs actual.
- No-show/cancellation/swap rate.
- Volunteer satisfaction/feedback (short, optional).
- Idea submissions and ideas that become events.
- Accessibility: task completion with keyboard/screen reader; mobile task time.

---

## 13. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Volunteers ignore another signup system | Make the new flow faster and clearer; keep existing links as a fallback; pilot with real events; ask for feedback |
| Bad data from Breezechms imports | Use a mapping/verification screen; show raw times and capacities; require staff review before publish |
| Over-scheduling/fatigue, especially overnight | Enforce max hours/rest rules; flag overnight roles; let volunteers set limits; staff review |
| Privacy/security incident | Minimize data; role-based access; encryption at rest/in transit; retention policy; audit logs; avoid case/medical data |
| Low adoption / confusion | Plain language; draft vs confirmed clarity; manual fallback; staff-assisted onboarding; usability testing |
| Duplicate/overlapping assignments | Database constraints and conflict checks; waitlist ordering; explicit cancellation |
| Scope creep into CRM/HR/payroll | Keep v1 focused on availability, roles, drafts, confirmations, actuals; defer payroll/background checks |
| Accessibility failure | Test with keyboard/screen reader; contrast/zoom checks; plain-language review; include users in testing |
| Tooling/hosting cost | Start with existing Astro/Cloudflare stack; measure before adding SMS or paid services |

---

## 14. Suggested next steps

0. Confirm the demo/pilot split and the hybrid auth approach: roster import for LifePointe staff, magic links for volunteers, staff-assisted fallback.
1. Review this plan and choose the pilot event/partner and the 2–3 success metrics.
2. Decide the source-of-truth and data-retention approach.
3. Keep `feature/volunteer-scheduling` as the working branch; push it when the team is ready, then add the demo/pilot implementation plan and seed data.
4. Build the Phase 1 live demo with the three Breezechms sheets as sample data.
5. Run a small usability test with 3–5 volunteers and 1–2 staff.
6. Iterate, then run a real pilot with consent and a manual fallback.
7. Only then consider partner write-back, SMS, public ideas, and broader automation.

---

## Appendix A — Current Dec 30 sheet snapshot (for data mapping)

From the public Breezechms signup sheet (December 30, 2026, confirmed). "Filled/capacity" reflects what the page showed when reviewed.

| Role | Time | Filled/capacity | Notes |
|---|---|---|---|
| LEAD | 5:00 p.m. – 12:15 a.m. | 1/1 | Must be approved |
| ATTENDANT | 5:00 p.m. – 12:00 a.m. | 1/1 |  |
| SUPPORT | 5:00 – 9:00 p.m. | 1/1 |  |
| CHECK-IN | 5:00 – 9:00 p.m. | 1/1 |  |
| LEAD | 12:00 – 6:15 a.m. | 0/1 | Must be approved; overnight |
| ATTENDANT | 12:00 – 6:00 a.m. | 0/1 | Overnight |
| LEAD | 6:00 – 11:00 a.m. | 0/1 | Must be approved |
| ATTENDANT | 6:00 – 11:00 a.m. | 0/1 |  |
| BREAKDOWN | As needed | 1/4 | Support/ops |
| LAUNDRY | As needed | 2/4 | Support/ops |
| CLEAN UP | As needed | 1/2 | Support/ops |
| RESET BUILDING | As needed | 0/2 | Support/ops |

**Data lesson:** the "5pm" group label is not the start time for every role. The import must read each role's actual start/end. Overnight and as-needed roles need explicit flags and different scheduling logic.

## Appendix B — What to build first (smallest useful version)

- A staging page: "Find shifts that fit."
- Availability form: recurring + one-off, morning/evening/overnight, flexible.
- Match list using the Dec 30/31/Jan 1 sample roles.
- Volunteer choose → draft summary → confirm/decline.
- Staff draft view: coverage, gaps, swaps, roster export.
- Clear statuses: proposed / pending / confirmed / declined / filled / gap.
- Mobile-first, accessible, with a phone/paper fallback note.
