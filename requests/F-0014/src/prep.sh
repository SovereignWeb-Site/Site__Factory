#!/usr/bin/env bash
# prep.sh <commit> <time> <dir>: build at <commit>/<time>, then anonymise every JSON of Angelo's app, then scan
set -e; ./buildat.sh "$@"; python3 -I "$(dirname "$0")/anonymise-map.py" $3/people/angelo/app ws-full/data/team.json
for f in $3/people/angelo/app/*.json $3/people/angelo/app/*.html; do echo "$f: $(python3 "$(dirname "$0")/scan.py" $f | tr '\n' ' ')"; done
