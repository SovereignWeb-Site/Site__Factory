#!/usr/bin/env python3
"""Save an Internet Archive item's metadata as text in pages/ia-<identifier-short>.txt (+ .meta.json). Usage: python3 tools/ia_meta.py <id> <identifier>"""
import sys, json, subprocess, os, datetime
sid, ident = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
url = f"https://archive.org/metadata/{ident}/metadata"
m = json.loads(subprocess.run(["curl", "-s", "-m", "40", url], capture_output=True).stdout)["result"]
lines = [f"{k}: {'; '.join(v) if isinstance(v, list) else v}" for k, v in m.items()]
open(f"{here}/pages/{sid}.txt", "w").write("\n".join(lines) + "\n")
json.dump({"id": sid, "url": f"https://archive.org/details/{ident}", "api": url, "fetched": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")}, open(f"{here}/pages/{sid}.meta.json", "w"), indent=1)
print(sid, ident)
