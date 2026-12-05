#!/usr/bin/env python3
"""Rebuild the F-0002 delivery page (site/deliveries/F-0002/index.html and img/) from this vault.

Usage: python3 build_page.py   (from any directory). Standard library only.
Reads: final/, prompts/, usage.json, flow.md, replicate.md, ../status.json. Copies final/*.svg|jpg|png to img/.
"""
import html, json, os, re, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(ROOT, 'site', 'deliveries', 'F-0002')
BASE = "https://sovereignweb-site.github.io/Site__Factory/deliveries/F-0002/"
E = lambda s: html.escape(s, quote=True)
R = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read()

# id, title, final prompt shown, note on earlier prompts
ITEMS = [
    ("1-services", "What the Factory is, and its seven beta services", "1-services", ""),
    ("2-workflow", "How a request flows: the eight phases", "2-workflow-8b",
     "The GPT image was made from prompts/2-workflow-8.txt, the same prompt without the arrow sentence. The first Gemini image from it drew a wrong arrow and was rejected. The six-step versions of 4 Dec are kept below, marked superseded."),
    ("3-vault", "What a delivery (a vault) contains", "3-vault", ""),
]


def svg_desc(k):
    return re.search(r'<desc id="d">(.*?)</desc>', R(f'final/{k}.svg'), re.S).group(1)


def main():
    os.makedirs(os.path.join(OUT, 'img', 'superseded'), exist_ok=True)
    for sub in ('', 'superseded'):
        src = os.path.join(HERE, 'final', sub)
        for f in os.listdir(src):
            if f.endswith(('.svg', '.jpg', '.png')):
                shutil.copy(os.path.join(src, f), os.path.join(OUT, 'img', sub, f))
    st = json.load(open(os.path.join(HERE, '..', 'status.json')))
    u = json.load(open(os.path.join(HERE, 'usage.json')))
    signed = os.path.exists(os.path.join(HERE, '..', 'sign-off.json'))
    status = (f"Studio phase {st['phase']} of 8, {st['phase_name']}, version {st['version']}. "
              + ("Signed off." if signed else "Awaiting Dinis's sign-off. Not delivered until he says yes."))

    figs = ""
    for k, t, p, note in ITEMS:
        figs += f'''<section><h3>{E(t)}</h3>
<figure><img src="img/{k}.svg" alt="{E(svg_desc(k))}" width="1600" height="900" style="width:100%;height:auto"><figcaption>Hand-written SVG: real text, light and dark. <a href="img/{k}.svg">Open</a>.</figcaption></figure>
<div class="pair">
<figure><img src="img/{k}__gemini-3-pro-image-preview.jpg" alt="Model-made version of: {E(t)}. The text matches the prompt below." loading="lazy" width="1376" height="768"><figcaption>Made by AI (google/gemini-3-pro-image-preview). Final, 16:9.</figcaption></figure>
<figure><img src="img/{k}__gpt-5.4-image-2.png" alt="Second model-made version of: {E(t)}. The text matches the prompt below." loading="lazy" width="1024" height="1024"><figcaption>Made by AI (openai/gpt-5.4-image-2). Alternative, square.</figcaption></figure>
</div>
<details><summary>Prompt, verbatim ({p}.txt)</summary><pre>{E(R(f"prompts/{p}.txt"))}</pre></details>
'''
        if note:
            figs += f'<p>{E(note)}</p>\n'
        if k == "2-workflow":
            figs += '''<details><summary>Superseded: the six-step versions of 4 Dec</summary>
<p>Correct when made, when the site listed six steps. Kept as a record.</p>
<div class="pair">
<figure><img src="img/superseded/2-workflow-six-steps.svg" alt="Superseded: six steps, Request, Scope, Make, Check, Deliver, Publish." loading="lazy" width="1600" height="900"><figcaption>Hand-written SVG (superseded)</figcaption></figure>
<figure><img src="img/superseded/2-workflow-six-steps__gemini-3-pro-image-preview.jpg" alt="Superseded model image: six steps." loading="lazy" width="1376" height="768"><figcaption>Made by AI (google/gemini-3-pro-image-preview). Superseded.</figcaption></figure>
<figure><img src="img/superseded/2-workflow-six-steps__gpt-5.4-image-2.png" alt="Superseded model image: six steps." loading="lazy" width="1024" height="1024"><figcaption>Made by AI (openai/gpt-5.4-image-2). Superseded.</figcaption></figure>
</div>
<details><summary>Prompt, verbatim (2-workflow.txt)</summary><pre>''' + E(R("prompts/2-workflow.txt")) + '''</pre></details>
</details>
'''
        figs += '</section>\n'

    def verdict(r):
        if r['verdict'] == 'accepted':
            return 'accepted'
        return E(r['verdict'] + ': ' + r['note'].split(':', 1)[-1].strip().split('.')[0])
    rows = "".join(f"<tr><td>{E(r['prompt'])}</td><td>{E(r['model'])}</td><td>{r['images']}</td><td>{r['prompt_tokens']} / {r['completion_tokens']}</td><td>{r['cost_usd']}</td><td>{verdict(r)}</td></tr>" for r in u['runs'])
    n_img = sum(r['images'] for r in u['runs'])
    title = "F-0002: infographics about the Factory"
    desc = "The Factory's first delivery: three infographics about the Factory, its eight-phase workflow and what a vault contains, with every prompt, model and step. Beta."
    page = f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:url" content="{BASE}">
