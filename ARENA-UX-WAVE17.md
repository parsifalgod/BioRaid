# Wave17 — arena, scientist shop and chemistry drawing polish

Frozen v130 commit 010c070; audited actual source/base.html. Existing 14 arena enemies already have unique palette and insignia on seven base silhouettes, so no extra dependency, fabricated specimen art, or new combat models. The source patch is isolated; live checkout/profile untouched.

## Changes
1. Boss arena: reuse actual sprite palette in boss card background, battle header, and trophy hue (previous card/trophy hue formula disagreed with sprite). Each arena boss shows a consistent numbered dossier badge, name and topic. Card preview lists three stages by type, not prompt or key, and actual task count. Current battle stage is explicitly identified; victory/failed/completed stages use readable labels as well as color, including "not started" after defeat. A replay already underway gets "Continue" even if a past trophy exists; this is display-only, no change to victory condition or persistence.
2. Scientist store: existing research emblems moved into readable, foreground headers, not low-opacity decorations over text. All fifteen offers distinguish available, paid, won, lost, or currently unavailable. Label stake, gross payout at victory, and net reward/loss explicitly; show main-run ATP balance and won-contract count. Before paying, see format only, no prompt or keys. Old purchase/settlement/confirmation functions unchanged.
3. Chemistry: actual molecule and pathway editor share the same paintBoard toolbar. Rebuilding the toolbar used to drop focus on every interaction. Restore the previously focused tool, or newly selected stage when "add stage" disappears. Native toggle buttons now expose aria-pressed, atom names and distinct bond labels; visible tool state names and selected-tool underline further reduce reliance on color alone. No keyboard-only molecule construction added; drawing/graph engine, formula evaluation, layouts and persistence unchanged.

## Tests
- python arena-ux17/patch.py (guards exact matching snippets; yields isolated /tmp/qa17-ui-patched.html and base.patch).
- node --check on extracted full script: passed.
- node arena-ux17/test.cjs: PASS 14 boss previews and unique colors, replay/defeat/win states, 15 shop offers, gross/net labels, no answer/prompt leak, no preview ATP/state mutation, 3 toolbar focus/accessibility tests incl. PO₃ and new stage. Exact equality for untouched grading, purchase, settle, board controls, molecule graph code. CSS single-column mobile stage layout present.
- git apply --check against current checkout v130: passed.
- Attempted actual headless Chromium smoke test. The sandbox exposes a Chromium launcher but its executable is missing (/usr/lib/chromium/chromium), no Playwright browser cache. No claim of browser rendering or screenshots; test used isolated real source in VM with fixture DOM controls. Recommend independent visual check at 360 and 1280 widths after integration. The CSS applies only to targeted arena/shop/molecule areas.

Integration: apply arena-ux17/base.patch to source/base.html (checked exact context on v130). If source drift, re-run guarded patch.py against latest file, inspect and apply generated diff; do not overwrite source with frozen /tmp file. No other source or deployed assets changed.
