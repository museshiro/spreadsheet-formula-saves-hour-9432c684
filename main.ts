import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Missing-items finder: expected SKUs not received, in one spill

Formula (Excel 365) — paste in C2:
=FILTER(A2:A1000,(A2:A1000<>"")*ISNA(MATCH(A2:A1000,B2:B1000,0)),"✓ all matched")

Example (A=Expected, B=Received, C=Result):
A | B | C
SKU-101 | SKU-102 | SKU-101
SKU-102 | SKU-104 | SKU-103
SKU-103 | SKU-999 |
SKU-104 | |

When: reconciling expected vs received/paid — replaces Ctrl+F per row, or a VLOOKUP helper column plus filtering hundreds of rows.

Error checklist:
- Trailing spaces make equal SKUs differ → TRIM both lists first.
- Numbers as text: 00123 ≠ 123 → convert both columns to one type (Text to Columns).
- Duplicates in A repeat in the result → dedupe A, or wrap the formula in UNIQUE(...).
- Everything listed → B is likely empty; check the paste landed in B2:B1000.
- Over 999 rows → extend both ranges equally (A2:A5000, B2:B5000).
- #SPILL! → clear the cells below/right of C2 so the result can spill.`;

try {
  mkdirSync("/output", { recursive: true });
} catch {}

writeFileSync("/output/entry.txt", entry, "utf8");
