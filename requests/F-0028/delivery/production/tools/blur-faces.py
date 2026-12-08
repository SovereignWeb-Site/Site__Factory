#!/usr/bin/env python3
"""Blur faces in a photo or a video, in code, free tools only.
Usage: python3 blur-faces.py <in> <out> --model <face_detection_yunet_2023mar.onnx> [--keep x,y,w,h] [--rects rects.json] [--no-auto]
                           [--score 0.6] [--grow 1.6] [--every 1] [--hold 8]
  in/out: .jpg/.png (photo) or .mp4 (video; audio is copied untouched from the input).
  Detector: YuNet (ONNX, MIT licence, opencv_zoo), run through OpenCV's FaceDetectorYN. Boxes are grown (--grow), held for --hold frames
  after the last hit so a face does not flicker clear, and blurred through an ellipse mask (Gaussian, strength tied to box size).
  --keep x,y,w,h   a box (in input pixels) that must NOT be blurred: the subject Dinis has consent for. Any detection whose centre falls inside is skipped.
  --rects file     JSON list of manual blurs: [{"t0":0,"t1":4.5,"box":[x,y,w,h]}] (times in s, ignored for photos). Use where the detector misses (profile, small, motion blur).
  Always check the result by eye (stills) before use: a detector is a helper, not a guarantee. Children are never used: such shots are left out, not blurred."""
import sys, json, argparse, subprocess, numpy as np, cv2
ap = argparse.ArgumentParser(); ap.add_argument('inp'); ap.add_argument('out'); ap.add_argument('--model', required=True)
ap.add_argument('--keep', default=''); ap.add_argument('--rects', default=''); ap.add_argument('--no-auto', action='store_true')
ap.add_argument('--score', type=float, default=0.6); ap.add_argument('--grow', type=float, default=1.6); ap.add_argument('--every', type=int, default=1); ap.add_argument('--hold', type=int, default=8)
a = ap.parse_args(); keep = [float(v) for v in a.keep.split(',')] if a.keep else None
manual = json.load(open(a.rects)) if a.rects else []
det = cv2.FaceDetectorYN.create(a.model, '', (320, 320), a.score, 0.3, 5000)
def inside(b, k): cx, cy = b[0] + b[2] / 2, b[1] + b[3] / 2; return k[0] <= cx <= k[0] + k[2] and k[1] <= cy <= k[1] + k[3]
def detect(img):
    h, w = img.shape[:2]; det.setInputSize((w, h)); _, f = det.detect(img); out = []
    for r in (f if f is not None else []):
        b = [float(v) for v in r[:4]]
        if keep and inside(b, keep): continue
        out.append(b)
    return out
def blur(img, boxes):
    h, w = img.shape[:2]
    for b in boxes:
        cx, cy = b[0] + b[2] / 2, b[1] + b[3] / 2; rw, rh = b[2] * a.grow / 2, b[3] * a.grow * 1.15 / 2
        x0, x1, y0, y1 = max(0, int(cx - rw)), min(w, int(cx + rw)), max(0, int(cy - rh)), min(h, int(cy + rh))
        if x1 <= x0 or y1 <= y0: continue
        k = max(9, (int(max(rw, rh)) // 2) * 2 + 1); roi = img[y0:y1, x0:x1]; bl = cv2.GaussianBlur(roi, (k, k), 0)
        m = np.zeros(roi.shape[:2], np.float32); cv2.ellipse(m, (int(cx - x0), int(cy - y0)), (int(rw), int(rh)), 0, 0, 360, 1.0, -1); m = cv2.GaussianBlur(m, (k, k), 0)[..., None]
        img[y0:y1, x0:x1] = (bl * m + roi * (1 - m)).astype(np.uint8)
    return img
if a.inp.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
    img = cv2.imread(a.inp); boxes = ([] if a.no_auto else detect(img)) + [m['box'] for m in manual]
    cv2.imwrite(a.out, blur(img, boxes), [cv2.IMWRITE_JPEG_QUALITY, 95]); print(f'photo: {len(boxes)} blurs -> {a.out}'); sys.exit(0)
cap = cv2.VideoCapture(a.inp); fps = cap.get(cv2.CAP_PROP_FPS) or 30; W, H = int(cap.get(3)), int(cap.get(4)); n = 0; held = []; total = 0
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-i', a.inp, '-map', '0:v', '-map', '1:a?', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', '-map_metadata', '-1', a.out], stdin=subprocess.PIPE)
while True:
    ok, fr = cap.read()
    if not ok: break
    t = n / fps
    if not a.no_auto and n % a.every == 0:
        d = detect(fr)
        if d: held = [(b, a.hold) for b in d]
        else: held = [(b, k - 1) for b, k in held if k > 1]
    boxes = [b for b, _ in held] + [m['box'] for m in manual if m['t0'] <= t < m['t1']]
    total += len(boxes); ff.stdin.write(blur(fr, boxes).tobytes()); n += 1
ff.stdin.close(); ff.wait(); print(f'video: {n} frames, {total} blur boxes -> {a.out}')
