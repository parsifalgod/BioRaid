# Comparative bird practicum — wave 213

Five new blind, authored comparisons of actual Naturalis museum skins, 15 questions. All 20 image files and licenses already in the game and unchanged (CC0/CC0 1.0); no field photographs, display replicas, newly modified masks, or source image uploads. Exact vouchers and existing credits appear after submission; preserve preanswer visual neutrality. No old station keys, accepted ranks, historical coverage counts, image assets or regional lists modified.

| Pair | Museum evidence and educational target | Key limits |
|---|---|---|
| bird-contrast-v213-01 | Phylloscopus proregulus RMNH.AVES.137943 and P. inornatus RMNH.AVES.137945; visual yellow rump, wing covert marks | Different view orientations; absence of a comparable dorsal view of B is not proof of absent rump mark. Modern species complexes and standardized bill/tarsus measures matter. Kuznetsov p.216. |
| bird-contrast-v213-02 | Emberiza caesia RMNH.AVES.148965 and E. buchanani RMNH.AVES.148897; chest band, throat, dorsal streaking | Rump not fully revealed, bill and head pigmentation unreliable in old skins. Exact colour and dimensions need standardized evidence. Kuznetsov p.235. |
| bird-contrast-v213-03 | Turdus ruficollis RMNH.AVES.25790 and T. naumanni RMNH.AVES.146447 (same second voucher for both B views); contrasting distribution of rufous ventral markings | Need extended wing to assess width of secondary/covert fringes as used in historical key; modern species boundaries do not equal all old broad concepts. Kuznetsov p.207. |
| bird-contrast-v213-04 | Locustella naevia RMNH.AVES.259404.a and L. fluviatilis RMNH.AVES.138988; dorsal streaks vs ventral/throat streaks | Examine under-tail coverts and measurements before further species diagnosis, avoid treating preparation rod as feather. Kuznetsov p.221. |
| bird-contrast-v213-05 | Oenanthe picata RMNH.AVES.145653 and O. finschii RMNH.AVES.145616; shared dark throat, contrasting crown and mantle | Need spread wing with sixth primary (historical numbering) exposed and spread tail; no precise diagnosis from a closed wing, no strict promotion. Kuznetsov pp.198–199, fig.114. |

Historical key source: https://djvu.online/file/Rpusx662FHi9B. Reviewed original exact images at full resolution and species accounts/previously checked museum/catalogue metadata. All distinctions refer to the displayed specimens, not a universal rule across sex, season, age or current taxonomic complexes. Per-file SHA-256, license and credit and per-pair sources in ZOO-CONTRAST-SOURCES-V213.json. Questions test two independent morphological observations or an explicitly stated visible similarity and next diagnostic action.

## Integration
Requires wave212 installed; old 53 pairs/153 questions verified by canonical hashes (the only excluded field is the pre-existing historicalPhotoReference routing flag). Append 5 pairs/15 questions; 58/168 after, breakdown 31 birds, 23 skulls, 4 amphibians. Existing UI/backend logic and routes are untouched. Existing precise tests' expected bank sizes updated, old wave212 test still verifies exactly its own 48 original + 5 appended pairs; no changes to its grading. Added separate exhaustive checks of all 320 answer combinations, licensed photo bytes, no taxon reveal and independent attempt history.

No duplicate pair, no new strict species, no retired/archived specimen changes, no regional ID change, no retrocredit.
