# Comparative zoology practice — wave 212

Five new independent authored comparisons; 15 questions, all based on exact, already licensed museum photographs. No new specimen count, no changes to historical coverage, species rank, formula, regional station IDs or previous contrast keys/photos. Four comparisons use only genuine wet amphibian specimens, one compares two genuine skulls. The additional insectivore pair was rejected because its source license is NC-SA; no new use of those photographs.

| New ID | Actual museum image evidence | Skill |
|---|---|---|
| amph-contrast-v212-01 | Bombina orientalis NHMUK 1947.2.25.59 and Rana temporaria NHMUK 1920.1.20.190, three views each | Surface relief, dorsal vs ventral pattern, taxonomic limits under fixation. Existing catalogue-card mask on B dorsal remains active before answer. |
| amph-contrast-v212-02 | Pelobates fuscus RMNH.RENA.48224 and Epidalea calamita RMNH.RENA.48228 plus distinct MZB 86-1758 | Both dorsal midlines may be pale; evaluate relief and ask for sole/inner metatarsal tubercle and parotoid area. B's two photos explicitly are distinct individuals. |
| amph-contrast-v212-03 | Ichthyosaura reiseri NHMUK 1946.9.6.86 and Ommatotriton vittatus BMNH 1946.9.6.8 | Genuine old wet syntypes; preserved orange belly vs contrasting bands, dorsal markings, avoid using shrunk/bent tails and seasonal crest as exact metric. Not conflating modern splits with historical species. |
| amph-contrast-v212-04 | Onychodactylus fischeri syntype NHMUK 1946.9.6.71 and Salamandra salamandra gallaica neotype NHMUK 1885.1.29.10 | Tail/torso/head morphology of fixed curved individuals, avoid false morphometry; finger tips, palatal teeth and geography are additional evidence, not claim of visible lungs. |
| skull-contrast-v212-01 | Moschus moschiferus Toulouse and Sus scrofa MWNH 404d (wave211 version) | Distinguish tusk function vs diet using incisors and occlusal surfaces; count normative difference: 6 upper incisors + 4 premolars = 10 teeth. A is herbivorous, B omnivorous. |

All 25 referenced files are unchanged: CC BY 4.0 (17), CC BY-SA 3.0 (4), CC BY-SA 4.0 (2), CC0 (2). Per-image hashes, source, voucher attribution as in original station, and license are retained in ZOO-CONTRAST-SOURCES-V212.json; credits and scientific source links appear after submission, not before. No new assets, no synthetic illustrations. Every new pair refers to active station IDs; old exact-image historical reference exceptions from waves 210 and 211 remain unchanged.

## Implementation and tests
- Expand existing comparison bank validator to amphibian; generate comparison group list from groupInfo. Build validator accepts amphibian. Backend already defines amphibian in ZOO_GROUPS and grades task IDs via the same isolated comparison pathway. No new grading, persistence, dependencies, or storage routes.
- 48 previous pairs, 138 previous questions unchanged exactly (hashes exclude only the separate pre-existing historicalPhotoReference routing flag). New total 53 pairs and 153 questions, 26 bird / 23 skull / 4 amphibian.
- Run the existing contrast-ui and contrast-bank tests, backend exact grader/scoped-journal test, plus new test-amph-contrast-v212.cjs for all 320 new answer combinations, genuinely licensed files and masks, all group buttons and actual independent local attempt history and reveal.
- No changes to regional lists or archive specimen keys; no retrocredit to specimen mastery.
