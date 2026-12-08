#!/usr/bin/env bash
# Rebuild everything a cut needs from the PUBLIC vault, in this folder (nothing here is committed: vault/ and cuts/*/assets are ignored).
# Usage, from requests/F-0028/delivery/production:  bash tools/assemble.sh
# Needs: sgit, ffmpeg, ImageMagick not needed. Reads the public read key from ../vault.md (published on purpose). Never touches the held vault.
set -euo pipefail
cd "$(dirname "$0")/.."
K="$(grep -o 'sgit_private_read_[A-Za-z0-9_-]*' ../vault.md | head -1)"; [ -n "$K" ] || { echo "no read key in ../vault.md" >&2; exit 1; }
mkdir -p vault; cd vault
if [ -d marcelo-media ]; then (cd marcelo-media && sgit pull | tail -1); else sgit --base-url https://dev.send.sgraph.ai clone "$K:3q0yhh8w" marcelo-media | tail -1; fi
cd ..
python3 - <<'PY'
import json, hashlib, os, sys
bad = [i['path'] for i in json.load(open('vault/marcelo-media/index.json'))['items'] if not os.path.exists('vault/marcelo-media/' + i['path']) or hashlib.sha256(open('vault/marcelo-media/' + i['path'], 'rb').read()).hexdigest() != i['sha256']]
print('vault verified' if not bad else 'BAD: %s' % bad); sys.exit(1 if bad else 0)
PY
V=vault/marcelo-media; A=cuts/v0.4/assets; mkdir -p $A/v1 $A/v3 $A/v4
cp $V/photos/*.jpg $A/
# the traced logo (derived artwork) lives in the drafts vault, not in Git
KD="$(grep -o 'sgit_private_read_[A-Za-z0-9_-]*' drafts-vault.md | head -1)"
if [ -d vault/marcelo-drafts ]; then (cd vault/marcelo-drafts && sgit pull | tail -1); else (cd vault && sgit --base-url https://dev.send.sgraph.ai clone "$KD:c5mtqn2z" marcelo-drafts | tail -1); fi
cp vault/marcelo-drafts/assets/crown-lockup.svg $A/
# Higgsfield plates 2, 3, 5, 6, 7 (480p) as 1080x1920 frames
for n in 2 3 5 6 7; do f="$(ls $V/generated/hf-r1-$n-*.mp4)"; mkdir -p $A/hf/c$n; ffmpeg -v error -y -i "$f" -vf "fps=24,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5:5:5:0" -q:v 3 $A/hf/c$n/%04d.jpg; done
ffmpeg -v error -y -i $V/video/marcelo-v1-analysis-alone-0-4s.mp4 -vf fps=30 -q:v 3 $A/v1/%04d.jpg
ffmpeg -v error -y -i $V/video/marcelo-v3-volley-types.mp4 -vf "fps=30,unsharp=5:5:0.6:5:5:0" -q:v 3 $A/v3/%04d.jpg
ffmpeg -v error -y -i $V/video/marcelo-v4-overheads-lesson.mp4 -vf fps=60 -q:v 3 $A/v4/%04d.jpg
# three.js 0.187.0 (MIT) for the 3D crown, from the npm registry (version pinned)
if [ ! -f $A/three/build/three.module.js ]; then T="$(mktemp -d)"; (cd "$T" && npm pack three@0.187.0 >/dev/null 2>&1 && tar xzf three-0.187.0.tgz); mkdir -p $A/three/build $A/three/examples/jsm/loaders $A/three/examples/jsm/environments; cp "$T"/package/build/three.module.js "$T"/package/build/three.core.js $A/three/build/; cp "$T"/package/examples/jsm/loaders/SVGLoader.js $A/three/examples/jsm/loaders/; cp "$T"/package/examples/jsm/environments/RoomEnvironment.js $A/three/examples/jsm/environments/; fi
for v in 0.5 0.6 0.7 0.8 1.0 1.1 2.0; do mkdir -p cuts/v$v; ln -sfn ../v0.4/assets cuts/v$v/assets; done
echo "assets ready in $A. Render: node tools/render.cjs cuts/v2.0 out/cut-v2.0-silent.mp4; then mux with the take A wav from the vault"
