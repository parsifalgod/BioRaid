# Honest author-round labels + blind visual audit

## Observed defect
Before change, actual six-task A-only / 40-minute short round displayed **«Полный олимпиадный вариант»** and **«ВАРИАНТ 2024/25 · В ПРОЦЕССЕ»** on 320/390/1366 despite being an author short round; A/B already showed the short label but not explicit authorship. This confused it with original olympiad material.

## Change
`python wave250-blind-ux/apply.py <checkout>`. Exactly three text/render substitutions within existing examPage28. No new state, task, scorer, timer or history changes. Because existing persisted selection73 has no separate mode flag, use already-established 6/12 short cardinalities (same as historical result totals), otherwise format100 for the original 80/83 authored structures. Titles/badges explicitly say author exercise, not official variant. Original archive route/text unchanged.

## Blind review audit
Disposable localhost/mock contexts with actual source, real photos/zoom controls, actual exam and zoology UI: short round selected tasks, author+CC credits retained, alternate sample images/statements/labels and evidence captions retained; diagnostic heading, alt and zoom captions masked until submit; original/photo source links and answer keys absent pre-submit; post-submit title, original and key restored. Exact 692 A/B projection metadata scan: no matching right option (longer than 5 characters) occurs in photo panel button label, and no exact diagnostic choice string overlaps panel/author metadata. This is a targeted scan, not a claim that every visual clue across bank is blind.
 
Regional plant station h4284 contains neutral A/B/V panels; source attribution and figure identifiers remain honest, no mapping from panel to named species in pre-check caption; plant short exam masks title/alt and excludes labelled composite/guided atlas cases. Regional full zoo: actual unknown skull/bird/wet specimen, neutral alt/view captions, masked hoopoe thumbnail, no feedback/source before total submit, exact timer/queue/draft across resume. 2020/21 adapted five-skull mode explicitly scopes all objects to mammals, unlike original including a reptile; class is known by scope, not blind inference. Do not silently hide that limitation or alter existing score.

## Tests
Actual browser source/metadata audit-before.py and test-browser.py. Controlled mixed subset 0.5/3 training points only after complete submission; no game mastery; full 80/83 labels and exact part composition/resume, same session/start time. Existing test-exam-2026 (100 variants), test-exam-clock, test-exam-level138 (300 draws), test-exam-ux116, test-olymp-priority, test-olymp-variant, test-plant-photo-round and test-plant-ux117 pass.
