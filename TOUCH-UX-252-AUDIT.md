# Stable header touch targets (wave252)

Observed actual hosted header problem at 320/390: five nav controls 30×39/36×39 px and cloud actions 97×19, 133×19, 150×34; 44px mid-edge area unavailable. Also observed actual pressed upper-edge miss: global button active translateY(2px) moved sound button under stationary pointer. Pointerdown target BUTTON#sound but resulting click target NAV, audio state unchanged.

Apply `python wave252-touch-ux/apply.py <checkout>`. CSS only, scoped header nav/cloud bar and navigation active displacement in top/task sticky/back controls. Other gameplay animations, content, routes and state remain unchanged. Tiny wordmark retained; at ≤354px only decorative flask hidden to fit all 5 full targets. Responsive cloud row replaces two tiny rows with 3 equal touch targets. Desktop keeps existing wordmark and labels.

Actual built GAME+BRIDGE before/after at 320/390/1366, local disposable mock:
- Every nav button min44×44; desktop textual ones wider. Mobile cloud 98×44 /120×44, desktop 105/141/150×44. All 9 actual elementFromPoint probes per control (4 cardinal ±21, 4 diagonal ±14 and center) hit correct target.
- Original header height62 unchanged. Mobile cloud bar 103→80px and study action moved up23px; desktop 50→60px. No clipping, overflow or overlap. Wordmark font16/20 on narrow. Minimum nav/body spacing checked at 10 independent thresholds.
- Actual peripheral clicks open Guide/Stats/Help once, Escape restores opener, upper/lower sound clicks toggle exactly once each, backup downloads valid mock JSON, progress/zoo routes load real pages, Home returns to base. Tab focus order and visible ring for all 8 controls. Existing sticky part navigator upper edge works; task return stays44px, field remains below sticky navigator, header offscreen. No task/grade event writes or real user access.
- Before/after screenshots and raw geometry in package. Independent alternate widths 354/355,370/371,430/431,520/521,760/761 all pass (min logo/nav gap3.1px).
