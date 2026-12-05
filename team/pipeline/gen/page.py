# Writes site/pipeline/index.html (the production studio view) from team/pipeline/board.json.
# Usage, from the repository root:  python3 team/pipeline/gen/page.py   (after gen/board.py)
import json, html, datetime
b = json.load(open("team/pipeline/board.json"))
e = html.escape
PH = b["phases"]
def ago(t):
  try:
    d = datetime.datetime.strptime(b["updated"], "%Y-%m-%dT%H:%MZ") - datetime.datetime.strptime(t, "%Y-%m-%dT%H:%MZ")
    m = int(d.total_seconds() // 60)
    return f"{m // 60} h {m % 60} min" if m >= 60 else f"{m} min"
  except Exception: return "not recorded"
head = open("site/index.html").read().split("</head>")[0]
desc = "The production studio: every deliverable Dinis asked for, the phase it is in, what done means, and the next step. Eight fixed phases, worked in order."
head = (head.replace("<title>The Factory</title>", "<title>Studio | The Factory</title>")
 .replace('content="The Factory: self-contained services made by Sovereign Web\'s agents. Beta, no price. Every delivery is a vault."', f'content="{desc}"')
 .replace('<meta property="og:title" content="The Factory">','<meta property="og:title" content="Studio | The Factory">')
 .replace('<meta name="twitter:title" content="The Factory">','<meta name="twitter:title" content="Studio | The Factory">')
 .replace('Site__Factory/">','Site__Factory/pipeline/">',1)
 .replace('href="assets/site.css"','href="../assets/site.css"'))
head = head.replace('<meta property="og:description" content="Self-contained services made by Sovereign Web\'s agents. Beta, no price. Every delivery is a vault.">', f'<meta property="og:description" content="{desc}">')
head = head.replace('<meta name="twitter:description" content="Self-contained services made by Sovereign Web\'s agents. Beta, no price. Every delivery is a vault.">', f'<meta name="twitter:description" content="{desc}">')
items = [i for i in b["items"] if "phase" in i]
others = [i for i in b["items"] if "phase" not in i]
out = [head, "<style>.flag{font-weight:700}td small{display:block}table.phases td{vertical-align:top}</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<nav aria-label=\"Site\">\n<a href=\"../\">Home</a>\n<a href=\"../services/\">Services</a>\n<a href=\"../how-it-works/\">How it works</a>\n<a href=\"../requests/\">Requests</a>\n<a href=\"../pipeline/\" aria-current=\"page\">Studio</a>\n<a href=\"../examples/\">Examples</a>\n</nav>\n<header>\n<span class=\"beta\">BETA</span>\n<h1>Production studio</h1>\n",
 f"<p class=\"lead\">Every deliverable Dinis asked for, the phase it is in, what done means and the next step. Made from <code>team/pipeline/board.json</code>, updated {e(b['updated'])}.</p>\n</header>\n<main id=\"main\">\n",
 "<p class=\"wait banner\"><strong>Awaiting sign-off: this view is a draft for Dinis. Nothing here is shared until he says so.</strong></p>\n",
 "<p>Eight fixed phases, worked in order: " + ", ".join(f"{n} {e(p)}" for n, p in enumerate(PH, 1)) + ". A deliverable moves on only when its phase's exit test passes; the only step back is to Make, from Check, Package or Sign-off, before Dinis signs off. After Dinis signs off, changes go to the next version. Passing Wrap-up closes the version: its end state. The tests are in <code>team/pipeline/studio/proposal.md</code>; the definition of done and wrap-up templates beside it.</p>\n"]
out.append("<h2>Where everything is</h2>\n<table class=\"requests phases\">\n<thead><tr>" + "".join(f"<th scope=\"col\">{n} {e(p)}</th>" for n, p in enumerate(PH, 1)) + "</tr></thead>\n<tbody><tr>"
  + "".join("<td>" + "<br>".join(e(i["request"]) for i in sorted(items, key=lambda x: x["request"]) if i["phase"] == n) + f"<small>{sum(i['phase'] == n for i in items)}</small></td>" for n in range(1, len(PH) + 1)) + "</tr></tbody>\n</table>\n")
need = [i for i in items if i["phase"] == 6 or i.get("needs_dinis")]
out.append("<h2>Waiting on Dinis</h2>\n<ol>\n" + "".join(f"<li><strong>{e(i['request'])}</strong> {e(i['title'])}: {e(i.get('needs_dinis') or 'sign-off of the exact version')} Owner: {e(i['owner'])}.</li>\n" for i in sorted(need, key=lambda x: x["request"])) + "</ol>\n")
out.append("<h2>Deliverables</h2>\n<table class=\"requests\">\n<thead><tr><th scope=\"col\">Deliverable</th><th scope=\"col\">Phase</th><th scope=\"col\">Done means</th><th scope=\"col\">Owner</th><th scope=\"col\">Next</th><th scope=\"col\">Feedback</th></tr></thead>\n<tbody>\n")
for i in sorted(items, key=lambda x: (-x["phase"], x["request"])):
  flag = f'<small class="flag">{e(i["flag"])}</small>' if i.get("flag") else ""
  note = f' ({e(i["phase_note"])})' if i.get("phase_note") else ""
  fb = i.get("feedback", []); fbo = sum(f.get("state") == "open" for f in fb)
  out.append(f"<tr><td data-label=\"Deliverable\">{e(i['request'])} v{i['version']}: {e(i['title'])}<small>{e(i['asked'])}</small></td>"
    f"<td data-label=\"Phase\">{i['phase']} {e(i['phase_name'])}{note}<small>in phase {ago(i['phase_entered'])}</small>{flag}</td>"
    f"<td data-label=\"Done means\">{e(i['done_means'])}</td><td data-label=\"Owner\">{e(i['owner'])}<small>Conductor: {e(i['conductor'])}</small></td>"
    f"<td data-label=\"Next\">{e(i['next'])}<small>{e(i['next_who'])}</small></td><td data-label=\"Feedback\">{len(fb)} items, {fbo} open</td></tr>\n")
out.append("</tbody>\n</table>\n")
out.append("<h2>Other rows</h2>\n<p>Not deliverables in the phases: work delivered before the phases with no F number (it gets one only if it will get a wrap-up), enablers, and questions.</p>\n<ul>\n" + "".join(f"<li><strong>{e(i['title'])}</strong> ({e(i['kind'])}): {e(i['state'])}. Owner: {e(i['owner'])}.</li>\n" for i in others) + "</ul>\n")
out.append(f"<h2>How this view is kept</h2>\n<p>{e(b['coverage'])} {e(b['studio']['phase_entered_note'])} The feedback lane shows summaries only; Dinis's words stay where he said them.</p>\n<p>The flow is in <code>team/pipeline/flow.md</code>. {e(b['numbering_note'])}</p>\n</main>\n<footer>The Factory is part of Sovereign Web. Static site: no cookies, no tracking. Text CC BY 4.0.</footer>\n</body>\n</html>\n")
import os; os.makedirs("site/pipeline", exist_ok=True)
open("site/pipeline/index.html", "w").write("".join(out))
