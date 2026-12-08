#!/usr/bin/env bash
# Audio for v3.7: take A, his V2 voice in two parts, music ducked to 0.3 under the voice (0.15 s ramps).
# usage: tools/mux-v36.sh <silent.mp4> <out.mp4>
set -euo pipefail; cd "$(dirname "$0")/.."
M=vault/marcelo-media/music/f0028-gold-and-black-take-a.wav; V=vault/marcelo-media/video/marcelo-v2-4.0-13.2s-others-blurred.mp4
ffmpeg -v error -y -i "$1" -i "$M" -i "$V" -filter_complex "
[1:a]volume='if(lt(t,19.85),1,if(lt(t,20),1-0.7*(t-19.85)/0.15,if(lt(t,25.25),0.3,if(lt(t,25.4),0.3+0.7*(t-25.25)/0.15,1))))':eval=frame[m];
[2:a]atrim=0:2.27,asetpts=PTS-STARTPTS,afade=t=out:st=2.2:d=0.07,volume=1.6,adelay=20000|20000[v1];
[2:a]atrim=6.15:9.13,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=2.9:d=0.08,volume=1.6,adelay=22270|22270[v2];
[m][v1][v2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.89:attack=3:release=40:level=disabled[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t 34.5 -movflags +faststart "$2"
