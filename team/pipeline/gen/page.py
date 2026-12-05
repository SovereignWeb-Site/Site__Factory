import json, html
b = json.load(open("team/pipeline/board.json"))
e = html.escape
head = open("site/index.html").read().split("</head>")[0]
desc = "Everything Dinis asked for that has not yet reached him as a packaged delivery: who owns it, what is missing, and the next step."
head = (head.replace("<title>The Factory</title>", "<title>Pipeline | The Factory</title>")
 .replace('content="The Factory: self-contained services made by Sovereign Web\'s agents. Beta, no price. Every delivery is a vault."', f'content="{desc}"')
 .replace('<meta property="og:title" content="The Factory">','<meta property="og:title" content="Pipeline | The Factory">')
 .replace('<meta name="twitter:title" content="The Factory">','<meta name="twitter:title" content="Pipeline | The Factory">')
 .replace('Site__Factory/">','Site__Factory/pipeline/">',1)
 .replace('href="assets/site.css"','href="../assets/site.css"'))
head = head.replace('<meta property="og:description" content="Self-contained services made by Sovereign Web\'s agents. Beta, no price. Every delivery is a vault.">', f'<meta property="og:description" content="{desc}">')
head = head.replace('<meta name="twitter:description" content="Self-contained services made by Sovereign Web\'s agents. Beta, no price. Every delivery is a vault.">', f'<meta name="twitter:description" content="{desc}">')
groups = ["videos and music","PDFs","sites","other"]
out = [head, "<style>.crack{font-weight:700}td small{display:block}</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<nav aria-label=\"Site\">\n<a href=\"../\">Home</a>\n<a href=\"../services/\">Services</a>\n<a href=\"../how-it-works/\">How it works</a>\n<a href=\"../requests/\">Requests</a>\n<a href=\"../pipeline/\" aria-current=\"page\">Pipeline</a>\n<a href=\"../examples/\">Examples</a>\n</nav>\n<header>\n<span class=\"beta\">BETA</span>\n<h1>Pipeline</h1>\n",
 f"<p class=\"lead\">Everything Dinis asked for that has not yet reached him as a packaged delivery, with the session that owns it and the next step. Made from <code>team/pipeline/board.json</code>, updated {e(b['updated'])}.</p>\n</header>\n<main id=\"main\">\n",
 "<p class=\"wait banner\"><strong>Awaiting sign-off: this board is a draft for Dinis. Nothing here is shared until he says so.</strong></p>\n",
 f"<p>States: {e(', '.join(b['states']))}. <span class=\"crack\">Falls into the cracks</span> means {e(b['cracks_means'])}.</p>\n"]
need = [i for i in b["items"] if i.get("needs_dinis")]
out.append("<h2>Waiting on Dinis</h2>\n<ol>\n" + "".join(f"<li><strong>{e(i['title'])}</strong>: {e(i['needs_dinis'])} Owner: {e(i['owner'])}.</li>\n" for i in need) + "</ol>\n")
for g in groups:
  rows = [i for i in b["items"] if i["group"]==g]
  out.append(f"<h2>{e(g[0].upper()+g[1:])}</h2>\n<table class=\"requests\">\n<thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Asked</th><th scope=\"col\">Owner</th><th scope=\"col\">State</th><th scope=\"col\">Missing</th><th scope=\"col\">Next</th></tr></thead>\n<tbody>\n")
  for i in rows:
    crack = ' <span class="crack">falls into the cracks</span>' if i["cracks"] else ""
    req = f" ({e(i['request'])})" if i["request"] else ""
    out.append(f"<tr><td data-label=\"Item\">{e(i['title'])}{req}</td><td data-label=\"Asked\">{e(i['asked'])}<small>{e(i['asked_by'])}; {e(i['source'])}</small></td>"
      f"<td data-label=\"Owner\">{e(i['owner'])}<small>Conductor: {e(i['conductor'])}</small></td>"
      f"<td data-label=\"State\"><span class=\"state\">{e(i['state'])}</span>{crack}</td><td data-label=\"Missing\">{e(i['missing'])}</td><td data-label=\"Next\">{e(i['next'])}<small>{e(i['next_who'])}</small></td></tr>\n")
  out.append("</tbody>\n</table>\n")
out.append(f"<h2>How this board is kept</h2>\n<p>{e(b['coverage'])}</p>\n<p>The flow from ask to delivery is in <code>team/pipeline/flow.md</code>. {e(b['numbering_note'])}</p>\n</main>\n<footer>The Factory is part of Sovereign Web. Static site: no cookies, no tracking. Text CC BY 4.0.</footer>\n</body>\n</html>\n")
import os; os.makedirs("site/pipeline", exist_ok=True)
open("site/pipeline/index.html","w").write("".join(out))
