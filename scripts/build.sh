#!/usr/bin/env bash
set -euo pipefail

project_root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
dist_root="$project_root/dist"

node "$project_root/scripts/test-question-bank.mjs"
node "$project_root/scripts/test-projection-priority154.mjs"
node "$project_root/scripts/test-level-calibration.mjs"
node "$project_root/scripts/test-verified-mini189.mjs"
node "$project_root/scripts/test-sprint.mjs"
python3 "$project_root/build-game.py"
node "$project_root/scripts/test-lesson-registry168.mjs"
node "$project_root/scripts/test-zoology.mjs"
node "$project_root/scripts/test-zoology-ui.mjs"
rm -rf "$dist_root"
mkdir -p "$dist_root/server" "$dist_root/.openai"
cp "$project_root/worker/index.js" "$dist_root/server/index.js"
cp "$project_root/.openai/hosting.json" "$dist_root/.openai/hosting.json"
cp -r "$project_root/drizzle" "$dist_root/drizzle"

echo "Built $dist_root"
