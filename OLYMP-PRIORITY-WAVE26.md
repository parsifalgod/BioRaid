# Wave26 optional advanced full-exam selection

Isolated v141 snapshot; no primary checkout, live site, or profile edits. Apply `wave26-exam-priority.patch` to primary via `git apply --check` then `git apply`; copy `scripts/test-olymp-priority.mjs` as a new independent regression. No new dependencies or storage migration.

Unchecked common checkbox for both formats. Priority uses a weighted exponential random ordering (A 10, reviewed evidence excluding C/review 6, B 2.5, unrated 1, C/review 0.12 + late fallback), preserving track balancing, unique original lineage, Part III evidence preference, Part IV length ordering and all part sizes. 2025/26 special numeric last case remains mixed/unforced; priority additionally excludes its origin/photo/calibration group from the other slots. Fixed default selector identical at 40 seeded comparisons. Ratings of whole cases are not guarantees of difficulty of individual projected fields.

Aggregate counts saved at assembly and carried into completed history. Mutually exclusive A / reviewed evidence without A / other B / C or review / not rated. No per-question clue, no reclassification from subsequent bank updates, legacy exam rows omit unknown composition. Imported aggregate numeric validation prevents HTML injection. Existing save/rollback path unchanged.

## 100 seeds × 2 modes × 2 formats (400 complete draws, zero duplicates, all 13 tracks)
| Metric (mean unless otherwise) | 80 standard → priority | 83 standard → priority |
|---|---:|---:|
| A cases | 8.52 → 13.87 | 8.50 → 13.56 |
| qualityEvidence flag (includes overlaps with A & B) | 15.60 → 18.29 | 15.42 → 17.38 |
| C/review | 4.62 → 0 | 4.90 → 0 |
| unrated | 54.78 → 48.74 | 57.65 → 52.44 |
| matching pairs per case | 6.066 → 6.065 | 6.112 → 6.116 |
| adjacent overlap | 20.05 → 23.75 of 80 | 25.49 → 29.81 of 83 |
| distinct origin keys across 100 | 805 → 744 | 787 → 719 |
| always selected | 3 → 3 | 5 → 5 |
| max gap among track counts | 1 → 1 | 2 → 2 |

These are measured v141 selection properties, not empirical difficulty, and do not claim a pure A variant. Reproducible raw JSON: baseline.jsonl, priority.jsonl. Optional mode increases expert A selection by ~60%, eliminates low-rated items in measured draws without claiming future hard guarantee; modest variety cost. Existing matching length maintained, no narrowed fixed set. Tests: test-olymp-priority 30 seeded pairs per format + aggregate snapshot and legacy history, exact baseline comparison 40 seeded draws. Existing test-olymp-variant, test-exam-ux116 and test-exam-recall-transaction passed in isolated source. 
