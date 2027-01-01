# BioRaid scientific/educational sample audit – 28 Dec 2026

Scope: **28 actual existing tasks** (18 photochemistry, 10 plant physiology) drawn from the 205 records in these directions. This is diagnostic sampling, not whole-bank certification. First read stems, options, formulae and whether a graph/table exists **with keys suppressed**, then assess whether the figure carries required information. Then reveal keys, independently compute all 22 quantitative fields, and re-solve new claims against actual data points. Blind test is a content audit (not human experimental difficulty measurement).

## Official calibration (10th grade final)

- [2024/25, official theory](https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/final/biol/tasks-biol-10-teor-final-24-25.pdf), Part III p. 21–29: examples of quantitative inferential alternatives about apoplastic pH and cytoplasmic streaming in Chara, an ecological/tissue image analysis, and complex diagrams/physiology. The actual evidence must matter; a visually attractive illustration is not sufficient. Five independent binary judgments and nonlinear partial grading differ from recall-only.
- [2025/26, official theory](https://zsfond.ru/wp-content/uploads/2026/04/1.-teoriya-10-klass.pdf), Part III #2–5 pp. 26–29: daily temporal patterns coupled with metabolism, a life cycle, water-lily flower tissue vs ambient temperatures, and developmental stages of sieve tube elements. Image/data are not rewritten in the stem as the answers. Appropriate complexity involves choosing between mechanisms, data comparisons, and limitations, not simply unfamiliar protein names.
- Preserve author-model labels; neither BioRaid model numbers nor our changes reproduce these actual problems.

## Blind audit

F=figure/table necessary to solve at least one original field. R=all original fields can be answered without figure (redundant with exact stem data, principles, or analytic model). N=no figure. R is not automatically scientifically wrong or low level; especially formula-only quantitative cases can be useful as analytic training but do not count as genuinely visual evidence tasks.

| ID | Before | Specific finding |
|---|---|---|
| phnew01 | F | Graph necessary for A/B assignment; only one old TF claim needs curve. Other blanket claims are trivial; replace with comparative amplitude, reversal and normalization. |
| phnew04 | R | Stem includes exactly all table values. In explicit model add J=g·pmf so equality of conductance implies equality of current; move readings to table only. |
| phnew09 | F | Mapping A/B/C uses trace but 3 of 5 statements are generic/headline. Compare proportional relaxation and late residual. |
| phnew12 | F | Graph needed for matching only; TF could largely be solved from caveats already spelled out. Use within-row normalized comparisons and a ratio-of-ratios. Keep absolute-rate distinction. |
| phnew15 | F | Figure needed to identify unknown trace; old first proposition overstates donor-side inference from P700 oxidation alone. Test extent of partial compensation at two times and mechanistic limits. |
| phnew19 | R | Leaks outcome that B has more oxidation, gives identities/NPQ; graph dispensable. Remove leak, compare change from baseline with terminal ratio and dark control. |
| phnew21 | R | Conditions I–III assigned explicitly; table gives no indispensable observation for original answers. Later anonymize conditions and add selective rescue controls (NADP+ replenishment vs restored active FNR), do not assert only initial Fd and product uniquely identify I/II. |
| phnew22 | N | Reasonable localization conceptual problem but no experiment data shown: classify practice/theory, or create time-series of QA, PQ, plastocyanin and acceptor signals with unknown perturbations. |
| ph3new01 | R | Sound mathematical model of concave light response; graph repeats analytic form. Numeric answer 1000 correct; retain as analytic task, don't market as blind graph question. |
| ph3new02 | R | Good integration practice, graph duplicate of formula. Numeric B integral correctly 988.607. |
| ph3new04 | R | Table repeats absorption coefficients from stem. Keep capacities/incident flux definitions; read absorptions from table (and respect lower layer relative to entering photons). |
| ph3new06 | R | Starting S distribution in stem, oxygen trace redundant. Remove distribution and infer from flash output; revise Part III to infer initial and subsequent S-state distribution and test alternative hypotheses. |
| ph3new09 | R | PQ rates and starting pool in stem; graphical curve redundant but mass-balance reasoning appropriate. |
| ph3new20 | R | All Pm/P/Pm' duplicated; move observations to table; distinguish graph-normalized yields and absolute pool size with nontrivial incorrect denominators. |
| ph4new03 | R | Formula and parameters give every answer; graph optional. Good mathematical integration and indistinguishability of mechanisms, retain as analytical practice. |
| ph4new04 | R | Table & curve readings repeated in stem; remove them and use real comparisons of normalized stages, controls. |
| ph4new07 | R | All table capacities explicit in prose; model of serial limitations is good, require table reading only for values. |
| ph4new08 | R | Equations fully determine graph; legitimate steady-state calculation, not required visual evidence. |
| plnew03 | F | Graph essential for unknown protein/flux and 2.8-fold result; old TF chiefly generic. Existing independent antibody check usefully disambiguates protein vs flux. |
| plnew04 | R | Equations give graph and all key claims without reading plot; matrix mostly recalled Michaelis rule. New matrix blends graph additivity, crossover at S=290, initial slope and high-substrate contribution; quantitative understanding not just vocabulary. |
| plnew06 | F | Table needed for group assignment and C/B lifetime. Old one of five claims really depends on data; new interaction/ratio analysis distinguishes lifetime from phosphorus transport. |
| plnew12 | F | Two treatments yield similar hydrotropism; extra observations label genotype/ablation rather directly. Valid but easier than official; future replace explicit intervention labels by independent complementation/cell-position evidence. |
| plnew18 | R | Graph repeats initial and first-segment prediction; consistent two-step isotope balance, do not claim image necessity. |
| plnew21 | F | Table necessary for mapping TPU-factorial combinations, but whole TF matrix is theory/obvious absolutes. Future use interaction of matched potential capacities and classify which pathway limited under each O₂ level. |
| plnf01 | F | Graph needed for numeric fold change only; mapping of A/B/C explicitly written. Make lines unknown in prose; infer from perturbation. |
| plnf02 | F | Graph needed for decline calculation. “Part III” match largely glossary directly defined in stem; TF is correctly Part II. Future use competing protein turnover hypotheses. |
| plnf06 | F | Numeric/slope comparison needs graph. Stem preemptively states calcium ions don't travel entire length, making associated TF trivial. Replace leak with measurement-method clarification. |
| plnf12 | F | Graph necessary for numeric fold difference; “III” matching is a vocabulary list given in text, scientific theory fine as reinforcement. |

**Before patch**: 15 R + 12 F + 1 N = 28. R values include analytical tasks with a valid formula as genuine measured/model inputs; do not lower conceptual level merely because a redundant picture is present. The key distinction is whether an exam mode bills a plot as necessary evidence. In this focused sample direct answer hints are clear in phnew19, ph3new06, plnf01 and plnf06; experimentally non-identifying initial conditions in phnew21 should not be treated as data-driven discrimination. The outgoing patch addresses 15 unique cases, not all problems.

## Deliverables and behavior

- `photo-plant-quality-v98.py <base> --write`: 11 text edits, no key changes. Removes duplicate data, result leaks; same numeric/structured keys. This makes some existing visual fields indispensable. 
- `photo-plant-quality-v98.py <base> --matrices --write`: same edits plus **10 versioned Part III matrices (50 independently reasoned statements)**. 15 distinct tasks overall. Exact old options/answer/explanation in legacyTf98; independent marker tfBank98 for practice draft + open exam (tfBank95 already set on many old drafts). No new IDs, no new record counts, no changes to any other answer fields. Text changes preserve old draft's numerical context. 
- `test-photo-plant-quality-v98.mjs <base>`: tested on isolated v98 file; legacy draft with v95 flag, old exam, cleared draft lastSubmission, fresh marker, key/manual partial points, stable permutation labels and feedback. PASS.
- `audit-photo-plant-v98-numeric.py <base>`: recalc ALL 22 numeric answers in the 28-task sample, zero discrepancies. Uses equations and measured/model data, no bank answers in numerical computation. 
- No shared source edits or publishing performed by this agent.

## Verified primary references for the upgraded scientific content

- Bellafiore et al. (2005), STN7 short-term state transition and changing illumination: [Nature](https://www.nature.com/articles/nature03286), [PMID 15729347](https://pubmed.ncbi.nlm.nih.gov/15729347/); differing STN7-dependent long-term pathways [PMID 19706797](https://pubmed.ncbi.nlm.nih.gov/19706797/).
- Sylak-Glassman et al. (2014), [PsbS/zeaxanthin fluorescence-lifetime differences](https://pmc.ncbi.nlm.nih.gov/articles/PMC4267351/). Curves in BioRaid are explicitly modelled.
- Takahashi et al. (2010), [Solar action spectrum of PSII damage](https://pubmed.ncbi.nlm.nih.gov/20460581/). Their measured true spectrum includes major UV contributions and is **not** our model graph.
- [PGR5 / high cyclic flow without photosynthetic control](https://pmc.ncbi.nlm.nih.gov/articles/PMC10152662/) demonstrates distinction between photosynthetic control and cyclic flow.
- Havaux et al. (2007), [zeaxanthin protection independent of PSII antennae](https://pubmed.ncbi.nlm.nih.gov/17932304/).
- Kok et al. original flash oxygen oscillations and four-step model, [NASA bibliographic record](https://ntrs.nasa.gov/citations/19720034758).
- Shimakawa and Miyake (2019), [What Quantity of Photosystem I Is Optimum for Safe Photosynthesis?](https://pubmed.ncbi.nlm.nih.gov/30670604/). Exact yield definitions Y(I), Y(ND), Y(NA) in [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6446780/).
- Takahashi et al., [three sulphate transporters in Arabidopsis](https://pubmed.ncbi.nlm.nih.gov/10929111/); model Michaelis coefficients are not article data.
- Javot et al. (2011/2012), [nitrogen dependence of arbuscule degeneration in mtpt4](https://pubmed.ncbi.nlm.nih.gov/21848683/); confirms low N rescues lifespan, not a basis for claiming the model numeric transporter efficiencies are empirical.
- Fujii et al., [reconstituted ABA signalling](https://www.nature.com/articles/nature08599); and Shao et al. (2020), [GLR-mediated systemic wound signals](https://pubmed.ncbi.nlm.nih.gov/32665412/).

## Key checks for revised new matrices

Before publication, six statements were changed substantively to diversify truth-counts: four 2-true matrices, three 3-true matrices, three 4-true matrices. No artificial flipping; claims compare actual measured/model entries or alternative denominators/state transitions. No restrictions requiring a fixed number of true statements. Existing legacy snapshots are unchanged. The separate pre-publication correction script applies only these six new matrices.

- phnew01: 0 0 1 0 1, A/B at 5 min ≈1.47 (<1.5); remaining reversible increase 4%, not half.
- phnew09: 1 1 1 0 1, A loses 54.8%, B 62.5%; late C > A.
- phnew12: 1 0 1 1 1, ratio-of-ratios at 660 vs 450 = 0.272, peaks differ by 210 nm; cannot compare absolute rate scales.
- phnew15: 1 0 1 0 0, rescue fractions .55 at 12 s vs .667 at 40 s, not a direct CET measurement.
- phnew19: 1 0 1 0 0; baseline-subtracted B/A≈5.333, endpoint B/A=2.625, B−C at 30 min=1.5 (not 1.6, the self-baseline increment).
- ph3new06: 1 0 0 1 0; original S0,S1,S2,S3=.1,.6,.2,.1; after three flashes S0 fraction=.6 (not S3), no losses.
- ph3new20: 1 0 1 1 1; Y(I)=.5, Y(ND)=.3, Y(NA)=.2 before and after; erroneous denominator gives .52 (overstates by .32); Pm falls .4.
- ph4new04: 1 1 0 1 0; increments 380/200=1.9, B increments 10 and 10; .975/.8=1.219; independent reoxidation test.
- plnew04: 1 1 0 1 0; inferred crossover 290 μM, L share at 600 μM=.573; H/L initial derivatives 12 and .4.
- plnew06: 1 0 1 0 1; phosphate-label ratios .15/.182; lifespan differences 5/0.

These are scientific/data reasoning questions inspired by real final-stage formats, not guaranteed final-competition difficulty across entire bank.
