#!/usr/bin/env bash
# Assembles the portrait cut: Dinis's recording (rotated upright by ffmpeg), the cards, the captions, the end card.
# Usage: bash src/assemble.sh <recording.mov> <captions.ass> <cards dir> <out.mp4>
set -euo pipefail
IN="$1"; ASS="$2"; C="$3"; OUT="$4"; END=38.2; ENDCARD=3.5
ffmpeg -v error -y -i "$IN" -loop 1 -t $END -i "$C/cover.png" -loop 1 -t $END -i "$C/tag.png" \
  -loop 1 -t $END -i "$C/api-1.png" -loop 1 -t $END -i "$C/api-2.png" -loop 1 -t $END -i "$C/api-3.png" -loop 1 -t $END -i "$C/api-4.png" \
  -loop 1 -t $ENDCARD -i "$C/end.png" -f lavfi -t $ENDCARD -i anullsrc=r=48000:cl=stereo \
  -filter_complex "
  [0:v]trim=0:$END,setpts=PTS-STARTPTS,scale=1080:1920,fps=30,format=yuv420p[v0];
  [v0][1:v]overlay=0:0:enable='lt(t,3.44)'[v1];
  [v1][2:v]overlay=0:0:enable='between(t,3.44,28.62)+between(t,36.5,$END)'[v2];
  [v2][3:v]overlay=0:0:enable='between(t,28.62,30.5)'[v3];
  [v3][4:v]overlay=0:0:enable='between(t,30.5,32.4)'[v4];
  [v4][5:v]overlay=0:0:enable='between(t,32.4,34.3)'[v5];
  [v5][6:v]overlay=0:0:enable='between(t,34.3,36.5)'[v6];
  [v6]ass='$ASS'[vc];
  [7:v]scale=1080:1920,fps=30,format=yuv420p[ve];
  [0:a:0]atrim=0:$END,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st=37.9:d=0.3,aresample=48000[a0];
  [vc][a0][ve][8:a]concat=n=2:v=1:a=1[v][a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
