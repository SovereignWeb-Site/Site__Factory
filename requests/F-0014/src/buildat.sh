#!/usr/bin/env bash
# buildat.sh <commit> <iso-utc-time> <dir>: build the team site at <commit> with the clock set to <time>
set -e; C=$1; T=$2; D=$3   # APP: the path of the map maker's app, e.g. people/<id>/app (given privately)
[ -d "$D" ] || git -C ws-full worktree add -q "../$D" "$C"
cd "$D" && git checkout -q -f "$C" && BUILD_NOW="$T" TZ=UTC faketime "$(date -u -d "$T" '+%Y-%m-%d %H:%M:%S')" node admin/build/build.mjs >/dev/null 2>&1
python3 -c "
import json;d=json.load(open('$APP/data.json'));m=d['collab']['map'];print('$C','$T',m['totals'],m.get('promptugal',{}).get('read_at'))"
