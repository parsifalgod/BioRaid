# Independent difficulty calibration, wave9

## Scope and limits
Frozen sample `difficulty-calibration-wave9-sample.json` contains 50 old records, exactly 25 graphical assets (plots, schematics, or photo), 25 without a graphical asset. Independent tables count as **evidence** even for non-graphical records. 13 tracks, stratified 2 per graphical status per track, except one visual histology case (remaining eligible histology is photographic) and one additional non-graphical plant case. SHA-256 ordering fixed before scoring. Excluded 637 exact IDs from waves6/7, revision maps and selected earlier audit reports. **No overlap with wave6/7 or wave8 source IDs.** Two records (phnew11, plnew09) carry earlier broad-audit scientific clarifications already present in snapshot; they were not previously difficulty-rated in these calibration waves. No claim every prior broad QA record was unknown.

Same 6×0–2 rubric E/N/R/D/P/L, strict A threshold: E=2, L=2, total≥10, R/D/P≥1; B advanced training, C foundational/guided. Evaluated record content (not user success, no prediction of national percentile). A genuine photo by itself is not evidence-rich if organ name is given and every question is general knowledge. Parts I/II/IV legitimate for knowledge; avoid passing low-demand factual matrices off as Part III. Official comparison anchored in 2024/25 grade-10 original final theory (III Chara pH, histology experiment, genome assembly) and 2025/26 grade-10 theory (III symbiosis, pollination controls, developmental/cell mechanisms). Official links in wave6 report; no official question copied.

## Result
50: **9 A, 28 B, 13 C**; mean 7.86/12. Means E 1.16, novelty 1.12, reasoning 1.50, distractors 1.08, scoring 1.78, leak resistance 1.22. Only these 50; no extrapolation to 1573 bank or claim of empirical level certification. 9 A: celint5-12, celint5-09, molvis04, econew14, eco3-14, gen3new11, human03, hu6new10, micro11. The two hidden-path photon calculation cases pc-block-2 and pc-rotor-2 are important B training (scores below A threshold because explanation/partial scoring or scope), not bad exercises.

## Exact safe patch
13 edits across 10 IDs, all historical answers, numeric values, field types, units, explanations and positions unchanged. Use old whole-value guards, not blind replacements. No source modification done here.
- carbnew16: bicarbonate supplies the carboxyl carbon to acetyl-CoA carboxylation (rather than calling free CO₂ the directly supplied substrate); decarboxylation conclusion and key unchanged.
- carbexp25: remove 12 nmol/min from question prompt, use existing global plotted rate. 12×4=48; (40−12)/40=70%.
- celdeep18: move repeated values out of stem, add labels 2/0, 85/1, 1/80 to original SVG to retain exact readings; limit pre-injury lineage marking requirement to this specified origin-tracing experiment (not a universal method rule).
- gen3new12: move values 100/120/108 from stem to existing plot, explain group index. (108−100)/(120−100)=0.4; 108+15×0.4=114.
- huinteg09: correct stale q.why assertion of uniquely assigned GH-feedback defect. Existing field rationale already says compatibility, not unique cause. Cannot diagnose from these three high/low profiles.
- mic5-01: FtsZ/MreB proteins *form* filaments; names are not themselves exclusively polymeric objects; same intended TF key.
- mic5-17: remove duplicated numbers from prose, leave readable plot and exact measurement table; 70/8=8.75, changes 50 and 5 units. 
- plnew17: explicitly unknown line order; remove B identification, maintain constraint that exactly one has reduced incoming leaf sugar. All four line profiles independently distinguish modeled defects; C/WT=90/30=3. Table is essential and preserved.
- plmore12: remove duplicated Fe values, add 10/4/1 point labels at their graph positions. WT reserve increases 4/1=4; not an inference that uptake necessarily increases fourfold.
- invnewb21: clarify measurement as oxygen lost from water, assumes all extracted oxygen reaches hemolymph in this model; 0.032 L/min×3 mg/L=0.096 mg/min. 

Curation patch empty, deliberately: relevant plots/tables are global and original engine provides exact data tables from plots; celdeep18 III already has referenceIndices:[0]; plmore12 SVG is on IV itself. The test verifies this against current curation and exact old paths. No user attempts should be remapped.

