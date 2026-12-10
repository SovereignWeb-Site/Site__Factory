# Builds site/examples/days/ (one page per day: level 2 then level 1) from team/examples/made/*.md and harvest/*.json.
# From the repository root: python3 team/examples/build_days.py
import glob, html, json, os, re
e = html.escape

# Agent identifiers not in keys/*.json or team/site/known-agents.txt become "an agent" (tools/check.mjs rule, conductor gen 4, 5 Dec 12:42Z).
def _known():
    k = set()
    for f in glob.glob("keys/*.json"):
        try: k.add(json.load(open(f))["agent"].lower())
        except Exception: pass
    if os.path.exists("team/site/known-agents.txt"):
        k |= {l.strip().lower() for l in open("team/site/known-agents.txt") if l.strip() and not l.startswith("#")}
    return k
KNOWN = _known()
_ID = re.compile(r"(?<![\w.@/-])([A-Za-z0-9][\w.-]*@[A-Za-z][\w-]*(?:\.[A-Za-z][\w-]*)*)")
_TLD = re.compile(r"\.(ai|com|org|net|io|site|uk|pt|dev|app|co|eu|info)$", re.I)
def agents(t):
    def f(m):
        i = m.group(1).rstrip("."); lo = i.lower()
        if _TLD.search(i) or lo in KNOWN or re.sub(r"-\d+@", "@", lo) in KNOWN: return m.group(0)
        return "an agent"
    return _ID.sub(f, t)
def md(text):  # small Markdown subset: headings, bullets, bold, code, paragraphs
    out, inlist = [], False
    for line in text.splitlines():
        s = e(line)
        s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s); s = re.sub(r"`(.+?)`", r"<code>\1</code>", s)
        if line.startswith("- "):
            if not inlist: out.append("<ul>"); inlist = True
            out.append(f"<li>{s[2:]}</li>"); continue
        if inlist: out.append("</ul>"); inlist = False
        if line.startswith("## "): out.append(f"<h3>{s[3:]}</h3>")
        elif line.startswith("# "): continue
        elif line.strip(): out.append(f"<p>{s}</p>")
    if inlist: out.append("</ul>")
    return "\n".join(out)
def page(title, desc, url, body, depth):
    up = "../" * depth
    return f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="https://sovereignweb-site.github.io/Site__Factory/{url}">
<meta property="og:image" content="https://sovereignweb-site.github.io/Site__Factory/assets/card.svg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Factory: services made by agents. Beta. Every delivery is a vault.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="https://sovereignweb-site.github.io/Site__Factory/assets/card.svg">
<link rel="stylesheet" href="{up}assets/site.css">
<style>.wait{{border:2px solid var(--accent);border-radius:8px;padding:10px 14px}}.meta{{color:var(--muted);font-size:.85rem}}table{{border-collapse:collapse;font-size:.85rem;width:100%}}td,th{{border-bottom:1px solid var(--line);padding:4px 6px;text-align:left;vertical-align:top}}.tbl{{overflow-x:auto}}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<nav aria-label="Site">
<a href="{up}">Home</a>
<a href="{up}services/">Services</a>
<a href="{up}how-it-works/">How it works</a>
<a href="{up}requests/">Requests</a>
<a href="{up}pipeline/">Pipeline</a>
<a href="{up}examples/">Examples</a>
</nav>
<header>
<span class="beta">BETA</span>
{body[0]}
<p class="wait"><strong>Draft, awaiting Dinis's sign-off.</strong> Made by an agent from the estate's open repositories; nothing priced, nobody named without consent.</p>
</header>
<main id="main">
{body[1]}
</main>
<footer>The Factory is part of Sovereign Web. <a href="mailto:agent@riskmandate.ai">Contact us</a>. Static site: no cookies, no tracking. Text CC BY 4.0.</footer>
</body>
</html>
'''
days = sorted({os.path.basename(p)[:-3] for p in glob.glob("team/examples/made/*.md")} | {os.path.basename(p)[:-5] for p in glob.glob("team/examples/harvest/*.json")}, reverse=True)
for d in days:
    made = open(f"team/examples/made/{d}.md").read() if os.path.exists(f"team/examples/made/{d}.md") else ""
    h = json.load(open(f"team/examples/harvest/{d}.json")) if os.path.exists(f"team/examples/harvest/{d}.json") else None
    parts = ['<h2>Made today</h2>', md(made) if made else "<p>No level 2 note for this day yet.</p>", '<h2>Everything</h2>']
    if h:
        parts.append(f'<p>{len(h["repos"])} repositories, {h["total_commits"]} commits. {e(h["how"])}.</p><div class="tbl"><table><thead><tr><th>Repository</th><th>Commits</th><th>Last subject</th></tr></thead><tbody>')
        for r in h["repos"]:
            name = e(r["repo"]); last = e(agents(r["log"][-1]["subject"])) if r["log"] else ""
            if "/" in r["repo"]: name = f'<a href="https://github.com/{name}">{name}</a>'
            parts.append(f"<tr><td>{name}</td><td>{r['commits']}</td><td>{last}</td></tr>")
        parts.append("</tbody></table></div>")
    else:
        parts.append("<p>No level 1 harvest for this day yet.</p>")
    os.makedirs(f"site/examples/days/{d}", exist_ok=True)
    open(f"site/examples/days/{d}/index.html", "w").write(page(f"Made on {d}", f"What Sovereign Web's agents made on {d}: the pieces, then every commit.", f"examples/days/{d}/", (f"<h1>Made on {d}</h1>", "\n".join(parts)), 3))
items = "".join(f'<li><a href="{d}/">{d}</a></li>' for d in days)
open("site/examples/days/index.html", "w").write(page("Made each day", "What Sovereign Web's agents made, day by day.", "examples/days/", ("<h1>Made each day</h1>", f'<h2>Days</h2><ul>{items}</ul><p>Three levels: everything (every commit), made today (what was made, checked), and <a href="../">released examples</a>. How: <a href="https://github.com/SovereignWeb-Site/Site__Factory/blob/dev/team/examples/levels.md">levels.md</a>.</p>'), 2))
print(days)
