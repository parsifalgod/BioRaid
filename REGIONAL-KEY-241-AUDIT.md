# Wave 241 — five skulls by key, historical region practicum

Install: `python apply.py /path/to/checkout && python gate_fix.py /path/to/checkout`. The patch touches only current zoology UI, shared rubric and Worker backend. It adds five generated `regionalSheet` records with their own stable IDs, **zero** new catalogue entries, **zero** new photos. Reuses twenty-two files from five genuine, documented museum preparations. No species-grade claim. Existing 2025/26 station and 45-min cabinet remain unchanged.

## Source and scope

Actual official Moscow grade-10 2020/21 regional task pages 6–12:
https://vos.olimpiada.ru/upload/files/Arhive_tasks/2020-21/reg/biol/tasks-biol-10-prak-reg-20-21.pdf (SHA256 `6de7fd8b9b3eb5e5a05d0dc6ce07345fb689e840ab8e9c3ac6fe8d23989256cc`).

Official criteria page 2:
https://vos.olimpiada.ru/upload/files/Arhive_tasks/2020-21/reg/biol/ans-biol-10-prak-reg-20-21.pdf (SHA256 `40b9b4d2681e18debf474596514ca015e78264344c118e7f95d5d635d0e52aed`). Both files downloaded and verified against archive manifest. Actual answer tables and criteria award four one-point fields per object: key letter, class, order, feeding type. The introductory task asked further taxonomy but no scored family/genus field is in the actual answer tables or criteria; we preserve the marked 4 × 5 rubric. The original set also included a reptile. This author set has five mammalian museum skulls from distinct orders, so class is knowingly easier and no reptile diagnosis is claimed. Original keys and letter assignments are **not** copied: a new A–Д short recognition key is specific to these five preparations. 25 min is practice duration, not verified historical official duration.

## Original authored scientific keys and reused visual rights

| Sheet | Reference | Original terminal | Order | Predominant diet | Diagnostic evidence |
|---|---|---|---|---|---|
| 01 | Museum Wiesbaden MWNH 148, `skull-43-v221`, Rangifer genus reference | А | Artiodactyla / Cetartiodactyla | Herbivorous | No upper incisor row, long diastema, selenodont cheek teeth |
| 02 | Smithsonian USNM 255006, `skull-kuz-115`, Lepus genus reference | Б | Lagomorpha | Herbivorous | Characteristic facial maxillary fenestration, peg incisors confirmed in palate view |
| 03 | Museum Wiesbaden MWNH 1717, `skull-33-v210`, Castor genus reference | В | Rodentia | Herbivorous | Single upper incisor pair, broad diastema, robust uninterrupted facial maxilla and 4 cheek teeth |
| 04 | Smithsonian USNM 498999, `skull-kuz-105`, Rhinolophus genus reference | Г | Chiroptera | Carnivorous (insectivory belongs to animal diet for 3-way rubric) | Ruler confirms small skull, deep anterior palatal notch; canines much larger than incisors |
| 05 | Museum Wiesbaden MWNH 717, `skull-kuz-25-v217`, Acinonyx | Д | Carnivora | Carnivorous | Continuous anterior palate, robust zygomatic arches and canines, sectorial cheek teeth; no absolute size inference in unscaled images |

All relevant original sources, exact rights and attribution already live in the source records; the generator copies, not changes, the metadata on every used file. Smithsonian GBIF 1320439847 and 1322077675 CC0; Museum Wiesbaden MWNH files CC BY/CC BY-SA 3.0 as their per-image source records specify. Numeric museum IDs remain visible where harmless, existing reveal masks preserved. All 22 corresponding photos exist; browser inspection loads every one. Catalogued names open only after scoring. Author letters are intentionally own mapping, no claim relation to historical letters.

## Testing

`node test.mjs <checkout>`: 80 independent grade masks, aliases, wrong rank checks, worksheet copies and asset rights, all five actual IDs, malformed queue rejection, ordinary catalogue exclusion, local serialization, Worker recompute even forged scores/manual claims.

`python test_browser.py <checkout> /tmp/chromium`: mobile 390×844, desktop 1366×768; actual multi-view images, key and four inputs, all 20 points, resume after reload, answer fields persist, journal/collection and historical direct key locks, deadline 0/20 after timeout, unchanged 45-min three-object cabinet. Includes genuine regression found during actual UI navigation: do not replace station-navigation elements on a blur/change when their visual state is unchanged, so next station clicks cannot silently be eaten. No horizontal overflow observed. Worker full build gate checks five actual HTTP submissions twice each, 20/20 server score despite forged 400, unchanged ordinary mastery/active counts, user isolation.
