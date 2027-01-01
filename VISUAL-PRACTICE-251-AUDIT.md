# Practical navigation layout (wave251)

One scoped CSS-only refinement. The actual built main-menu shortcuts were squeezed into two tiny 133px columns at 320px, breaking «Зоопрактикум» mid-word; the desktop practical hub stretched its three cards to the height of the one with a wood supplement, pushing otherwise short room actions 244/259px away from their explanations.

Apply `python wave251-visual-ux/apply.py <checkout>`. No HTML, JS, grade, state, task, route, provenance or biological-image edits. Mobile practical shortcuts are compact horizontal rows with unchanged archive card and real thumbnails; desktop cabinet cards align naturally and actions sit directly under their score boundary text.

Actual built GAME and BRIDGE, local mocked private profile, disposable Chromium at 320/390/1366:
- 320x700 plant/zoo card width 133→275px, text 88→169px, all three titles now single line; all target ≥44px. Main practical group height 366→344px.
- 390x844 group 354→344px; 1366 desktop main layout unchanged.
- Desktop zoo/human button gaps 244/259→15px, actions ≥200px higher. Small/mobile after-score gaps remain 7px.
- Worst-case contrast against lighter gradient stop: title 10.96:1; muted descriptor 7.57:1; practical score text 13.17:1 against its panel. No gratuitous recolor.
- Actual Tab sequence preserves archive→plant→zoo with visible ≥2px focus ring; Enter routes to archive (14 official entries, keys closed), plant microscope, both timed plant years, physiology, and full zoo cabinet. No timer auto-start or attempted-task write. No horizontal overflow/JS error.
- Before/after screenshots and raw measured geometry JSON. Main header icon targets measured 30×39/36×39 at narrow widths (separate existing limitation, no changes to header in this scoped patch).
