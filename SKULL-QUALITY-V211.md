# Skull quality wave 211 — independent evidence and scoring review

Four historical concepts are improved, not added a second time. No synthetic anatomy and no visual modification of bones; only crop and inspected-source WebP encodings. Real upper and lower tooth rows are available in **all four** new versions. Nine assets from Naturalis (CC0), four from Museum Wiesbaden (CC BY-SA 3.0). Six diet options. Exact historical stations and their grading keys are retained archived with legacyRoundSafe.

| Old → new | historical source | New photographic evidence | Permanent formula | Assessment |
|---|---|---|---|---|
| skull-40 → skull-40-v211 | Sus scrofa p.170 | MWNH 404d, four actual photographs: front, lateral, upper occlusal view, separate lower tooth row. M3 elongated and multicuspid; lower P1 isolated near canine. | 3.1.4.3 / 3.1.4.3 = 44 | Genus only; no exact lower canine section to distinguish Sus species, no certainty about wild/domestic status. |
| skull-05 → skull-05-v211 | Meles meles p.146 | Naturalis ZMA.MAM.23316.a, lateral skull/mandible and both exposed tooth rows. Enlarged M1 relative to P4, lower M2, some wear and small P1 not reliably distinguishable. | 3.1.4.1 / 3.1.4.2 = 38; historic alternatives 34/36 remain valid | Genus; modern Meles species cannot be assigned merely from historical genus key. |
| skull-kuz-02-v2 → skull-kuz-02-v211 | Lutra lutra p.146 | Naturalis RMNH.5069913.a, lateral profile, upper occlusal, dorsal view, lower occlusal detail from same dorsal original. Tiny upper P1 and both lower molars visible. | 3.1.4.1 / 3.1.3.2 = 36 | Family→genus in historical USSR key, supported by flat low skull plus 4/3 premolars and three lower incisors vs Enhydra. Other world river otters and modern Lutra species can overlap; no strict species. Retains former studyOnly/reference context. |
| skull-kuz-04-v2 → skull-kuz-04-v211 | Martes martes p.149 | Naturalis RMNH.MAM.7643.a, lateral and split crop of upper and lower dental rows, documented scale. Five upper, six lower cheek teeth per side distinguish from Mustela in historical key, broad Meles molar absent. | 3.1.4.1 / 3.1.4.2 = 38 | Genus only. Third vs fourth premolar numbering inconsistent in OCR of old key figure/caption, and cranial differences require comparative measurements; do not promote species. |

## Source and rights inspection
- The Commons API assigns MWNH files CC BY-SA 3.0, photographer Klaus Rassinger and Gerhard Cammerer / Museum Wiesbaden; all four originals were downloaded and SHA-1 verified against Wikimedia. Crops remain CC BY-SA 3.0.
- Naturalis three accession records GBIF 2432527018, 2432516505, 2432560474 declare CC0 for each image, individual photographer not listed. Cropping excludes taxon-labelled museum cards; accession and original catalogue URLs recorded, individual credits retained. The upper and lower crop of the marten's basal photo target the actual skull and its jaw; no fake reconstructed anatomy.
- Exact sources, original media URLs, voucher, raw SHA-256, crop in original dimensions, final SHA-256 and license in asset manifest. All biological explanations distinguish observed anatomy, normative formula and diagnostic limits.
- Kuznetsov 1975, pp.144–149,170 (http://djvu.online/file/aZdkwwToJekqf); additional comparative otter reference Wright et al. 2008 (https://iucnosgbull.org/Volume25/Wright_et_al_2008.html); existing primary references for dental variation in Meles, Sus comparison, and Martes diet retained. 
- Excluded damaged Talpa RMNH.5070061 (one full jaw missing), hare RMNH.MAM.46057 (damaged top, historical label inconsistencies and no lower jaw), MWNH hare only closed jaws, reindeer only partial views, and MNHN/other image hosts inaccessible with 403/429. No new strict taxon and no additions to historical count.

## Integration/history
- Regional core IDs redirected: skull-40, skull-kuz-02-v2, skull-kuz-04-v2.
- Original exact-photo contrasts **skull-contrast-wave27-09** (badger/fox) and **skull-contrast-wave31-03** (otter/sea otter) are unchanged; parent integration must explicitly flag them historicalPhotoReference:true for archived legacyRoundSafe image references. They cannot silently be remapped.
- No active duplicate of any historical concept; previous assessment/attempt snapshot preserved.
