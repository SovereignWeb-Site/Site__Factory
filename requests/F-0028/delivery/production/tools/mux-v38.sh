#!/usr/bin/env bash
# Audio for v3.8: take A (48 kHz), his voice from the HQ footwork clip at 21.2 s (first 2.6 s), music ducked to 0.3 from 21.0 to 23.9 (0.15 s ramps), limiter at about -1 dBFS, AAC 320k.
# usage: tools/mux-v38.sh <silent.mp4> <out.mp4>
set -euo pipefail; cd "$(dirname "$0")/.."
M=vault/marcelo-media/music/f0028-gold-and-black-take-a.wav; V=vault/marcelo-media/video/marcelo-v2-footwork-posizione-hq.mp4
ffmpeg -v error -y -i "$1" -i "$M" -i "$V" -filter_complex "
[1:a]aresample=48000,volume='if(lt(t,20.85),1,if(lt(t,21.0),1-0.7*(t-20.85)/0.15,if(lt(t,23.9),0.3,if(lt(t,24.05),0.3+0.7*(t-23.9)/0.15,1))))':eval=frame[m];
[2:a]aresample=48000,atrim=0:2.6,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=2.55:d=0.05,volume=1.6,adelay=21200|21200[v];
[m][v]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.891:attack=3:release=40:level=disabled[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 320k -ar 48000 -t 34.5 -movflags +faststart "$2"
