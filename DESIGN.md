# Base Impact — Design System & Style Guide

> **Last updated:** December 2026
> **Purpose:** A single source of truth for the visual design, interaction patterns, and content tone across the Base Impact website.
> **Audience:** Anyone editing code, writing copy, or building new pages.

---

## 1. What this site is

Base Impact Inc. is a Florida nonprofit (501(c)(3) pending) that connects neighbors with food, shelter, and essentials, and helps small nonprofits with technology. The site serves **two equal-audience groups**:

- **Neighbors seeking help** — a person in crisis or low-income who needs to find food, shelter, health care, financial help, legal aid, and more, fast and nearby.
- **Small nonprofits seeking support** — a small org that needs grants, funding, donations, tech help, or volunteers.

The directory (`/directory`) is the highest-traffic utility. It must work on **any phone**, on any connection, in any language a Brevard resident would use.

---

## 2. Design principles

1. **Help first.** Every screen answers "what can I do right now?" before asking "how does your organization work?"
2. **Trust is visible.** Verified dates, open/closed status, distance, and who verifies a listing are shown, not buried.
3. **Mobile is the default, not a fallback.** If it isn't great at 390px, it isn't done.
4. **Accessible by construction.** Contrast ≥ 4.5:1 for body text, keyboard focus always visible, labels on every input, status communicated to screen readers.
5. **No fake urgency, no dark patterns.** We never hide the emergency path behind a scroll. We never make a donation the only way to find help.
6. **Plain language.** Short sentences, no jargon, no all-caps body text. Say "Call 211" not "Utilize the resource hub."

---

## 3. Design reference