## Other high-priority A/B upgrades and issues not fixed silently
- C factual/answer-disclosed III projections: bot3-21 formula extraction, carbnew16 fatty acid recipe, ph3new21 qH/LCNP labels assigned in stem. Retain for reinforcement/knowledge, not high-level Part III unless revised with independent evidence, or relabel projected future format.
- B weak Part III: eco6new09 exact interaction data repeated and numeric answer in matching bank, gen3new12 (patched duplicate, but still pure breeder equation), mic5-17 (patched duplicate, still simple marker comparison), plnew17 (patched labels, but assumption constrained and TF mostly factual), celdeep18 (patched duplicate, still specificity caveats). Consider format II/IV/V or new evidence task rather than artificial promotion.
- histb10 organ named in stem; no item tests the genuine photograph; refocus blind practical after separately inspecting actual image. No change to keys.
- vnew316 graphic describes all six labels in stem; remove in a new revision with an improved, readable layout of ducts/organ boundaries. vnew325 image shows E/F as continuous paths without clear joints; cannot simply delete prose that disambiguates anatomy. Needs revised illustration first. All graphic data claims based on SVG, plot records and field requirements; no assertion that photo pixels establish uninspected diagnoses.
- bot6-12, invnew27, micro12 largely definitions. In invnew27 the text explicitly provides the symmetry planes while simplistic SVG alone does not. Do not remove essential prose without updating figure. 
- carbexp17 sulfur transfer and SAH identity disclosed by text, trivial numeric field. New inversion problem should supply isotope pattern and ask substrate identity rather than delete requisite pathway.
- inv6new12 exact numerical result correct but distractors include implausible anatomy; ideal moment radius assumed perpendicular, label could explicitly refer to lever arm in later revision. 
- phnew11 already uses consistent initial D1 denominators; plnew09 already groups two near-flat curves rather than forcing identity. These scientific corrections should be retained, no new edits.
No confirmed wrong numerical key in this sample. Confirmed scientific/semantic issues are the bicarbonate wording, distinction protein versus filament, stale feedback causal claim, lineage marking scope, and mass balance interpretation; each corrected without changing intended key. Any more substantive key changes require a new version, not patch.

## Verification
`difficulty-calibration-wave9-test.py`: independently recomputed **31/31 numeric fields**, including atom-label route PPP (8 doubly labeled pyruvates and 64 ATP from 24 G6P), binomial mtDNA tail and variance, restriction digest qualitative check in audit, water compartment calculation, carbon seasonal balance, photochemical bypass rates and trapezoid integration, respiratory flux and mineral transport. Test also checks all 50 IDs disjoint, 25/25, 13 tracks, rubric constraints, all historical keys unchanged, exact current old-text match guards, SVG XML label placement and retained reference projection: PASS. No code change/publish.

## Primary sources used for scientific edits
- Biotin carboxylase substrate binding: https://pmc.ncbi.nlm.nih.gov/articles/PMC4654113/ (HCO₃⁻ substrate, carbon transfer) 
- dATP-inhibited RNR: https://www.nature.com/articles/nsmb.2007 (mechanism, not model data)
- Cell lineage: https://elifesciences.org/articles/25726 and https://pmc.ncbi.nlm.nih.gov/articles/PMC5703281/ (differentiation and direct satellite-cell source; not model percentages).
- GH/IGF1 context: https://pmc.ncbi.nlm.nih.gov/articles/PMC4809789/ (feedback system, not diagnosis).
- MreB assembly: https://www.nature.com/articles/35092500 and https://pubmed.ncbi.nlm.nih.gov/14982627/ (filament proteins, coordination of cell-wall morphology).
- SWEET maternal-seed coat transport: https://pmc.ncbi.nlm.nih.gov/articles/PMC4558658/ (experimental evidence for sucrose transfer, not the classroom table).
- Root iron uptake complex: https://pmc.ncbi.nlm.nih.gov/articles/PMC7608170/ (acidification, reduction, transport are distinguishable steps).
- Official task references: https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/final/biol/tasks-biol-10-teor-final-24-25.pdf and https://zsfond.ru/wp-content/uploads/2026/04/1.-teoriya-10-klass.pdf.
