# Directory contract (`src/components/DirectoryApp.astro` + `public/js/directory.js`)

Verified 2026-12-26 against the built `/directory/` page and the 85-test suite.

## One grid, not two

The directory renders a **single** `#resource-grid`. The mobile layout is that same
grid under responsive CSS; there is no separate mobile grid, list, or map element.
The mobile filter sheet reuses the desktop filter markup and the empty-state
clear button (`#clear-all-filters`).

An earlier two-grid design left these IDs in the project docs; they are retired
and must not come back (the regression test pins their absence):

`resource-grid-mobile`, `mobile-list`, `mobile-map`, `map-container-mobile`,
`map-legend-mobile`, `results-count-mobile`, `load-more-mobile`,
`pagination-mobile`, `empty-state-mobile`

`public/js/directory.js` also had a dead lookup for `#clear-all-filters-mobile`
(always `null`). It was removed; the mobile sheet reuses `#clear-all-filters`.

## IDs the client queries

All of these appear exactly once in the SSR HTML. If one is missing, `directory.js`
silently no-ops that behavior, so keep the count at 1:

`clear-all-filters`, `clear-saved`, `county-filter`, `distance-mode`,
`empty-state`, `export-saved`, `filter-bar`, `filter-collapse`,
`filter-summary-count`, `filter-toggle`, `load-more`, `load-sentinel`,
`load-spinner`, `load-status`, `location-status`, `map-container`,
`map-legend`, `open-now`, `pagination`, `print-list`, `radius-select`,
`resource-data`, `resource-grid`, `results-count`, `save-all-btn`,
`saved-bar`, `saved-count`, `search-clear`, `search-input`, `sort-select`,
`state-filter`, `use-location-btn`, `view-list`, `view-map`, `viewing-text`,
`zip-input`

Created at runtime (not in the SSR HTML): `transit-panel-body`,
`transit-panel-close`, `transit-panel-status`.

## Rules learned the hard way

- **Full-width single-column list.** No `grid-cols-3` inside a `1fr_420px` split —
  that produced narrow cards and unreadable addresses. The map is a toggled view,
  not a side column.
- **Interactive IDs must appear exactly once** (`grep -c 'id="x"'`). No `<script>`
  body inside a `<script src=...>` tag. Inline scripts that must execute in place
  use `is:inline`.
- **Verify in the built artifact**, not just the source: a passing build that
  renders the wrong layout is still broken.
- `tests/directory.spec.mjs` → "single-grid contract" fails if a core ID is
  duplicated/removed or a retired ID returns. Update this file and the test
  together when the component intentionally changes.