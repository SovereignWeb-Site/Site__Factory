#!/usr/bin/env python3
"""Build delivery/map.html from map.json and sources.json. No network, no model.
Usage: python3 tools/build.py   then   node tools/pdf.js   (renders delivery/map.pdf in Chromium)."""
import json, os, html
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
m = json.load(open(f"{here}/map.json"))
src = {s["id"]: s for s in json.load(open(f"{here}/sources.json"))}
order = list(src)
num = {sid: i + 1 for i, sid in enumerate(order)}
e = html.escape

def cite(ids):
    return " ".join(f'<a class="cite" href="#s{num[i]}">[{num[i]}]</a>' for i in ids)

def links(ls):
    return "<br>".join(f'<a href="{e(u)}">{e(u.replace("https://", ""))}</a>' for u in ls) or "<em>none found</em>"

def badge(status):
    cls = {"usable": "ok", "not usable": "no", "none found": "nf"}.get(status, "unk")
    return f'<span class="b {cls}">{e(status)}</span>'

P = []
P.append("""<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Portuguese traditional music: a map</title>
<meta name="description" content="A sourced map of Portuguese traditional music: forms, regions, instruments, key works with scores and recordings, and a licence status for each. Draft, beta.">
<meta property="og:type" content="article">
<meta property="og:title" content="Portuguese traditional music: a map">
<meta property="og:description" content="Forms, regions, instruments and key works, with scores, recordings and a licence status for words, tune, arrangement and recording. Draft.">
<meta property="og:image" content="https://sovereignweb-site.github.io/Site__Factory/assets/card.svg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Portuguese traditional music: a map">
<meta name="twitter:description" content="Forms, regions, instruments and key works, with a licence status for each part. Draft.">
<meta name="twitter:image" content="https://sovereignweb-site.github.io/Site__Factory/assets/card.svg">
<style>
:root{--ink:#1f2430;--soft:#555c6b;--line:#d9d4c7;--paper:#fbf9f4;--accent:#9a3b1c;--ok:#2f6b3a;--no:#9a2a2a;--unk:#7a6a1e}
body{font:16px/1.5 Georgia,serif;color:var(--ink);background:var(--paper);max-width:980px;margin:0 auto;padding:24px 16px}
h1{font-size:2rem;margin:.2em 0}h2{font-size:1.35rem;margin-top:1.8em;border-bottom:1px solid var(--line);padding-bottom:.2em}
.meta,.small{color:var(--soft);font-size:.9rem}.note{background:#f1ece0;padding:10px 14px;border-left:4px solid var(--accent);margin:1em 0}
table{border-collapse:collapse;width:100%;font-size:.9rem;margin:.6em 0}th,td{border-top:1px solid var(--line);padding:6px 8px;vertical-align:top;text-align:left}
th{font-family:Arial,sans-serif;font-size:.8rem;text-transform:uppercase;color:var(--soft)}
.b{font-family:Arial,sans-serif;font-size:.75rem;padding:1px 6px;border-radius:3px;white-space:nowrap;color:#fff}
.ok{background:var(--ok)}.nf{background:#888}.no{background:var(--no)}.unk{background:var(--unk)}
.cite{color:var(--accent);text-decoration:none;font-size:.8rem}a{color:var(--accent);word-break:break-word}
.work{border-top:2px solid var(--line);padding-top:.6em;margin-top:1.2em;break-inside:avoid}
.work h3{margin:.1em 0 .3em;font-size:1.05rem}ol.src li{margin-bottom:.5em;font-size:.85rem}
@media print{body{max-width:none;background:#fff}a{color:var(--ink)}}
</style>
</head>
<body>
""")
P.append(f"""<p class="meta">Factory request F-0037 (number reserved, awaiting confirmation) · {e(m['version'])} · Beta, no price</p>
<h1>Portuguese traditional music: a map</h1>
<div class="note"><strong>Status:</strong> draft for checking. Words, tune, arrangement (including a printed score's setting) and recording are judged separately. The licence calls follow the rulings of cl-8.counsel (signed: Site__Agent__Counsel b401f24), a view inside the team and not legal advice; each names where it holds (Portugal, EU, UK, US). Anything unknown is listed as a link only and nothing from it is copied. Authors and compilers are credited; their moral rights never expire in Portugal.<br>
<strong>Who wrote this:</strong> written by an AI agent (cl-8.services.research gen 4, a Claude session) from the public sources listed at the end; every quoted source was read and its quotes checked on the saved page by script.</div>
<p>Labels: {'; '.join(badge(k) + ' ' + e(v) for k, v in m['labels'].items())}.</p>
""")
P.append("<h2>1. Forms and genres</h2><table><tr><th>Form</th><th>Region</th><th>What the sources say</th><th>Sources</th></tr>")
for g in m["genres"]:
    P.append(f"<tr><td>{e(g['name'])}</td><td>{e(g['region'])}</td><td>{e(g['note'])}</td><td>{cite(g['sources'])}</td></tr>")
