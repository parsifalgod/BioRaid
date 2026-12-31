# Private game-script revalidation (wave248)
 
## Problem observed
Exact prior built JS from current checkout was 19,149,415 bytes. With controlled gzip transfer (4,337,784 bytes), localhost/mock authenticated profile, Chromium CDP 8 Mbit/s / 80 ms, both cold and repeated home→game navigation loaded the entire script. No-store made repeat entry as slow as cold entry.

## Patch
`python wave248-perf/apply.py <checkout>` then ordinary build. Two source changes only: build computes a weak SHA-256 validator of the exact generated static JS; authenticated /game.js route allows private storage but *always* revalidates. 304 only for exactly matching tag. Cache varies by encoding. No account data, profile snapshot, API response, HTML or image cache policy changes. Old build tags miss after modified JS. Offline artifact untouched.

## Tests
- Actual generated Worker imported in Node (`test-worker.mjs`): authenticated correct validator→304 empty; nonmatch/wildcard→200 full; no unauthenticated 304 or script exposure; full authenticated HTML/other scripts and API response policy unchanged. Separate actual build with synthetic comment changes validator, returning new body on prior ETag then 304 on new one; synthetic comment not part of patch.
- `benchmark.py` uses exact generated HOME/GAME/BRIDGE/GAME_JS and real image bytes, local HTTP mock of auth profile with private response headers, disposable browser contexts, no network to external service or real user writes. Measured mobile390 and desktop1366 A/B controlled gzip transfer, current and synthetic next built script.
- Baseline repeated navigation 5.48s (390), 5.62s (1366); patched warm 0.94s/0.97s. Cold approximately unchanged 5.5s. Transfer previously 4,338,084 bytes including HTTP overhead; now 300 bytes headers for repeat, empty 304. Timing is local controlled experiment, not guarantee of live latency. Actual 8-field h4284, full image decoding, zoom/Escape, no duplicate image fetch, local mock-synced last/draft survived navigation/reload. No JavaScript errors.
- Before/after generated game.html and offline.html SHA identical. GAME, GAME_JS, BRIDGE, HOME, HOME_JS, OFFLINE_DELTA and PHOTO_KEYS equal exactly; all image quality and scoring untouched. Actual generated code validated by build-game.py.

## Reproduce
For an earlier checkout, run `python benchmark.py --checkout <before> --quick`; after apply+build, `python benchmark.py --after --checkout <after> --quick`. Optional `--next-bundle <new-worker/index.js>` validates browser stale token fetches the next build and retains draft. Uses /tmp/chromium, Python Playwright, Node tests. Local fixtures are disposable.
