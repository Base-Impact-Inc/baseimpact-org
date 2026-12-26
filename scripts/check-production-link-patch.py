#!/usr/bin/env python3
"""Check that every broken slot in a link audit is covered by a patch SQL file.

Usage:
    python3 scripts/check-production-link-patch.py AUDIT.csv [PATCH.sql]

The audit CSV is the output of scripts/audit-resource-links.py. The patch is a
series of ``UPDATE resources ... WHERE id = '...'`` / ``WHERE id IN (...)``
statements. This tool fails (exit 1) if any slot classified ``broken`` in the
audit is not assigned in the patch, so a documented patch cannot silently omit
a published listing.

Exit codes: 0 = all broken slots covered, 1 = gaps found, 2 = bad input.
"""

import csv
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_AUDIT = os.path.join(ROOT, "docs", "resource-link-audit.csv")
DEFAULT_PATCH = os.path.join(
    ROOT, "docs", "production-link-patch-2026-12-26.sql"
)
FIELDS = ("website", "service_url", "source_url")


def parse_patch(path):
    """Return {(resource_id, field): True} for every assignment in the patch."""
    with open(path, encoding="utf-8") as fh:
        sql = fh.read()

    # Strip line comments so a "--" note cannot confuse the statement split.
    sql = "\n".join(
        line.split("--", 1)[0] for line in sql.splitlines()
    )
    patches = set()
    for statement in sql.split(";"):
        if not re.search(r"\bUPDATE\s+resources\b", statement, re.I):
            continue
        where_match = re.search(
            r"\bWHERE\s+id\s+(?:=|IN).*$", statement, re.I | re.S
        )
        if not where_match:
            continue
        # Everything quoted after WHERE id is an id value. SET assignments are
        # before WHERE, so this cannot pick up a new URL.
        ids = re.findall(r"'([^']+)'", where_match.group(0))
        if not ids:
            continue
        for field in FIELDS:
            if re.search(rf"\b{field}\s*=", statement, re.I):
                patches.update((rid, field) for rid in ids)
    return patches


def main():
    audit = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_AUDIT
    patch = sys.argv[2] if len(sys.argv) > 2 else DEFAULT_PATCH
    for path in (audit, patch):
        if not os.path.isfile(path):
            print(f"error: not found: {path}", file=sys.stderr)
            return 2

    with open(audit, newline="", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh))

    broken = sorted(
        {(r["id"], r["field"]) for r in rows if r.get("classification") == "broken"}
    )
    covered = parse_patch(patch)
    missing = sorted(set(broken) - covered)
    extra = sorted(covered - set(broken))

    print(f"Audit:  {audit}")
    print(f"Patch:  {patch}")
    print(f"Broken slots: {len(broken)}; patch assignments: {len(covered)}")
    if missing:
        print(f"\nUNCOVERED ({len(missing)}):")
        for rid, field in missing:
            print(f"  - {rid} {field}")
    if extra:
        print(f"\nPatch entries not currently broken ({len(extra)}):")
        for rid, field in extra:
            print(f"  - {rid} {field}")
    if missing:
        print("\nFAIL: the patch does not cover every broken slot.")
        return 1
    print("\nPASS: every broken slot is covered by the patch.")
    return 0


if __name__ == "__main__":
    sys.exit(main())