#!/usr/bin/env python3
"""Stamp a small "Made by AI (<model>)" label in the top-right corner of each final model image.

Usage: python3 label.py   (from any directory). Needs Pillow and the DejaVu Sans font.
Reads the unlabelled image from outputs/<run>/image-1.* and writes the labelled copy to final/.
The originals in outputs/ are never changed. No model is called; this costs nothing.
"""
import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
# final file name -> (run folder in outputs/, model id)
RUNS = {
    "1-services__gemini-3-pro-image-preview.jpg": ("1-services__google_gemini-3-pro-image-preview__r1", "google/gemini-3-pro-image-preview"),
    "2-workflow__gemini-3-pro-image-preview.jpg": ("2-workflow-8b__google_gemini-3-pro-image-preview__r1", "google/gemini-3-pro-image-preview"),
    "3-vault__gemini-3-pro-image-preview.jpg": ("3-vault__google_gemini-3-pro-image-preview__r1", "google/gemini-3-pro-image-preview"),
    "1-services__gpt-5.4-image-2.png": ("1-services__openai_gpt-5.4-image-2__r1", "openai/gpt-5.4-image-2"),
    "2-workflow__gpt-5.4-image-2.png": ("2-workflow-8__openai_gpt-5.4-image-2__r1", "openai/gpt-5.4-image-2"),
    "3-vault__gpt-5.4-image-2.png": ("3-vault__openai_gpt-5.4-image-2__r1", "openai/gpt-5.4-image-2"),
}

for final, (run, model) in RUNS.items():
    src = [f for f in os.listdir(os.path.join(HERE, "outputs", run)) if f.startswith("image-1.")][0]
    im = Image.open(os.path.join(HERE, "outputs", run, src)).convert("RGB")
    d = ImageDraw.Draw(im)
    size = max(14, im.width // 70)
    font = ImageFont.truetype(FONT, size)
    text = f"Made by AI ({model})"
    l, t, r, b = d.textbbox((0, 0), text, font=font)
    pad = size // 2
    x1, y1 = im.width - (r - l) - 3 * pad, pad
    d.rounded_rectangle([x1, y1, im.width - pad, y1 + (b - t) + 2 * pad], radius=pad, fill=(29, 35, 48))
    d.text((x1 + pad - l, y1 + pad - t), text, font=font, fill=(255, 255, 255))
    out = os.path.join(HERE, "final", final)
    im.save(out, quality=92) if final.endswith(".jpg") else im.save(out)
    print("labelled", final)
