#!/usr/bin/env python3
"""Fetch a public page and save its visible text to pages/<id>.txt, with url and UTC time in pages/<id>.meta.json.
Usage: python3 tools/fetch.py <id> <url>   (Wikipedia pages are read through the REST HTML endpoint of the same article.)"""
import sys, json, re, subprocess, datetime, html, os
sid, url = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = subprocess.run(["curl", "-sL", "-m", "40", "-A", "Mozilla/5.0 (research; Site__Factory F-0037)", url], capture_output=True).stdout.decode("utf-8", "replace")
t = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", raw)
t = re.sub(r"(?i)<br\s*/?>|</(p|li|tr|h\d|div|dd|dt)>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", " ", t))
t = "\n".join(re.sub(r"[ \t ]+", " ", l).strip() for l in t.splitlines())
t = re.sub(r"\n{3,}", "\n\n", t).strip()
open(f"{here}/pages/{sid}.txt", "w").write(t + "\n")
meta = {"id": sid, "url": url, "fetched": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"), "chars": len(t)}
json.dump(meta, open(f"{here}/pages/{sid}.meta.json", "w"), ensure_ascii=False, indent=1)
print(sid, len(t), url)
