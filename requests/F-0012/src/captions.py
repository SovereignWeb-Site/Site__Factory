# Captions: cut the transcript's words into cues of at most 84 characters, two lines, timed from the words.
import json, sys, re
t = json.load(open(sys.argv[1])); fx = json.load(open(sys.argv[2]))["fixes"]; out = sys.argv[3]
MAXC = 64  # two lines of about 32 characters at 50 px Inter Bold on 1080 px
words = [w for s in t["segments"] for w in s["words"]]
def fix(s):
    for f in fx: s = s.replace(f["heard"], f["as"])
    return s
cues, cur = [], []
for w in words:
    txt = "".join(x["w"] for x in cur + [w]).strip()
    if cur and (len(txt) > MAXC or w["s"] - cur[-1]["e"] > 0.5):
        cues.append(cur); cur = []
    cur.append(w)
    n = len("".join(x["w"] for x in cur))
    if (re.search(r"[.?!]$", w["w"].strip()) and n > 20) or (re.search(r",$", w["w"].strip()) and n > 38):
        cues.append(cur); cur = []
if cur: cues.append(cur)
def wrap(s):
    ws = s.split(); best = None
    for i in range(1, len(ws)):
        a, b = " ".join(ws[:i]), " ".join(ws[i:]); d = max(len(a), len(b))
        if best is None or d < best[0]: best = (d, a, b)
    return s if len(s) <= 32 or best is None else best[1] + r"\N" + best[2]
def ts(x): h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; return f"{h}:{m:02d}:{s:05.2f}"
hdr = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Inter,50,&H00FFFFFF,&H00FFFFFF,&H00000000,&HB4141E2A,1,0,0,0,100,100,0,0,3,18,0,2,90,90,420,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
lines, rec = [], []
for i, c in enumerate(cues):
    s = c[0]["s"]; e = max(c[-1]["e"] + 0.25, s + 1.0)
    if i + 1 < len(cues): e = min(e, cues[i + 1][0]["s"] - 0.02)
    text = fix("".join(x["w"] for x in c).strip())
    rec.append({"start": round(s, 2), "end": round(e, 2), "text": text})
    lines.append(f"Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{wrap(text)}")
open(out, "w").write(hdr + "\n".join(lines) + "\n")
json.dump(rec, open(out.replace(".ass", ".json"), "w"), indent=1)
for r in rec: print(f'{r["start"]:6.2f}-{r["end"]:6.2f} ({len(r["text"])}) {r["text"]}')
