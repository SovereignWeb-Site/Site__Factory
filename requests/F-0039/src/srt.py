# Writes a spec's captions as SRT (the brief's section 11: captions as SRT as well as burned in).
# Made by cl-8.services.visualisation-3@dinis for F-0039.   python3 -I srt.py <spec.json> <out.srt>
import json, sys
spec, out = sys.argv[1:3]
def ts(x):
    ms = round(x * 1000); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'
with open(out, 'w', encoding='utf-8') as f:
    for i, c in enumerate(json.load(open(spec, encoding='utf-8'))['captions'], 1):
        f.write(f"{i}\n{ts(c['from'])} --> {ts(c['to'])}\n{c['text']}\n\n")
print(out)