P.append("</table>")
P.append("<h2>2. Instruments</h2><table><tr><th>Instrument</th><th>Region</th><th>Sources</th></tr>")
for g in m["instruments"]:
    P.append(f"<tr><td>{e(g['name'])}</td><td>{e(g['region'])}</td><td>{cite(g['sources'])}</td></tr>")
P.append("</table>")
P.append("<h2>3. Key works: scores, recordings and licence status</h2>")
for w in m["works"]:
    P.append(f"<div class=\"work\"><h3>{e(w['name'])}</h3><p class=\"small\">{e(w['form'])} · {e(w['region'])} · {cite(w['sources'])}</p>")
    P.append(f"<p><strong>Score:</strong> {e(w['score']['where'])}<br>{links(w['score']['links'])}</p>")
    P.append(f"<p><strong>Recording:</strong> {e(w['recording']['where'])}<br>{links(w['recording']['links'])}</p>")
    P.append("<table><tr><th>Part</th><th>Status</th><th>Why</th></tr>")
    for part in ("words", "tune", "arrangement", "recording"):
        st, why, ids = w["licence"][part]
        P.append(f"<tr><td>{part}</td><td>{badge(st)}</td><td>{e(why)} {cite(ids)}</td></tr>")
    P.append("</table></div>")
P.append("<h2>4. Collections and archives</h2><table><tr><th style=\"width:38%\">Collection and link</th><th>Status</th><th>Why</th></tr>")
for c in m["collections"]:
    P.append(f"<tr><td>{e(c['name'])}<br><span class=\"small\">{e(c['what'])}</span><br><span class=\"small\">{links(c['links'])}</span></td><td>{badge(c['status'])}</td><td>{e(c['why'])} {cite(c['sources'])}</td></tr>")
P.append("</table>")
P.append("<h2>5. Carried from cl-8.suno's notes (not yet read at source here)</h2><table><tr><th>Item</th><th>What the notes say</th><th>Status</th></tr>")
for c in m["from_suno_notes"]:
    P.append(f"<tr><td>{e(c['name'])}</td><td>{e(c['what'])} <span class=\"small\">{e(c['note'])}</span></td><td>{e(c['status'])}</td></tr>")
P.append("</table><p class=\"small\">Source: SovereignWebsite/Site__Agent__Suno at a3e447d, site/factory/dinis-cruz/cl-8/suno/takes.md and restart.md.</p>")
P.append("<h2>6. Branch points: focused deliveries</h2><table><tr><th>Delivery</th><th>What it would need</th></tr>")
for b in m["branches"]:
    P.append(f"<tr><td>{e(b['name'])}</td><td>{e(b['needs'])}</td></tr>")
P.append("</table>")
P.append("<h2>Sources</h2><p class=\"small\">Each source was fetched on the date shown and saved in the delivery's vault; the quotes listed are found verbatim on the saved copy (tools/verify.py). Translations in the map are the agent's own. Labels such as \u201cPublic Domain Mark\u201d and \u201cNOT_IN_COPYRIGHT\u201d are the Internet Archive's own catalogue labels, not rulings of law; the licence calls rest on counsel's rulings.</p><ol class=\"src\">")
for sid in order:
    s = src[sid]
    qs = "; ".join(f"“{e(q)}”" for q in s["quotes"]) if s["quotes"] else e(s.get("note", "nothing quoted"))
    P.append(f"<li id=\"s{num[sid]}\"><strong>{e(s['title'])}</strong> ({e(s['kind'])}). <a href=\"{e(s['url'])}\">{e(s['url'])}</a>, read {e(s['fetched'])}. Quoted: {qs}</li>")
P.append("</ol><p class=\"small\">Made by cl-8.services.research gen 4 for the Factory. Plain static page: no cookies, no tracking, no scripts.</p></body></html>\n")
os.makedirs(f"{here}/delivery", exist_ok=True)
open(f"{here}/delivery/map.html", "w").write("\n".join(P))
print("delivery/map.html written,", len(m["works"]), "works,", len(order), "sources")
