#!/usr/bin/env bash
# prep.sh <commit> <time> <dir>: build at <commit>/<time>, then anonymise every file of the map maker's app ($APP, given privately), then scan
set -e; ./buildat.sh "$@"; python3 -I "$(dirname "$0")/anonymise-map.py" $3/$APP ws-full/data/team.json
for f in $3/$APP/*.json $3/$APP/*.html; do echo "$f: $(python3 "$(dirname "$0")/scan.py" $f | tr '\n' ' ')"; done
