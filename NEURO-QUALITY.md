# Independent ФЧЖ / neurophysiology wave 3 audit

Scope: selected 25 existing human theory questions beyond the previous v100 audit, plus camp control and instructional quality. No shared source edits or changes to older keys. Fresh authored data-driven tasks in neuro-quality-wave3.json (6) and optional bonus (one). No published measurement was copied. Primary papers are mechanisms/experimental inspiration, not provenance for synthetic values.

## Existing theory questions (25)
| ID | Outcome / recommendation |
|---|---|
| human12 | Distinct signaling pathways from analogous manipulations and timing; condition limits alternatives. Correct caution that one inhibitor or mimic cannot prove a whole mechanism. |
| phys24 | Bridge ATP+SERCA ATP = 4.8×10⁹ molecules; 1.2×10⁹ SERCA alone. 50 kJ/mol gives 0.39854 nJ; 0.12/0.39854=30.11%. Correct. |
| hunew20 | 1:1 AE1: 6 μmol inward Cl⁻, 1 μmol newly made intracellular bicarbonate remains. Correct; does not suggest AE1 consumes ATP. |
| hunew21 | Equal secretion, t½ 1 and 4 h: pool ratio 4; 3 h of X decay leaves 12.5%. Correct. |
| hunew23 | Glucose–KATP–depolarization–Ca²⁺–exocytosis model: correct with explicitly excluded amplifying pathway. |
| hunew24 | Control temporal curves do not prove chemical class from response latency; correct explicit qualification. |
| humore02 | Paired-pulse 4/2=2, 2.5/5=.5, 3/3=1. Explanations correctly mark presynaptic mechanisms as hypotheses. Visual duplicates prompt. |
| humore04 | Typical nAChR/AMPA/NMDA and GABA_A/GABA_B/M2 relationships; correct but recall, not final-stage problem. No 5-HT₃ comparison. |
| humore05 | NMDA current 80/5=16, ligand must be present in model. Driving force vs Mg²⁺ pore block correctly distinguished, graph redundant with prompt. |
| humore07 | Two-point discrimination 3 vs 25 mm does not directly prove density/size. Correct. Basic interpretation. |
| humore08 | Mechanoreceptor preference matched correctly, including caveat about overlapping stimuli. Ruffini/SAII equivalence is a standard simplified model, not universal direct anatomical proof. |
| humore09 | Correct relative endolymph/cupula response at onset, sustained rotation and stopping. Not proof of static angular-position sensor. |
| humore10 | Cochlear base→high and apex→low, inner vs outer hair cells correct. Visual data duplicated; calculations not required. |
| humore24 | At 2.8 μm total 80, active share 75%; at 3.5 μm wholly passive total 80. Correct. Model not universal muscle curve. |
| humore25 | 100ms > twitch duration; 30/10ms overlapping. A 2ms AP alone does not determine absolute refractory interval; keep conclusions limited to stated model rather than asserting tetanus threshold. |
| huinteg11 | Bilateral consensual pupillary response in model with complete isolated lesions; correct scope and no clinical claim. |
| huinteg13 | 0.17/340=0.5ms; .102/340=.3ms; .204/340=.6ms. Correct. Identical ITD not unique 3D location. |
| hu6new12 | Direct cytosolic Ca²⁺ elevation rescues B but not downstream C; model limits inference, no unique RyR1 diagnosis. |
| hu6new13 | Retains direct muscle response but synapse X/Y defect possible. Presynaptic/postsynaptic cause not distinguished, direct AP does not prove normal contraction. |
| hu6new14 | cos(30)=cos(−30), cos(30−120)=0, θ=150°→negative at axis 0. Correct model projections; no inference on rate. |
| hu6new15 | Equal 100 Hz firing with 250Hz acoustic stimulus does not imply same phase coding. Phase histogram cannot recover precise ISIs. |
| ghk81 | Relative permeability from V and concentration table, replacement N and C; key distinguishes individual ion flux, P, conductance correctly. |
| ghk82 | A high internal Cl=30, B low Cl=6, ECl≈−37 and −80mV; at V=−72 Cl leaves A, enters B. Graph calculations redundant with specified formula; no false key. |
| ghk83 | Reversal A −30, B +15, C 0; ratio B/A=10^(45/61.5)=5.39147 and Na halve shift −18.513mV. Correct. |
| ghk84 | Model L≈−74.859mV, G≈−52.878mV; difference +21.981mV. Distinguishes ratios P and g. Correct but graphic derived from given formula. |

