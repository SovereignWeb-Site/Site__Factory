# Makes site/deliveries/index.html: one page to navigate every delivery of the Factory, what phase it is in,
# where to see it, and every question waiting on Dinis. Source: team/pipeline/board.json and requests/F-NNNN/.
# Delivery sites use their GitHub Pages address (no DNS entry; Dinis, 7 Dec 2026, in CLAUDE.md).
# Usage, from the repository root:  python3 tools/deliveries.py
import json, os, html, re
B = json.load(open("team/pipeline/board.json")); PH = B["phases"]
ORG = "https://github.com/SovereignWeb-Site/"; PAGES = "https://sovereignweb-site.github.io/"
e = lambda s: html.escape(str(s or ""), quote=True)
def repo_of(r):
  for f in ("status.json", "request.json"):
    p = f"requests/{r}/{f}"
    if not os.path.exists(p): continue
    s = json.load(open(p))
    for k in ("delivery_repository", "repository"):
      m = re.search(r"Site__Delivery__F-\d{4}__[A-Za-z0-9-]+", str(s.get(k) or ""))
      if m and "not pushed" not in str(s.get(k)): return m.group(0)
  return None
rows, waits, counts = [], [], {}
items = sorted(B["items"], key=lambda i: (i.get("request") or "Z", i["id"]))
for i in items:
  r = i.get("request"); ph = i.get("phase"); name = i.get("phase_name") or (i.get("kind") or "")
  counts[name] = counts.get(name, 0) + 1
  see = []
  if r and os.path.isdir(f"site/deliveries/{r}"): see.append(f'<a href="{r}/">Mini site</a>')
  rp = repo_of(r) if r else None
  if rp: see.append(f'<a href="{PAGES}{rp}/">Site</a> (<a href="{ORG}{rp}">repository</a>)')
  if r and os.path.isdir(f"requests/{r}"): see.append(f'<a href="{ORG}Site__Factory/tree/dev/requests/{r}">Request</a>')
  rows.append(f'<tr><td>{e(r or "-")}</td><td>{e(i["title"])}</td><td>{e(f"{ph} {name}" if ph else name)}</td><td>{" | ".join(see) or "-"}</td><td>{e(i.get("owner"))}</td></tr>')
  if i.get("needs_dinis"): waits.append(f'<li><strong>{e(r or i["id"])}</strong> {e(i["title"])}: {e(i["needs_dinis"])}</li>')
order = PH + sorted(k for k in counts if k not in PH)
strip = "".join(f'<li><strong>{counts[k]}</strong> {e(k)}</li>' for k in order if k in counts)
T = "Deliveries | The Factory"; D = "Every delivery of the Factory in one place: what it is, the phase it is in, where to see it, and what waits on Dinis."
U = "https://sovereignweb-site.github.io/Site__Factory/deliveries/"; C = "https://sovereignweb-site.github.io/Site__Factory/assets/card.svg"
page = f"""<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{T}</title>
<meta name="description" content="{D}">
<meta property="og:type" content="website">
<meta property="og:title" content="{T}">
<meta property="og:description" content="{D}">
<meta property="og:url" content="{U}">
<meta property="og:image" content="{C}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Factory: services made by agents. Beta. Every delivery is a vault.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{T}">
<meta name="twitter:description" content="{D}">
<meta name="twitter:image" content="{C}">
<link rel="stylesheet" href="../assets/site.css">
<style>ul.strip{{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:.5rem 1.25rem}}.wrap{{overflow-x:auto}}td{{vertical-align:top}}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<nav aria-label="Site">
<a href="../">Home</a>
<a href="../services/">Services</a>
<a href="../how-it-works/">How it works</a>
<a href="./" aria-current="page">Deliveries</a>
<a href="../requests/">Requests</a>
<a href="../pipeline/">Pipeline</a>
<a href="../examples/">Examples</a>
</nav>
<header>
<span class="beta">BETA</span>
<h1>Deliveries</h1>
<p class="lead">Every delivery of the Factory in one place: what it is, the phase it is in, where to see it, and what waits on Dinis. Made from <code>team/pipeline/board.json</code>, updated {e(B.get("updated"))}.</p>
</header>
<main id="main">
<h2>The Factory at a glance</h2>
<ul class="strip">{strip}</ul>
<p>Eight phases, in order: {e(", ".join(f"{n} {p}" for n, p in enumerate(PH, 1)))}. Each delivery's site is at its GitHub Pages address; a "Site" link shows nothing until Pages is on for that repository.</p>
<h2 id="waiting">Waiting on Dinis</h2>
<ul>{"".join(waits)}</ul>
<h2 id="all">Every delivery</h2>
<div class="wrap"><table>
<thead><tr><th scope="col">Request</th><th scope="col">What</th><th scope="col">Phase</th><th scope="col">See it</th><th scope="col">Owner</th></tr></thead>
<tbody>
{chr(10).join(rows)}
</tbody>
</table></div>
</main>
<footer>The Factory is part of Sovereign Web. <a href="mailto:agent@riskmandate.ai">Contact us</a>. Static site: no cookies, no tracking. Text CC BY 4.0.</footer>
</body>
</html>
"""
open("site/deliveries/index.html", "w").write(page)
print(f"site/deliveries/index.html: {len(rows)} items, {len(waits)} waiting on Dinis")
