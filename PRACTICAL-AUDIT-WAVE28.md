# Wave 28 — проверка 16 практических фотографий (не расширение банка)

Scope: current active task records, 16 distinct embedded source JPGs, no archives and no previously audited wave20/21/22 IDs. Chosen to bias toward neural, kidney, reproductive and vascular practical fields; A-level photo-task claims available in the active set were already checked, so this is not a representative A-level difficulty audit. Exam level is **not** upgraded by this geometry exercise.

Every original field reviewed visually; source metadata, complete frozen task, dimensions and exact SHA-256 per JPG are in `snapshot.json`. Contact-0..3, grids, magnified details and new-ROI overlays are review artifacts only, never replacement photographs. All 8 final overlays visually reinspected. Exact normalized percentage coordinates use production JPEG, no extra crop or scaling transformation.

| Task / image | Observation and action |
|---|---|
| histop02 / h05 | Interstitial pink cell clusters between seminiferous tubules. Old polygon omitted part of cluster, including lower connected area; included white vascular/cellular gap. Version with conservative disjoint cellular regions, avoids lumen; identity morphologically plausible, not immunochemical proof. |
| histop03 / h07 | Thyroid follicles/colloid visible; actual selected local lumen valid, retained. |
| finalWave5hc01 / h116 | Chorionic villus and selected fetal capillary valid; actual photo separated from model numerical data; retained. |
| histnew20 / h53 | Morphology of Purkinje cells, silver stain. Source explicitly reports 31 stacked photographs; not single optical plane. Distractor pseudounipolar spinal cord corrected to spinal ganglion; index unchanged. |
| histnew21 / h54 | Renal medulla image, physiology mapping. Descending thin limb water permeability is segment-dependent (upper AQP1+ vs deep AQP1-negative); clarified. |
| histc07 / h100 | Rabbit spinal cord, embedded text “Rabbit spinal cord 40x” matches organ already named in task; no reveal of graded underlying mechanisms. Retained. |
| histc08 / h101 | Prominent green branching profile and multiple red profiles; no subtype proof from colors. Source page inaccessible on pass, not bypassed; metadata unchanged, stem and rationale constrained only to visible morphology. |
| histc10 / h103 | Medullary section and physical pointer as already described; not an answer hint in functional item. ADH changes water in both cortex and IMCD, so old broad matching potentially nonunique. Specify cortical water response vs terminal IMCD urea response; retain same index, explain AQP2 also present in terminal IMCD. |
| histb15 / h92 | Macaque ovary; 50 µm scale per source. Old “primary follicle” nomenclature and absent antrum overlap. Specify unilayer primary and multilayer preantral stage; unchanged key. |
| histe04 / h117 | Ciliated columnar epithelium of fallopian tube; photo supports folded epithelial morphology, theory questions not proof of function. Retained. |
| histe24 / h137 | Thalamic neuron H&E, source is control photograph in case material; task does not diagnose infarct from this image. Retained. |
| histe26 / h139 | Rete ovarii at hilum, epithelial tubules, functional statements do not demand identification from stain alone. Retained. |
| anphoto03 / h18 | Pinus root secondary growth. Tiny rectangle misses radial tracheid rows; outer purple band also broader than old mask. Multiple conservative subareas accept verified wood/outer protective tissue, exclude conspicuous separate cavities and gaps. No chemical identity inferred from stain. |
| anphoto05 / h20 | Fern root, stele interior clearly extends beyond old polygon; upper-left cortical parenchyma likewise. Expanded masks inside visible local region; no click on arbitrary distant cortex, ring or stele allowed. |
| anphoto17 / h32 | Aristolochia woody stem. Two selected large vessel lumens and lower-right ray each much wider than old ROIs; limited prompt to these local recognizable profiles, masks follow clear lumen and ray interiors. |
| anphoto15 / h30 | Zea leaf broad left vessel lumen, small old rectangle rejects obvious interior. Expanded internal contour, excludes walls. Corrected "longitudinal profiles" to transverse profiles of longitudinal bundles. |

Source attribution per snapshot. Major image source confirmations: Commons source pages for h05, h07, h116, h53, h100, h103, h92, h137, h139, h18, h20, h30, h32; retained project provenance on h54/h117, no new claim beyond visible content. h101 source returned unavailable. Primary renal evidence: [measured descending thin limb water permeability/AQP1](https://pmc.ncbi.nlm.nih.gov/articles/PMC3921823/), [ADH and urea transport](https://pmc.ncbi.nlm.nih.gov/articles/PMC2736771/), [AQP2/vasopressin collecting duct](https://pmc.ncbi.nlm.nih.gov/articles/PMC3543621/).

## Patch, exact guard, verification

- `versioned-tasks.json` five separate versions, 8 changed point fields, all other fields equal; same photo source/sha. Old tasks never modified in the isolated work.
- `version-guards.json` complete old record, exact canonical old/new SHA, old field snapshot and reason, tests and photo SHA. `old-to-new.json` mapping. In integration mark old records historically ambiguous (using established legacyAmbiguous132 / qualityReviewReason / correctedVersion135 conventions); preserve old grading and held submissions. No new calibration claim/qualityEvidence; versions are not additional underlying distinct practical situations.
- `curation-retarget.json` one exact matching projection to new version; never rewrite already selected/saved exam descriptors.
- `text-guards.json` 13 exact same-key text changes (5 older stations). Paths and old strings must compare exactly before applying; no answer, tolerance, ROI or position key changed. Where an old match was ambiguous, wording is now unique; historical scores not recalculated.
- `point-tests.json` 95 visually chosen coordinate checks, independent polygon math with 0.25% boundary tolerance and production `mark26` in Node against current primary. **33 rescued**, 14 previously accepted still accepted, 46 rejected before and after, 2 old false positives (white lumen of h05) now rejected. No claim that all tissue points across full images are scorable; masks intentionally conservative and descriptions point to local visual target. 
- Commands: `python practical-audit-wave28/build.py` and `node practical-audit-wave28/test.mjs`: passed. No primary/live changes.
