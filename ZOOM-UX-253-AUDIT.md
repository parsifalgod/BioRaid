# Multi-panel zoom height budget (wave253)

## Reproduced defect
Actual h3690 (11 panels) and h4242 (13) in Chromium. At 320×700, clicking final panel made inner image viewport extend to y829 while dialog ends y679 (150px clipped). At390×844, y873 vs819 (55px). Desktop dialog still clipped caption by 4–21px. Inner panning could reach its nominal end while some of viewport remained offscreen, requiring a second outer scroll.

## Patch
`python wave253-zoom-ux/apply.py <checkout>`. CSS only, scoped to opened zoom dialogs with actual panel jump buttons. Flex height budget gives image scroller remaining real dialog height; normal images fit/pan without outer scroll. Caption and all panel buttons remain rendered, all panel jump controls ≥44px. Compact wrapping controls and stable mobile main toolbar rows ensure the existing `fitZoom31` sees the actual available height even when optional width button appears. No image, grade, key, provenance, JS or storage changes. Navigation press does not shift the target. Existing non-panel dialog unchanged.

## Measurements
Actual 320/390/1366:
- h3690/h4242 initial Fit fully contains scaled image, outer scrollHeight==clientHeight, caption and all panel controls visible; after final panel jump physical clipping 0 at all six paths.
- Image scrollbar viewport: 320 244/194px, 390 493/392px, desktop493/476px. User can pan to real final image pixel horizontally and vertically inside one visible viewport; no outer scroll in these panels.
- Real keyboard Tab reaches each of 11/13 panel labels; Enter/edge pointer jumps, wheel+keyboard pan, native 1:1, Fit reset, Escape focus restoration and same-view reopen tested against genuine photos. No aid/solution flag or grade triggered by zoom.
- Independent point h4284 actual ROI precise click (±.35%) and Esc/working draft persisted across 8 viewport sizes: normal image viewport never clipped. At shortest/narrow long point labels/sliders, existing outer scroll fallback remains by design (76–393px) with controls reachable; at390×844 and desktop point modal all fits. At 320×568 ordinary panel modal can have 36px outer fallback, still usable 123px image viewport; do not claim every control fits every tiny landscape/portrait viewport simultaneously.
- Before/after geometry JSON and screenshots in package, no external traffic or actual profile writes.
