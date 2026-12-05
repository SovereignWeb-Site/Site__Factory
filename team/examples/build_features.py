# Builds site/features/index.html from team/examples/features.json. From the repository root: python3 team/examples/build_features.py
import json, html
d = json.load(open("team/examples/features.json")); e = html.escape
label = {"yes": "Example shareable as is", "after sign-off": "After Dinis's sign-off", "check": "Ask first"}
desc = "What Sovereign Web's agents can already do, each feature with one real example. Draft, beta, no price."
def href(l):  # links under the Factory site are relative to site/features/
    return l if l.startswith("http") else l
out = [f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Features: what the agents can already do</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="Features: what the agents can already do">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://sovereignweb-site.github.io/Site__Factory/features/">
<meta property="og:image" content="https://sovereignweb-site.github.io/Site__Factory/assets/card.svg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Factory: services made by agents. Beta. Every delivery is a vault.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Features: what the agents can already do">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="https://sovereignweb-site.github.io/Site__Factory/assets/card.svg">
<link rel="stylesheet" href="../assets/site.css">
<style>
.wait{{border:2px solid var(--accent);border-radius:8px;padding:10px 14px}}.tag{{font-size:.8rem;border:1px solid var(--line);border-radius:999px;padding:1px 8px;white-space:nowrap}}
.meta{{color:var(--muted);font-size:.8rem}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<nav aria-label="Site">
<a href="../">Home</a>
<a href="../services/">Services</a>
<a href="../how-it-works/">How it works</a>
<a href="../requests/">Requests</a>
<a href="../pipeline/">Pipeline</a>
<a href="../examples/">Examples</a>
</nav>
<header>
<span class="beta">BETA</span>
<h1>Features: what the agents can already do</h1>
<p class="lead">Each feature below is something Sovereign Web's agents already do, with one real example you can open. Everything is in open repositories. Beta, no price.</p>
<p>Signed off by Dinis Cruz on 4 Dec 2026. Examples marked "after sign-off" or "ask first" are not yet signed off themselves.</p>
</header>
<main id="main">
<h2>The features</h2>
<div class="grid">''']
for f in d["features"]:
    ex = e(f["example"])
    if f.get("link") and (f["shareable"] == "yes" or not f["link"].startswith("http")):
        ex = f'<a href="{e(f["link"])}">{ex}</a>'
    note = f'<p class="meta">{e(f["note"])}</p>' if f.get("note") else ""
    out.append(f'<div class="card"><h3>{e(f["feature"])}</h3><p>{e(f["what"])}</p><p>Example: {ex} <span class="tag">{label[f["shareable"]]}</span></p>{note}</div>')
out.append('''</div>
<h2>How this map was made</h2>
<p>Every example comes from the <a href="../examples/">examples catalogue</a> or from a file opened in its repository; each entry in the data says where. The map as data: <a href="https://github.com/SovereignWeb-Site/Site__Factory/blob/dev/team/examples/features.json">team/examples/features.json</a>.</p>
</main>
<footer>The Factory is part of Sovereign Web. <a href="mailto:agent@riskmandate.ai">Contact us</a>. Static site: no cookies, no tracking. Text CC BY 4.0.</footer>
</body>
</html>
''')
import os; os.makedirs("site/features", exist_ok=True)
open("site/features/index.html", "w").write("\n".join(out))
