# Wave 10 — five carefully upgraded author cases

Files quality-wave10.json (5 records × 2 fields), quality-wave10-curation.json, quality-wave10-revisions.json, generator .py, independent numeric/semantic check and actual engine .mjs. No change to source/site. Old IDs/answers retained. All new records qualityEvidence=true, qualityRevisionOf points to old case; import may add old→new qualityUpgrade convenience link, not migrate historical work.

| Old | New | What must be inferred from evidence | Part V key |
|---|---|---|---|
| bot3-21 (C) | qualityw10-01 | Original orthogonal flower sections: position of ovary and placenta, limits of locule count. Independent pollen mutant data use paternal DNA allele in embryo vs endosperm, separate two fertilization events and initiation of division (not equivalent). | 1064/2832×100 = 37.57062147% |
| carbnew16 (C) | qualityw10-02 | Original numbered C16 structural chain and three distinct label sources: priming acetyl, malonyl acetyl fragment, extra carboxyl. Separate methyl/carboxyl position and carbon loss; unequal label probabilities. | M+2 probability 27.262976% |
| ph3new21 (C) | qualityw10-03 | Independent single, double and rescued lines; distinguish LCNP formation vs ROQH1 relaxation through epistasis; independent active PSII measure separates quench and damage. | apparent k ratio ln(5)/ln(10/9)≈15.27553185 |
| eco6new09 (B) | qualityw10-04 | Reciprocal host-by-soil community transfer in same substrate and field root-exclusion × enemy-exclusion; independent contrast separates host-specific component and competition (not naming pathogen). | mean interaction 39.5 percentage points |
| gen3new12 (B) | qualityw10-05 | Four embryo crosses randomized to two gestational environments plus postnatal environment; distinguish direct additive response, uterine effect, reciprocal-origin effects, and naïve breeder equation. | bias 30 percentage points |

Each includes 5 separately scored Part III statements and one Part V numerical consequence. New tasks are original teaching models: numbers conditional, no published data copied. Visual measurements required, not duplicated in stem. Bot and carbon include custom vectors in addition to original measurement tables; other cases need exact table data and multiple controlled comparisons rather than decorative plots. Both Part III and projected Part V retain full essential figure via curation: index0 part3 references []; index1 part5 references [0]. Detailed per-claim rationales, numeric reasoning, general why with no positional answer list. Difficulty targeted at evidence-rich final stage; actual empirical difficulty not claimed until expert/student evaluation. Matrix true counts 2/4/3/3/3, varied.

## Independent QA
- SVG XML and Russian text widths validated; source IDs and all frozen baseline fields' scoring keys checked. 
- Rendered botanical and C16 diagrams in Inkscape and inspected visually; original diagram not represented as microphotograph. Botanical cross-section dashed line corrected to traverse the shown ovules, visible color legend; C16 carbon numbering explicit.
- Independent readback from SVG data (not repeated generator arithmetic): botanical per-nucleus copy counts; fatty acid 256-outcome enumeration with exact fractions (expected label count 4, only even numbers); photochemical independent log ratio; ecology both reciprocal contrasts 42 and 37 and field additive expectation 80 vs 85; genetics uterine and postnatal contrasts plus naïve/control estimates.
- quality-wave10-numeric.py **PASS**, 25 semantic keys, all five numeric derived values, baseline old keys unchanged, Part III/V evidence retained, no text overlap.
- quality-wave10-test.mjs **PASS**, 160 binary response combinations, matrix scoring 0/0/1/2/3/5, explanation/key shuffle, actual engine accepts exact and comma-form numeric, rounded noninteger answers accepted and adjacent wrong values rejected. 
- Exact expected values read back: Fraction(6650,177), Fraction(425984,15625), 15.27553184782224, Fraction(79,2), 30. 
- Numeric denominators clearly units; proportional vs percentage-point differences explicit. No exact answer in question title or stem. 
- Bot caveat: no paternal DNA marker does not itself rule out autonomous central cell division; published study of single fertilization specifically motivates this nuance. Carbon conditional model excludes isotope exchange; HCO3 label lost as CO2. Photo 2 time points support effective decay constant **under stipulated exponential model**, not proof of actual kinetic law. Eco additive interaction scale does not establish community-wide diversity effects. Genetics reciprocal equal means are not proof of absence of imprinted/cytoplasmic effects, and h² estimate conditional on explicit additive model.

## Primary sources checked
- Carpel development & ovule sections: https://link.springer.com/article/10.1186/s12915-016-0336-4 (developmental anatomy, not exact original diagram of inferior ovary); single fertilization: https://pmc.ncbi.nlm.nih.gov/articles/PMC2867206/ ; autonomous central-cell proliferation nuance: https://pubmed.ncbi.nlm.nih.gov/16311592/ .
- Human fatty acid synthase condensation structural dynamics: https://www.nature.com/articles/s41586-025-08782-w ; biotin carboxylase substrate binding: https://pmc.ncbi.nlm.nih.gov/articles/PMC4654113/ .
- LCNP qH paper https://pmc.ncbi.nlm.nih.gov/articles/PMC5810567/ ; ROQH1 relaxation https://www.nature.com/articles/s41477-020-0591-9 .
- Reciprocal plant–soil feedback https://www.nature.com/articles/nature09273 ; parallel density-dependent survival experiment https://onlinelibrary.wiley.com/doi/full/10.1111/j.1461-0248.2010.01520.x .
- Prenatal/postnatal maternal effects in selected lines: https://pubmed.ncbi.nlm.nih.gov/10793643/ and https://pubmed.ncbi.nlm.nih.gov/10511566/ .
- Official general III/V inspiration: https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/final/biol/tasks-biol-10-teor-final-24-25.pdf . No official text or diagram reproduced.
