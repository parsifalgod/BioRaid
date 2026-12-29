# Wave12: five new original evidence-rich cases

## Import and scope
- Directory quality-wave12, import tasks.json (array of five), curation.json (10 projections), revisions.json (optional old→new navigation link only). Existing IDs, grades and history remain unchanged. qualityRevisionOf points to nearest pedagogical anchor, not identical content; human's anchor is a renal membrane transport analogy, not a replacement.
- Coverage.json records exact per-case novelty, new skill, source comparison, keys and QA. Compared against the live 1602-task snapshot; searched titles/topics/stems for methylmalonyl-CoA, SGLT/CFTR/NKCC, topoisomerase/decatenation, piRNA/hybrid dysgenesis and trait-mediated cascades. Read the actual nearby old cases carbnew14, humore16, mol2604, gen3new29 and econew09. Distinct question, inference and data in each; proximity of topic intentional for progression. No claim that every imaginable overlapping biology concept was exhaustively absent.
- All five have original visuals carrying essential data, five independent Part III claims plus one nontrivially derived Part V answer. V includes referenceIndices:[0] to retain evidence in isolation. No new external laboratory protocols, pathogen experiments or real medical guidance. Model numbers explicitly conditional; source references provide mechanistic context, not model data. Original author work, not official questions or source figures copied.
- These are candidates for high-level evidence-rich Olympiad practice, not certified difficulty or empirical pass-rate. Difficulty variation includes appropriate conceptual checks; not every true/false statement is an independent complex calculation.

| Record | Evidence and new skill | Exact V key |
|---|---|---|
| qualityw12-01 carbon | Propionyl structure, two Fischer epimers and linear product; unknown enzyme block from independent substrate bypass plus cofactor rescue, separate C3/C1 isotope pulse. | 45/8 = 5.625 µmol M+4 |
| qualityw12-02 human | Intestinal epithelial SGLT1, CFTR, NKCC1; opposite initial intracellular Cl changes with identical later stationary flux; direction of charge and water measured separately. | 19297/60 = 321.6167 µA |
| qualityw12-03 dna | Calibrated topoisomer classes, ATP removal and independent decatenation; minimum event count is not actual count. | 11/5 = 2.2 |
| qualityw12-04 gen | Reciprocals with identical nuclear F1 genotype; matching vs nonmatching maternal small-RNA controls; unequal germ-cell sample counts normalized. | 375/4 = 93.75% |
| qualityw12-05 eco | Cue-only × density factorial, independent free predator, integrate abundance-time graph and calculate counterfactual order-specific partition. | 500/11 = 45.4545% |

## Scientific controls
- Carbon Q and R are mirror projections and path direction is constrained only in teaching assay. Equal substrate accessibility and no alternate flow provided; AdoCbl rescue identifies limiting function not exact genotype. P and bicarbonate label independent, all four carbon atoms retained before S; actual product 60 µmol, input P 80. 
- Epithelial model explicitly defines convention positive charge transport lumen→blood and measured water sign. Glucose is neutral, NKCC1 electrically neutral, Cl⁻ secretion and Na⁺ absorption have same conventional current sign; external compensation current opposite. Early intracellular concentration change distinguished from later steady flux so no inconsistent conserving steady-state accumulation.
- Topology gel calibrated classes are schematic, not migration order or actual band intensities. Type I can relax adjacent topoisomers; type II changes Lk by 2 per completed duplex passage. Lack of ATP-dependent products does not establish failure of binding. Product class 101 relative relaxed 100 is positive; Y preserves starting odd parity. Minimum completed events 1/2/3 with weights .1/.6/.3. 
- piRNA case hypothetical one-locus, same T/+ F1 daughters; no genetic construction details. Correct denominator before comparing germline insertion counts; matching RNA rescue supports sequence-specific suppression, not T deletion or unique individual sterility cause. 
- Ecology signal manipulation physically separates predator access; plant growth constant and no direct predator effect by stipulation. Population exposure integrated from 20/15/12/10/6 across four hours (50 animal-hours). Density-first attribution explicitly chosen; reverse order yields different decomposition, same total effect.

## Tests and visual review
- numeric-test.py reads SVG structure and tables back independently; all exact values Fraction(45,8), Fraction(19297,60), Fraction(11,5), Fraction(375,4), Fraction(500,11), all 25 semantic keys and old scoring snapshots checked. Recovers topoisomer Lk via diagram coordinates and population curve via circle coordinates. Exact isotopologue state probabilities enumerated. Table text bounding widths measured with conservative font metrics. PASS.
- engine-test.mjs uses current site's actual grading functions; all 160 binary matrices and progressive 0/0/1/2/3/5 scores, shuffled keys and explanatory segment parsing, exact decimal/comma representations and 2-decimal rounding accepted, adjacent wrong value rejected. PASS. Matrix true counts 2/4/3/3/3. 
- All five actual SVGs rendered with Inkscape and visually inspected at 1024px: structures and epimers readable, compartment labels clear, gel class calibration visible, probability/control table clear, ecology graph exact points labeled. These are author graphics, not actual microphotographs. 
- Re-run from scratch work dir: python quality-wave12/numeric-test.py ; node quality-wave12/engine-test.mjs. Generator is quality-wave12/generate.py. Old-key-snapshot.json stores only grading-related fields of the five old anchors to detect accidental changes; not user attempt data.

## Primary literature verified (model numbers original)
- Methylmalonyl epimerase: https://pmc.ncbi.nlm.nih.gov/articles/PMC6525113/ ; mutase isotope mechanism: https://pubmed.ncbi.nlm.nih.gov/2870921/ ; pathway model organisms: https://pmc.ncbi.nlm.nih.gov/articles/PMC2761207/.
- Intestinal electrogenic chloride transport: https://pmc.ncbi.nlm.nih.gov/articles/PMC5289505/ ; SGLT1 glucose/Na transport current: https://pmc.ncbi.nlm.nih.gov/articles/PMC6679390/.
- Type IA one-at-a-time removal: https://pmc.ncbi.nlm.nih.gov/articles/PMC129409/ ; type II measurements: https://www.nature.com/articles/35009144 ; duplex unlinking: https://pmc.ncbi.nlm.nih.gov/articles/PMC187850/.
- Maternal piRNA silencing: https://pubmed.ncbi.nlm.nih.gov/19039138/ ; differential suppression after transposon invasion: https://pmc.ncbi.nlm.nih.gov/articles/PMC3246748/.
- Nonconsumptive/trait-mediated cascades: https://pmc.ncbi.nlm.nih.gov/articles/PMC23467/ and https://pubmed.ncbi.nlm.nih.gov/18811324/.
- Grade-10 final-stage official reference for III/V general format: https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/final/biol/tasks-biol-10-teor-final-24-25.pdf.
