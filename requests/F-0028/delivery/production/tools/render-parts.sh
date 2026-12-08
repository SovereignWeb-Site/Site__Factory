#!/usr/bin/env bash
# One command: render a cut in parallel parts and join them losslessly (the default for every cut).
# usage: [RENDER_OPTS="--crf 14 --preset slow --jpegq 0.98"] tools/render-parts.sh <cut dir> <out.mp4> [parts=3] [total seconds=34.5]
# Parts are cut on whole seconds of the picture, rendered by tools/render.cjs on separate ports, joined with ffmpeg concat (stream copy).
set -euo pipefail
cd "$(dirname "$0")/.."
dir=$1; out=$2; n=${3:-3}; total=${4:-34.5}
tmp=$(realpath "$(mktemp -d "${out%.mp4}.parts.XXXX")"); step=$(python3 -c "import math;print(math.ceil($total/$n))")
pids=(); : > "$tmp/list.txt"
for ((i=0;i<n;i++)); do
  a=$((i*step)); b=$(python3 -c "print(min($total,$a+$step))")
  [ "$(python3 -c "print(int($a>=$total))")" = 1 ] && break
  node tools/render.cjs "$dir" "$tmp/p$i.mp4" --from "$a" --to "$b" --port $((8790+i)) ${RENDER_OPTS:-} > "$tmp/p$i.log" 2>&1 & pids+=($!)
  echo "file '$tmp/p$i.mp4'" >> "$tmp/list.txt"
done
for p in "${pids[@]}"; do wait "$p"; done
grep -h "errors" "$tmp"/p*.log
ffmpeg -v error -y -f concat -safe 0 -i "$tmp/list.txt" -c copy "$out"
echo "frames: $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$out") duration: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")"
rm -rf "$tmp"
