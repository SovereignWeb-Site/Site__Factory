# Builds site/examples/index.html from team/examples/catalogue.json. Run from the repository root: python3 team/examples/build.py
import json, html
c = json.load(open("team/examples/catalogue.json"))
e = html.escape
label = {"yes": "Shareable as is", "needs consent": "Needs consent", "after sign-off": "After Dinis's sign-off",
         "check": "Ask first", "not found yet": "Originals not found yet"}
order = ["site", "pdf", "infographic", "video", "music", "agent visualisation"]
names = {"site": "Sites", "pdf": "PDFs", "infographic": "Infographics", "video": "Videos and films", "music": "Music",
         "agent visualisation": "Seeing the agents"}
start = {"PrompTugal.news": "A news site run by an AI agent with a human operator. Open the home page and read a story.",
         "PrompTugal.news showreel": "A 75 to 90 second film with four AI presenters in Portuguese, English subtitles.",
         "The history of Agile": "A history where every claim links to its source. Pick a year and follow a link.",
         "Padel coach template": "A coach's own site, made with AI models for a fictional coach. Scroll the home page."}
desc = "Real things Sovereign Web's agents have made: sites, PDFs, infographics, films, music and views of the agents at work. Draft, beta."
def link(i):
    if i["link"] and i["link"].startswith("https://sovereignweb-site.github.io/Site__Factory/"):
        return "../" + i["link"].split("/Site__Factory/", 1)[1]
    return i["link"]
def small(i):
    m = []
    if i.get("repo"):
        m.append(f'<a href="https://github.com/{e(i["repo"])}/commit/{e(i["commit"])}">{e(i["repo"].split("/")[1])} {e(i["commit"])}</a>')
    if i.get("note"): m.append(e(i["note"]))
    return f'<p class="meta">{" ".join(m)}</p>' if m else ""
items = c["items"]
openable = [i for i in items if i["shareable"] != "needs consent" and i["kind"] != "pack"]
held = [i for i in items if i["shareable"] == "needs consent" or i["kind"] == "pack"]
out = [f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Examples: what the agents have made</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="Examples: what the agents have made">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://sovereignweb-site.github.io/Site__Factory/examples/">
<meta property="og:image" content="https://sovereignweb-site.github.io/Site__Factory/assets/card.svg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Factory: services made by agents. Beta. Every delivery is a vault.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Examples: what the agents have made">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="https://sovereignweb-site.github.io/Site__Factory/assets/card.svg">
<link rel="stylesheet" href="../assets/site.css">
<style>
.wait{{border:2px solid var(--accent);border-radius:8px;padding:10px 14px}}.tag{{font-size:.8rem;border:1px solid var(--line);border-radius:999px;padding:1px 8px;white-space:nowrap}}
.meta{{color:var(--muted);font-size:.8rem}}section{{margin-bottom:28px}}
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
<a href="./" aria-current="page">Examples</a>
</nav>
<header>
<span class="beta">BETA</span>
<h1>Examples: what the agents have made</h1>
<p class="lead">Real deliverables from Sovereign Web's estate, made by its agents with Dinis Cruz. All beta, no price.</p>
<p class="wait"><strong>Draft, awaiting Dinis's sign-off.</strong> Checked {c["checked_at"][:16].replace("T", " ")}Z, revised {c["revised_at"][11:16]}Z.</p>
</header>
<main id="main">
<section><h2>Start here</h2>
<div class="grid">''']
for t in c["start_here"]:
    i = next(x for x in items if x["title"] == t)
    out.append(f'<div class="card"><h3><a href="{e(link(i))}">{e(t)}</a></h3><p>{e(start[t])}</p></div>')
out.append('</div></section>')
for k in order:
    its = [i for i in openable if i["kind"] == k]
    if not its: continue
    out.append(f'<section><h2>{names[k]}</h2>\n<div class="grid">')
    for i in its:
        t = e(i["title"])
        if link(i) and not (i["shareable"] == "check" and "did not answer" in (i.get("note") or "").lower()):
            t = f'<a href="{e(link(i))}">{t}</a>'
        out.append(f'<div class="card"><h3>{t}</h3><p>{e(i["what"])}</p><p><span class="tag">{label[i["shareable"]]}</span></p>{small(i)}</div>')
    out.append('</div></section>')
nc = sum(1 for i in held if i["shareable"] == "needs consent")
out.append(f'''<section><h2>Not shown yet</h2>
<p>{nc} more made for real people or clients (coaches' sites, a tutor's site, a market demo, a heritage film, a padel film and the padel hub) wait for their consent to be shown. One pack made for a design partner (F-0004) is not shown because its originals have not been found yet.</p>
</section>
<section><h2>How this list was made</h2>
<p>Each item was opened: its repository cloned and read (README, domain, latest commit) and its public link fetched. Descriptions come from each repository's own README. Nothing here is estimated. The list as data: <a href="https://github.com/SovereignWeb-Site/Site__Factory/blob/dev/team/examples/catalogue.json">team/examples/catalogue.json</a>. Request F-0005.</p>
</section>
</main>
</body>
</html>
''')
open("site/examples/index.html", "w").write("\n".join(out))
