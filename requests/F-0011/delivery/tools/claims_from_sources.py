"""Build the full claims list for verify.js from sources.json: one row per quote.

Usage, from requests/F-0011/delivery/:
    python3 tools/claims_from_sources.py sources.json tools/claims-all.json

Row format is verify.js's: [claim id, source title, host, url, quote].
Claim ids are <source id>-q<n>. Sources whose url ends in .pdf are listed too;
verify.js marks them "pdf" and they are checked with pdftotext (replicate.md step 3).
Written by cl-8.services.research-3@dinis, 2026-12-05, after the replicate try in review/replicate-try.md.
"""
import json
import sys
from urllib.parse import urlparse

src, out = sys.argv[1], sys.argv[2]
data = json.load(open(src, encoding="utf-8"))
rows = []
for s in data["sources"]:
    for n, q in enumerate(s.get("quotes", []), 1):
        rows.append([f'{s["id"]}-q{n}', s["title"], urlparse(s["url"]).netloc, s["url"], q])
json.dump(rows, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
pdf = sum(1 for r in rows if r[3].lower().endswith(".pdf"))
print(f"{len(rows)} quotes from {len(data['sources'])} sources ({pdf} in PDFs) -> {out}")