<meta property="og:image" content="{BASE}img/1-services__gemini-3-pro-image-preview.jpg">
<meta property="og:image:width" content="1376">
<meta property="og:image:height" content="768">
<meta property="og:image:alt" content="The Factory, beta: seven services made by Sovereign Web's agents.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{E(desc)}">
<meta name="twitter:image" content="{BASE}img/1-services__gemini-3-pro-image-preview.jpg">
<link rel="stylesheet" href="../../assets/site.css">
<style>
.pair{{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}}figure{{margin:14px 0}}figure img{{max-width:100%;height:auto;border:1px solid var(--line);border-radius:8px;display:block}}
figcaption{{color:var(--muted);font-size:.9rem;margin-top:4px}}pre{{white-space:pre-wrap;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:12px;font-size:.85rem;overflow-x:auto}}
.wait{{border:2px solid var(--accent);border-radius:8px;padding:10px 14px}}.tbl{{overflow-x:auto}}table{{border-collapse:collapse;font-size:.9rem;width:100%}}td,th{{border-bottom:1px solid var(--line);padding:5px 8px;text-align:left}}
section{{margin-bottom:28px}}
</style>
</head>
<body>
<header>
<span class="beta">BETA</span>
<p><a href="../../">The Factory</a> / Deliveries / F-0002</p>
<h1>Infographics about the Factory</h1>
<p class="lead">Request F-0002, the Factory's first service delivery: three infographics that explain what the Factory is, how a request flows, and what a delivery contains. Made with image models through OpenRouter, plus a hand-written SVG of each.</p>
<p class="wait"><strong>Status: {E(status)}</strong></p>
</header>
<main>
<h2>The infographics</h2>
<p>Each has a hand-written SVG (readable text, works in light and dark, screen-reader title and description) and two model-made images. Model images can misspell text, so every one was checked by eye for spelling and facts.</p>
{figs}

<h2>The request</h2>
<p>Asked by Dinis Cruz on 4 Dec 2026, about 11:57Z, as part of setting up the Factory: its first service delivery, infographics about the Factory itself, made with image models through OpenRouter. The request is recorded in the Factory's repository at <code>requests/F-0002/request.json</code>. Content comes only from the Factory's README, its requests README and its home page, and for one line of the workflow from the studio's agreed rules.</p>


<h2>How it was made</h2>
<p>Each infographic was written twice: by hand as SVG, and by image models through OpenRouter from a prompt that gives every word to use. <code>delivery/make.py</code> calls the models (the key is read from the environment only); <code>delivery/label.py</code> stamps the "Made by AI" label on the final copies, leaving the originals in <code>outputs/</code>; <code>delivery/build_page.py</code> builds this page from the vault. The agent's own work was done in its Claude session, linked in the flow below.</p>
<h3>Models, tokens and cost</h3>
<p>As OpenRouter reports it in each response's usage field ({len(u['runs'])} runs, {n_img} images). No parameters beyond the model, the prompt and <code>modalities: ["image","text"]</code>.</p>
<div class="tbl"><table><thead><tr><th>Prompt</th><th>Model</th><th>Images</th><th>Tokens in / out</th><th>Cost (USD)</th><th>Verdict</th></tr></thead><tbody>{rows}</tbody></table></div>
<p>Total charged: US${u['total_cost_usd']:.4f}. This is what the delivery cost to make in model calls, not a price.</p>


<h2>The flow</h2>
<pre>{E(R("flow.md"))}</pre>


<h2>How to replicate</h2>
<pre>{E(R("replicate.md"))}</pre>


<h2>Checks</h2>
<p>Every image returned was checked by eye. None had a spelling error. One was rejected for a wrong fact: a Gemini image of the eight phases drew an arrow from Check to Wrap-up; a clearer prompt gave a correct one. openai/gpt-5.4-image-2 made square images although 16:9 was asked for, so its versions are kept as alternatives. openai/gpt-5-image returned no image (finish reason "error") on all six attempts; those runs are rejected and kept in the vault. The six-step workflow images of 4 Dec are superseded, not wrong when made. Details in <code>delivery/checks.md</code>.</p>


<h2>State and sign-off</h2>
<p>{E(status)} Sign-off is recorded in <code>requests/F-0002/sign-off.json</code> when Dinis says yes; until then this page carries the banner at the top. The phase history is in <code>requests/F-0002/status.json</code>, the review in <code>requests/F-0002/review/critic.md</code>.</p>

<h2>The vault</h2>
<p>Everything is kept in the Factory's repository under <code>requests/F-0002/</code>: the request, scope, status, definition of done, and <code>delivery/</code> with the scripts (make.py, label.py, build_page.py), the prompts, every output including rejected and superseded ones, usage.json, checks.md, flow.md and replicate.md.</p>
</main>
<footer>The Factory is part of Sovereign Web. <a href="mailto:agent@riskmandate.ai">Contact us</a>. Static site: no cookies, no tracking. Text CC BY 4.0.</footer>
</body>
</html>
'''
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(page)
    print("wrote", os.path.relpath(os.path.join(OUT, 'index.html'), ROOT))


if __name__ == '__main__':
    main()
