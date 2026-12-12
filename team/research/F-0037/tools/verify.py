#!/usr/bin/env python3
"""Check that every quote in sources.json is found verbatim in its saved page text (pages/<id>.txt).
Normalised before comparing, on both sides: curly quotes and dashes, Wikipedia citation marks such as [ 1 ],
runs of white space, and the spaces that stripping HTML tags leaves around punctuation. Case is ignored.
Usage: python3 tools/verify.py   -> prints MISSING lines and a count; exit 1 if any quote is missing."""
import json, re, os, sys
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def norm(s):
    for a, b in (("’", "'"), ("‘", "'"), ("“", '"'), ("”", '"'), ("–", "-"), ("—", "-")):
        s = s.replace(a, b)
    s = re.sub(r"\[\s*(\d+|[a-z]|carece de fontes\?|citation needed)\s*\]", " ", s)
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"\s+([,.;:)\]'])", r"\1", s)
    s = re.sub(r"([(\[])\s+", r"\1", s)
    return s.strip().lower()

src = json.load(open(f"{here}/sources.json"))
n = bad = 0
for s in src:
    page = norm(open(f"{here}/pages/{s['id']}.txt").read())
    for q in s.get("quotes", []):
        n += 1
        if norm(q) not in page:
            bad += 1
            print("MISSING", s["id"], q[:90])
print(f"{n - bad} of {n} quotes found")
sys.exit(1 if bad else 0)