**Primary reference:** [findhelp.org/housing/all?postal=32775](https://findhelp.org/housing/all?postal=32775)

- Clean, professional, information-dense program cards
- Filter panel with collapsible sections (Program Filters, Demographics, Income Eligibility)
- Results count + sort (Relevance / Distance)
- Pagination, "Viewing 1–10 of N results"
- Claimed-program badges, "Reviewed on" dates, expandable details (Eligibility, Documents Required, Next Steps)

**Design goals carried over:**

- Filter panel that **groups related options** and collapses when unused
- **Sort by relevance or distance** as a first-class control
- **Result count** always visible and updated live
- **Pagination or explicit load-more** with "Viewing X–Y of N"
- **Program cards** with a consistent hierarchy: identity → what they do → where → how to apply → status

**Design goals for Base Impact specifically:**

- Nonprofit trust signals: 501(c)(3) pending disclosure is **always visible** on donation pages
- Fundraising CTA that is **never the only path** — help comes first
- Community warmth: photos of real people, real places, real neighbors

---

## 4. Colour system

Base Impact uses a **dark-first, electric-blue** palette derived from the Astro Launchpad reference. Every colour is a token with exactly one role.

### Surfaces

| Token               | Value     | Use                         |
| ------------------- | --------- | --------------------------- |
| `--color-page`      | `#000000` | Page background             |
| `--color-card`      | `#111111` | Cards, panels               |
| `--color-inset`     | `#1c1c1c` | Inset rows, tag backgrounds |
| `--color-band`      | `#0a0a0a` | Alternate bands             |
| `--color-band-deep` | `#161616` | Deeper bands                |

### Text

| Token           | Value     | Use                |
| --------------- | --------- | ------------------ |
| `--color-body`  | `#ffffff` | Primary text       |
| `--color-muted` | `#b9b9bf` | Secondary text     |
| `--color-faint` | `#a8a8ac` | Tertiary, metadata |

### Accents

| Token                | Value     | Use                                |
| -------------------- | --------- | ---------------------------------- |
| `--color-accent`     | `#1717e5` | Primary brand blue (fill)          |
| `--color-link`       | `#a3a3f7` | Links on dark surfaces (WCAG-safe) |
| `--color-fill`       | `#1717e5` | Primary button fill                |
| `--color-fill-hover` | `#3333f0` | Button hover                       |

### Status

| Token              | Value     | Use                   |
| ------------------ | --------- | --------------------- |
| `--color-positive` | `#198754` | Open, available       |
| `--color-caution`  | `#ffc107` | Soon, reduced cost    |
| `--color-critical` | `#dc3545` | Closed, critical need |
| `--color-inactive` | `#a0a0a4` | Unknown, inactive     |

### Tints (backgrounds for status)

`--color-tint-positive`, `--color-tint-caution`, `--color-tint-critical`, `--color-tint-inactive` — 16% alpha of the status colour.

### Text on tints

`--color-on-positive` (`#4ade80`), `--color-on-caution` (`#ffd34d`), `--color-on-inactive` (`#c7c7cc`), `--color-on-critical` (`#fca5a5`) — guaranteed ≥ 7:1 on tint backgrounds.

### Signage

- `--color-signal` (`#4d4df0`) — focus rings, active states
- `--color-signal-soft` (`rgba(23,23,229,0.25)`) — soft focus backgrounds

---

## 5. Typography

- **Family:** Inter (self-hosted, weights 300–700) with system-ui fallback.
- **Display:** Inter, weight 700, tight line-height for headlines.
- **Body:** Inter, 1rem/1.6.
- **Scale:** `text-xs` (0.75rem), `text-sm` (0.875rem), `text-base` (1rem), `text-lg` (1.125rem), `text-xl` (1.25rem), `text-2xl` (1.5rem), `text-3xl` (1.875rem), `text-4xl` (2.25rem), `text-5xl` (3rem).
- **Rules:**
  - No body text below `0.75rem`.
  - Metadata and labels: `0.625rem`–`0.6875rem`, uppercase, letter-spacing `0.08em`.
  - Never use all-caps for body text.
  - Line length: max ~75 characters.

---

## 6. Spacing & layout

- **Base unit:** 4px. Spacing scale: `0.25rem` (4), `0.5rem` (8), `0.75rem` (12), `1rem` (16), `1.25rem` (20), `1.5rem` (24), `2rem` (32), `3rem` (48), `4rem` (64).
- **Container:** `max-w-7xl` (80rem) with `px-4 sm:px-6 lg:px-8`.
- **Section padding:** `py-vh-2` (2 vertical-height units), `py-vh-3` for hero/emphasis.
- **Radii:** `rounded-lg` (8), `rounded-xl` (12), `rounded-2xl` (16), `rounded-5` (20) for cards.
- **Shadows:** `shadow-border` for subtle borders; `hover:shadow-border-hover` on interactive cards.

---

## 7. Component library

### Buttons

- **Primary fill:** `bg-fill text-on-fill` — `#1717e5` background, white text.
- **Secondary outline:** `border-line bg-card text-body hover:bg-inset`.
- **Destructive/urgent:** `bg-fill-critical text-on-fill` for emergency actions.
- **Hover:** darken or shift to `--color-fill-hover`.
- **Focus:** `outline: 2px solid var(--color-signal); outline-offset: 2px`.
- **Touch targets:** minimum `44px` height on mobile.

### Inputs

- Full-width, `rounded-xl border-line`, `px-4 py-3` (mobile: `min-h-11`).
- Background: `var(--color-page)`, text: `var(--color-body)`.
- Labels: `sr-only` or visible, never placeholder-only.
- Search inputs have a clear button and optional datalist suggestions.

### Filter panel (directory)

- **Desktop:** left sidebar (fixed/sticky), collapsible sections with headings.
- **Mobile:** bottom sheet (slides up, max-height 75vh) with a fixed toggle button at viewport top.
- Sections: **Program Filters** (contact method, hours, cost, language), **Demographics** (age, household, income, etc.), **Income Eligibility** (household size, monthly income).
- Accordion groups open by default on mobile so category chips are visible without scrolling.

### Result card

- Cover photo (optional, 16:9) with lightbox on click.
- **Open-now badge** top-right (pulsing dot).
- Header: category · partner type, name, tags (max 4 + "+N more"), save button.
- Distance row: prominent, inset background, "How far · X mi away".
- Body: address (with copy button) + hours (side-by-side on ≥640px), collapsible "Details" and "Research notes".
- Actions: **Call** (primary) + **Map** + **Web** (secondary).
- Footer: status badge, verified date, "Report an issue".

### Status badge

- Pill with dot: open (pulsing), soon (static caution), closed (static critical), unknown (static inactive).
- `aria-live="polite"` on open state.

### Empty state

- Icon, headline, hint, and up to 4 suggested actions (widen radius, clear category, uncheck open now, search different keyword).
- "Clear all filters" button.

### Pagination / load more

- "Viewing 1–10 of 263 results" with results count.
- "Load more" button or numbered pagination.

### Search

- Search input with magnifier icon and clear button.
- Datalist suggestions from resource names, tags, categories, groups.
- Keyboard shortcut: `Ctrl/Cmd + K` opens search modal.

### Crisis banner

- Sticky or prominent at top: "Need immediate help?" + **Call 211** + **Crisis 988** buttons.
- Emergency help is always reachable in ≤ 2 clicks from the directory.

---

## 8. Interaction patterns

- **Filter changes** apply immediately (no "Apply" button for simple toggles; an explicit "Show results" button only for multi-step forms like income eligibility).
- **Saved resources** persist in `localStorage`; a saved-bar appears when the Saved filter is active.
- **Map view** is a toggle, not a separate page; the map is sticky on desktop, full-width on mobile.
- **Report an issue** opens a dialog with a structured form (issue type, details, email optional) and Turnstile bot protection.
- **Distance** is recomputed client-side from the visitor's ZIP or GPS so each person sees distances from where they are.
- **Distance modes:** driving (default) and walking.

---

## 9. Content tone

- **Neighbor-facing:** direct, warm, no shame. "You need food. We can help." Not "Please submit an application for assistance eligibility."
- **Nonprofit-facing:** practical, grant-oriented, honest about what we can and can't do. "Apply for the AI hardware grant" not "Unlock your potential with technology."
- **Disclosure:** if 501(c)(3) is pending, say so plainly on donation pages. Never imply tax deductibility before status is granted.
- **Accessibility:** "Crisis 988" not "988 Suicide & Crisis Lifeline" in tight spaces; full name on hover/where space allows.

---

## 10. Performance & mobile rules

- **Mobile-first:** every component is designed at 390px, then enhanced at 640px and 1024px.
- **No horizontal overflow** at 320px.
- **Lazy-load** images below the fold; set width/height to prevent CLS.
- **Font self-hosted** (Inter woff2), `font-display: swap`.
- **Skip link** on every page; focus trap in modals and search.
- **Reduced motion** respected: `@media (prefers-reduced-motion: reduce)` disables pulses and transitions.

---

## 11. Dark mode & light mode

The site is **dark-first** but must remain usable in light mode. All colours are tokens; new surfaces must define both. If a component cannot meet 4.5:1 in light mode, it is wrong.

---

## 12. Accessibility checklist

- [ ] Every input has a label (visible or `sr-only`).
- [ ] Every icon-only button has `aria-label`.
- [ ] Status communicated to screen readers (`aria-live`).
- [ ] Focus visible on all interactive elements.
- [ ] Modals trap focus and return it on close.
- [ ] Touch targets ≥ 44px.
- [ ] Text contrast ≥ 4.5:1 (body), ≥ 3:1 (large text).
- [ ] Reduced motion respected.
- [ ] No keyboard traps.

---

## 13. Where to look next

- **Directory component:** `src/components/DirectoryApp.astro` + `src/components/ResourceCard.astro`
- **Directory styles:** `src/styles/global.css` (tokens at top, component styles throughout)
- **Directory data:** `src/lib/resources/` (load, types, logic, links)
- **Design audit docs:** `docs/directory-database.md`, `docs/MOBILE-FILTER-AUDIT.md`
- **Root config:** `astro.config.mjs`, `wrangler.toml` (if present), `public/_headers`
