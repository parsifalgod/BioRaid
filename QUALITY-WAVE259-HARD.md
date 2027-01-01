# Wave 259 — strict A field calibration (grade 10)

Independent review of the **12 oldest active separately rated A projections** in the source snapshot, ordered by active task order (the first eight III and next four V). A means independently scrutinized demanding reasoning on that projected field, not a guarantee of official difficulty. Primary comparison: the official grade-10 final [2023/24](https://vos.olimpiada.ru/upload/files/Arhive_tasks/2023-24/final/biol/tasks-biol-10-teor-final-23-24.pdf) pp.18–28,39–40; [2024/25](https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/final/biol/tasks-biol-10-teor-final-24-25.pdf) pp.20–31,44; [2025/26](https://vos.olimpiada.ru/upload/files/Arhive_tasks/2025-26/final/biol/tasks-biol-10-teor-final-25-26.pdf) pp.25–36,46–47. Actual parts III/V contain both concise evidence judgments and more elaborate calculations; task length or the presence of a real figure in itself is not a criterion. We looked for independent evidence, appropriate controls, competing interpretations, multi-step transformation and numerical correctness. This is a targeted old-field audit, not a new whole-bank assessment or a change to any official archive.

## Sample and decision

| Exact projected key | Source and checked demand | Independently verified answer | Decision |
|---|---|---|---|
| `qualityphotoA39-01:3:1` | [Pesaresi](https://doi.org/10.1105/tpc.108.064964), Tables 2/4, Figs 2–5/9–10; contrasts equal mean Pm=.11 with altered PSI yields, R vs native antenna complex, donor/acceptor balance, and psal retaining LTR. pete2→stn7+pete2 YNA +15pp, YND −9pp. Direct numerical reading is only one part of several separate competing explanations. | 10101 | retain A |
| `qualityphotoA39-02:3:1` | [Li](https://doi.org/10.1105/tpc.109.066571), Table 1, Figs 5/7/8/9/10. WT 1.7, npq1 .8, double 1.4; recovered .6/.9=66.67%, double/WT=82.35%. LCYB bacterial endpoint α:β 2:3→4:1 = sixfold ratio, not leaf flux. CP29/26 ~half WT, isolated complexes and radical-cation signals ≠ quantified whole-leaf heat dissipation. Both first and fourth claims reuse same arithmetic; fourth supplies the exact fraction, second and fifth largely repeat the provided measurement caveats, third rejects explicit overclaim from table. Correct but highly scaffolded. | 10011 | **future field B**, retain ordinary practice and verified A/B |
| `realphoto163-pgr7:3:0` | [Jung](https://doi.org/10.1371/journal.pone.0011688), Figs 3/5. Compare PSII, QA reduction, P700 oxidation diverging pgr5/pgr7, native Cyt f protein detection. Cannot identify exact direct molecular target from relative light response and abundance. | 10101 | retain A |
| `realneuro165-gaba:3:0` | [Kramer](https://doi.org/10.7554/eLife.55729), Figs 2/4. Intracellular Cl− changes E_GABA; depolarization and spike suppression coexist, direct current vs GABA slope comparison p=.56 is not equivalence, differential dV/dt/peak slopes .44,.18,.19 require mechanistic separation of inactivation/shunt. No exact count of channels. | 10110 | retain A |
| `realcarbon165-ppp1:3:0` | [Lemons](https://doi.org/10.1371/journal.pbio.1000514), Figs4/5. Early ribose enrichment .9–.95 vs later nucleotide labeling; CI14 S7P ~.70 vs proliferating .19, positional glucose label and lactate isotopologues, PGD blot and redox ratio do not alone quantify absolute flux. | 10101 | retain A |
| `realcarbon165-cool1:3:0` | [Mori](https://doi.org/10.1371/journal.pbio.3000988), Fig4. Compare same measurement temperature with different adaptation temperatures, FCCP peaks, M+3 lactate lower, M+2 citrate compatible with multiple carbon-entry histories. Isotopologue fraction ≠ proportional absolute flux. | 11010 | retain A |
| `realmicro167-chemo:3:0` | [Kargeti](https://doi.org/10.1371/journal.pgen.1011784), Figs5/6. Gradient vs control drift, run durations in both directions, sample trajectory vs population inference, removal vs persistent-stimulus adaptation and distinct timescales. | 10001 | retain A |
| `realgen167-yeast-ndj:3:0` | [Rogers](https://doi.org/10.1371/journal.pbio.2005066), Figs1/2/4, S1 Data. Fluorescence spatial co-localization vs number, XII/rDNA caveat, limited chromosomes under Sgs1 intervention, significance and survivorship bias. | 10110 | retain A |
| `realgen183-pch2-interference:5:1` | [Lambing](https://doi.org/10.1371/journal.pgen.1005372), S14C. Partition all 12 classes by two intervals, compute conditional Perkins distances: WT PD (1556,945,21), nonPD (768,164,9); mutant PD (1478,371,13), nonPD (843,208,7), each tuple n/T/NPD. D=50(T+6NPD)/n, ratio of conditional ratios. Not direct count of all crossovers. | 2.3671464725 | retain A |
| `realphoto184-psab-donor:5:3` | [Xu](https://doi.org/10.1371/journal.pone.0024625), Tables1/2, Fig2. Equal chlorophyll loading, Chl/cell proxy 1.50/3.54, relative P700 2.5/7.1, conditional upper bound for proportion of membrane PsaF on counted P700; required enrichment 2·(2.5/7.1)/(1.50/3.54). Not actual quantified densitometry. | 1.66197183099 | retain A |
| `celdeep09-real185:5:3` | [Guček](https://doi.org/10.7554/eLife.41711), Fig5 supplement 1 and distinct dual-label assays. Explicit author model G/R=2.5, g≤2.4 ⇒ Δz≤ln(2.4/2.5)/(1/100−1/130)=−17.690; max residual q=.60 exp(Δz/130), minimum loss. Nontrivial inverse bound with physically distinct depths; not universal estimate. | 47.63328146% | retain A |
| `bot5-24-real185:5:2` | [Haas](https://doi.org/10.1371/journal.pbio.2005536), Fig11C/S1 Data. Pick solid curves conditional on unique maximum; s=.4444, Fgray=.987, Forange=.0034; event on right; with priors 3:1 use (.9966)/(.9966+.039). Author mixture calculation, not probability that a biological hypothesis is true. | 96.23% | retain A |

## Source/asset audit

The first two cases explicitly use author-plotted tables of published data, not simulated experimental measurements or fake microscopy. Primary articles inspected online for both; publisher XML (6 III cases) and primary papers/figure materials (4 V cases) inspected from existing reference originals. Current retained plate bytes independently matched all ten existing `REAL-VISUAL-SOURCES-29DEC.json` manifest `sha256` or `outputSHA256`; no source figure, asset, permissions metadata, stem, field, key or explanation changed.

| Asset | SHA256 |
|---|---|
| h3691 | 9a427152317d22d5c69af51371f7322cfb9f7477011cb6239e71dd60baaf3139 |
| h3720 | afab327da0ec8efee6e29d017b6bb8fcc88f14d4d185d12e51736f09679f94ad |
| h3710 | 1e8478d943f4658459d8de8afc532aa8d12c6f55523b6e14b91fc9a0b1045253 |
| h3711 | d525053cb9fd16076b40e42014b0bec9be18ae4007ee5b23d1f5e24c8eaa3db7 |
| h3750 | 32701bcca4d333a4555af80b53d13ce3c0e186fdee1d0cc1051b99ecee2bae14 |
| h3751 | 4e0cc175de1fc96f7c5314b5db0e9406e7df3e8d431fa781cde9ca857ee35092 |
| h3992 | 48b43ec7c02b71e9762965c2dd894eae45efc4efff131858709095a544e67a53 |
| h4001 | 765a850da8732344c633bbc896dd430a9607fdc5babf3bcc9dbd6ab4ff85f863 |
| h4011 | d1dd7258ab14de4f22a3b8a73f2a882ee891cd44660252a3a981a9c92edc1818 |
| h4012 | 19bb2cec80bb4e2da1730238a8b255f1c07d052ce0e5a2cc1573f33104 |

Second independent reviewer confirmed all 12 keys and the exact single A→B demotion; primary Li PDF directly confirmed the numbers and interpretation. No numerical or scientific key corrections needed. A count decreases by one; practice, official sheets, task count, archived answers and historical quality snapshot are preserved. Future hard round uses only explicitly projected A. Test the original saved field, all 32 answer masks, blank, 100 hard selections, all eligible A IV, A/B eligibility and exact old/new seeded regional mode assignments. No extrapolation to unsampled A fields.
