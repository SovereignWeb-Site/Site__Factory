#!/bin/bash
# usage: ./build.sh [name ...]   (default: all). Needs node + playwright (NODE_PATH) and ffmpeg.
cd "$(dirname "$0")"; OUT=../../out/lab/transitions; mkdir -p $OUT
export NODE_PATH=${NODE_PATH:-/opt/node22/lib/node_modules}
NAMES=${@:-liquid glitch shatter punch burn clock slats cube collage}
for n in $NAMES; do
  S=$(mktemp -d)
  FX=$n node render.cjs . $S --stills 1.27,1.45,1.63,1.81,1.99,2.2 >/dev/null
  ffmpeg -v error -y $(for f in $S/t*.jpg; do echo -i $f; done) -filter_complex "$(i=0; for f in $S/t*.jpg; do printf "[$i:v]scale=270:480[s$i];"; i=$((i+1)); done)[s0][s1][s2][s3][s4][s5]hstack=6" -q:v 3 $OUT/$n.jpg
  [ -z "$STILLS_ONLY" ] && FX=$n node render.cjs . $OUT/$n.mp4
  rm -rf $S
done