No confirmed numerical/key errors in the sampled questions; high-level shortcomings are mostly redundant visuals, recall, and causal overreach already limited by wording. Crucially this is not a guarantee of other questions.

## Camp review
human-membrane: I–V control points −80/−90 pA and −20/+90 pA yield 3nS, Erev −50mV. Explanation correct; explicit current-sign convention. A useful next lesson is state-dependent current (negative slope and instability), not just Ohm's law. human-synapse: passive weighted control −52.5mV; check independent. Properly distinguishes shunting from hyperpolarization; add circuit-level inhibitory effect on target of an excited interneuron. human-ghk: two-ion 20mM Cl_i, PCl=.5→2 yields +12.19961mV; numeric key correct; graphical lab separately states sodium permeability .05, while control uses two ions. Terminology substantially translated; note that gating of ClC is absent from camp as dedicated lesson and should be made a short visual example (permeation vs gating and protopore / common gate), not just ECl. human-muscle: current lesson Hill slope model and SERCA/ATP explanation clear; add ICC propagation/synchronization and rarefied slow waves as independent oscillatory layer. No source changes made here. Dedicated camp modules for persistent/resurgent Na, 5-HT3 and rebound still worth integrating; new cases address them in the practicum, not a claim that the modules now exist.

## New tasks and independent verification
- neuroW3-01: INaP late current, local negative slope, stability and equilibrium at −53.33 / −60mV. Vervaeke 2006 dynamic clamp (PMID 16423699) and bursting paper doi:10.1152/jn.00636.2004. Explicit synthetic I/V.
- neuroW3-02: ClC two protopores plus common gate; p=.5 each, q=.8/.4/.6, mean g=6.4/3.2/4.8pS, C I=−.24pA. Miller 1982 (PMID 6130538) and native/single channel ClC-1 (PMC2222904).
- neuroW3-03: 5-HT3 first/second currents, 3 vs 1.5nS, Erev=0, 0.5/0.9/0.5 repeat ratios. PMID 8788516 desensitization, PMC2230823 permeation.
- neuroW3-04: 5-HT3 cation excitation of inhibitory interneuron, threefold rise in spontaneous IPSCs at constant miniature rate. Ropert/Guy (PMC1180189) and direct serotonin-gated interneuron current (PMID 9356400). Includes distinct matching of interventions without repeating numeric key.
- neuroW3-05: connected ICC period 4s→15/min, isolated distal 6s→10/min, propagation delay 1s over 3cm, 30 vs 75 spikes/min. PMC8592010 (proximal pacemaking dominance) and PMC2290375 (voltage-dependent currents and propagation).
- neuroW3-07: depth-duration recovery and threshold plateaux; 88/24=3.67, pulse counts from half-open plateaux 0,0,2,3,6; TTX does not remove Ca plateau by construction. Coulter/Huguenard/Prince 1989 (PMID 2607443) and Huguenard/Prince 1992 prolonged Ca-dependent burst firing (J Neurosci 12:3804). Without claiming universal behavior or measured values.
- Optional bonus neuroW3-06: resurgent vs persistent currents, charge −1 vs −0.3pC, availability kinetics. Raman & Bean (PMID 9169512) and comparative cerebellum (PMID 15212420).

Actual game tests on six main tasks: all 192 binary submissions; canonical key and shuffled explanations; appropriate partial credit for part II and III; matching all-correct and one-error pass. Independent Python parsed SVG cells and recomputed every explicit numeric claim, including optional bonus, plus 3 camp controls; PASS. Main true-count vector [4,2,2,3,3,3]. All main cases have two specific primary-source references, essential accessible data tables rather than prose duplication. Separate bonus can be integrated if desired, but main pack contains exactly six. 
