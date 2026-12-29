# Wave14 — five independent high-difficulty Part IV matching cases

## Import
quality-wave14/tasks.json (five task records, 9 fields), curation.json (five Part IV + four Part V), revisions.json (optional thematic navigation; not regrading or remapping prior history). All new tasks qualityEvidence true and explicitly author synthetic data. Original SVGs rendered (not microphotographs or real published measurement figures). Historical anchors kept intact. No shared source/site modifications. 
Current 1613-record bank searched before authoring: membrane contacts and lipid transfer, lateral-root anatomy, liver zonation, chromatophore/iridophore/photophore, Root effect/retial gas secretion. Closest relevant old cases read individually; new mechanisms and data rather than repeated surface anatomy or numeric input rephrasing.

| ID / old anchor | Essential evidence and causal matching | Optional V |
|---|---|---|
| qualityw14-01 / celnew01 | ER–PM contact geometry, purified lipid carrier assay, PI4P inventories in two membranes and independent secretory reporter; five unknown lesions, not labels of proteins alone. | A/B flux per unit contact 10× |
| qualityw14-02 / annew04 | Layered root morphology + longitudinal cohort numbers I–IV; one defect lowers only a specified conditional transition, identify bottleneck vs loss inherited from earlier stage. | Recover C's endodermal passage, +25.2 emerged mean |
| qualityw14-03 / histc04 | Lobule P/C axes; independent oxygen and Wnt response profiles, GS per viable cell and cell survival. Distinguish tissue loss from cell identity and changed spatial signal. | GS total E reduced 13000/209%≈62.20% |
| qualityw14-04 / invnewb12 | Six optical specimens and independent spectrum, angle, nerve, radial muscle, pigment and dark controls; discriminate pigment expansion, structural color, diffuse reflection, spontaneous light and combined mechanisms. | None; do not inflate count by redundant area arithmetic |
| qualityw14-05 / vnew06 | Independent Hb maximum and low-pO₂ saturation under both pHs, absolute capacity, actual gland acidification and rete gas retention distinguish Root/Bohr/physiological bottlenecks. | Discrete illustrative countercurrent balance, D−C = 2.4 mmol/L |

Part IV matching 26 positions total (5,5,5,6,5). Every case has extra plausible unused option, anonymous group IDs, independently measured attributes; possible repeats permitted by UI, no simple name-to-definition matching. Detailed reason per row explains why the chosen cause fits both constraints and alternatives don't. Competing hypotheses deliberately specified as exhaustive within model; avoid inferring exact molecular cause outside tested alternatives. No claim that these task difficulty labels are empirically calibrated by student performance. Candidate final-level evidence and matching complexity, to be evaluated through learner/expert use.

## Biological caveats
- ORP5/8 in real cells may participate in tethering as well as PS/PI4P exchange; synthetic independent tether geometry explicitly stipulated to isolate the mechanisms.
- Endodermal accommodation can act earlier than "exit endodermis" in real Arabidopsis; checkpoint series is an explicitly simplified model, not an asserted universal strict sequence. Counts are means per standardized cohort, not literal fractional primordia. Ratios conditional on previous stage; primary defect identified only at stage level.
- Wnt reporter measures downstream response, not ligand concentration or exact genetic lesion. GS and Wnt normalized per viable cell. O₂ inversion independent of Wnt is hypothetical capability of model; no claim that intact liver naturally reverses spatial oxygen supply. Separate loss of central cells can lower total GS while retaining GS per cell.
- Actual chromatophore architecture includes multiple optical components; data in F support coexistence of effects, not exact number of cellular layers. E's residual wavelength change independent of radial muscles is evidence for tuning, not direct proof of a particular reflectin reaction. D's dark production excludes ordinary reflection or externally excited fluorescence in the model, not chemical origin or symbiont identity. Samples across species not all structures in a single squid.
- Root effect is reduction in maximal Hb capacity, distinguished from affinity effect at one pO₂. A low-pO₂ response remains, capacity drop absent. f separate from gland acidification. Recurrence L_{n+1}=R+fL_n explicitly an educational discrete model, **not** a universal physiological equation.

## Tests
evidence-test.py independently maps all 26 group signatures back to the exact key using values read from corresponding SVG tables. Calculates four V answers with exact fractions [10,126/5,13000/209,12/5], checks old anchor scoring snapshots and curation. Conservative font-width checks for all table rows. PASS.

engine-test.mjs runs actual current BioRaid grading and exam candidate functions: 4×6^5+7^6 = **148753** complete configurations exhaustively; exact full grade, partial per correct pair 0.5 points (including repeated choices), blank/one missing, deterministic right-option shuffle, key display, incorrect-row feedback, Part IV/V candidate validity and correct V rounded numeric. PASS. Curated V referenceIndices:[0] retains data image; Part IV holds image on itself.

All 5 SVGs rendered via Inkscape and visually inspected at 1200 px. Layered root diagram checked I→IV (III actually reaches cortex, IV traverses epidermis), legibility of chemical exchange arrow labels, lobule landmarks, spectrum contrast, rete arrows and table columns. File screenshots only for QA; task SVGs authoritative. No copyrighted official question text/figures copied.

## Primary sources checked
- Cell contacts: https://pmc.ncbi.nlm.nih.gov/articles/PMC4638224/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5940310/ .
- Lateral root endodermal space accommodation: https://pubmed.ncbi.nlm.nih.gov/24408432/ ; LAX3 and outer cell separation: https://www.nature.com/articles/ncb1754 .
- Liver Wnt spatial response: https://pmc.ncbi.nlm.nih.gov/articles/PMC9588996/ .
- Squid iridophore dynamic regulation: https://pmc.ncbi.nlm.nih.gov/articles/PMC3441077/ and https://pubmed.ncbi.nlm.nih.gov/19776150/ ; multiplicity of skin optical components: https://pubmed.ncbi.nlm.nih.gov/25994635/ ; photophores: https://www.scielo.cl/scielo.php?pid=S0718-19572008000200006&script=sci_arttext .
- Fish Root effect curves: https://pmc.ncbi.nlm.nih.gov/articles/PMC4593521/ ; gas gland acid secretion and countercurrent role: https://pmc.ncbi.nlm.nih.gov/articles/PMC9197889/ ; experimental gas secretion: https://pmc.ncbi.nlm.nih.gov/articles/PMC2195408/ .
- Official general IV format inspiration: https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/final/biol/tasks-biol-10-teor-final-24-25.pdf .
