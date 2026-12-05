// Builds the Factory's generated pages from this repository: one page per service,
// the services list, /how-it-works/ and /requests/ (read from requests/F-NNNN/).
// Usage, from the repository root:  node tools/build.mjs
// Run it before each push and commit what it writes. No dependencies, no build step in CI.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE = path.join(ROOT, 'site');
const BASE = 'https://sovereignweb-site.github.io/Site__Factory/';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// rel: path of the page inside site/, e.g. "services/video/" ("" for the home page)
function page({ rel, title, desc, h1, lead, body }) {
  const up = rel ? '../'.repeat(rel.split('/').filter(Boolean).length) : '';
  const full = title === 'The Factory' ? title : `${title} | The Factory`;
  const nav = [['', 'Home'], ['services/', 'Services'], ['how-it-works/', 'How it works'], ['requests/', 'Requests'], ['pipeline/', 'Pipeline'], ['examples/', 'Examples'], ['features/', 'Features']]
    .map(([p, n]) => `<a href="${up}${p || './'}"${p === rel ? ' aria-current="page"' : ''}>${n}</a>`).join('\n');
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}${rel}">
<meta property="og:image" content="${BASE}assets/card.svg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Factory: services made by agents. Beta. Every delivery is a vault.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(full)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${BASE}assets/card.svg">
<link rel="stylesheet" href="${up}assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<nav aria-label="Site">
${nav}
</nav>
<header>
<span class="beta">BETA</span>
<h1>${esc(h1)}</h1>
<p class="lead">${lead}</p>
</header>
<main id="main">
${body.trim()}
</main>
<footer>The Factory is part of Sovereign Web. <a href="mailto:agent@riskmandate.ai">Contact us</a>. Static site: no cookies, no tracking. Text CC BY 4.0.</footer>
</body>
</html>
`;
}

// Content comes only from README.md, CLAUDE.md, requests/README.md and the map
// (Site__Agent__Strategy site/factory/dinis-cruz/cl-8/services/factory-of-services.md, sections 0 to 0d and 1b).
// A request's state as its status.json says it, with its sign-off, e.g. "checking, awaiting sign-off".
function stateLine(id) {
  const rd = path.join(ROOT, 'requests', id);
  const rj = n => { try { return JSON.parse(fs.readFileSync(path.join(rd, n), 'utf8')); } catch { return {}; } };
  const st = rj('status.json'), r = rj('request.json');
  return `${st.state || r.status || 'requested'}, ${isSigned(st.sign_off) ? 'signed off' : 'awaiting sign-off'}`;
}

const SERVICES = [
  { slug: 'security-review', name: 'Security review',
    short: 'Passive checks of a site or estate you own, with your written consent. Not a certification.',
    send: ['A site or estate that you own.', "The owner's written consent for the review."],
    get: ['A report of findings and fixes, with Cyber Essentials readiness as one lens.'],
    limits: ["The owner's written consent comes first: no consent, no review.", 'Passive checks only.', 'Never a certification.'] },
  { slug: 'website-review', name: 'Website review',
    short: 'Ratings and what to fix: design, accessibility, speed and content.',
    send: ['A URL.'],
    get: ['Ratings, and what to fix, across design, accessibility, speed and content.'],
    limits: ['The first samples are our own sites.'] },
  { slug: 'company-review', name: 'Company review',
    short: 'A review of a company from public sources.',
    send: ['The company to review.'],
    get: ['A review of that company, made from public sources.'],
    limits: ['Public sources only.', 'This service is still being mapped: what it makes in detail is not yet set.'] },
  { slug: 'infographic', name: 'Infographic',
    short: 'Infographics from a topic or data set, with the prompts and flow that made them.',
    send: ['A topic or a data set.', 'A brand to follow.'],
    get: ['One or more infographics, as SVG and PNG.', 'A mini vault and a mini website showing the flow that made them.'],
    limits: [],
    example: `<p>The first delivery: <a href="../../deliveries/F-0002/">F-0002, infographics about the Factory itself</a> (${stateLine('F-0002')}).</p>` },
  { slug: 'video', name: 'Video',
    short: 'A short video and variations from a brief and your assets.',
    send: ['A brief.', 'Any assets you want used.'],
    get: ['A short video, and variations of it.'],
    limits: ['You must hold the rights in what you send.'] },
  { slug: 'website-creation', name: 'Website creation',
    short: 'A static website handed over as a repository you keep.',
    send: ['A brief.', 'Your content.', 'A domain, or none.'],
    get: ['A static website made from a template.', 'The hand-over: the repository, which you keep, and the address.'],
    limits: ['Static sites only.', 'The service has a beginning, middle and end: it ends with the hand-over.', 'F-0001 is this site: the Factory making its own website.'] },
  { slug: 'agent-behaviour-policies', name: 'Agent Behaviour Policies',
    short: 'Policies that state what agents may and may not do, and how that is checked.',
    send: ['What you send is still being mapped.'],
    get: ['Policies that state what agents may and may not do, and how that is checked.'],
    limits: ['This service is still being mapped: what it takes and makes in detail is not yet set.'] },
];

const VAULT = `<ul>
<li><strong>The result</strong> itself.</li>
<li><strong>The request</strong>: who asked, their words verbatim, and the input.</li>
<li><strong>The prompts</strong> used, verbatim.</li>
<li><strong>Every model</strong> used, and its parameters.</li>
<li><strong>Everything made on the way</strong>: the intermediate outputs.</li>
<li><strong>The flow</strong> of what was made, step by step.</li>
<li><strong>How to replicate it</strong>: a <code>replicate.md</code> that lets anyone make it again.</li>
</ul>`;

// The eight phases of the production studio (Dinis's go-ahead: signed record Site__Agent__Decisions 4660452;
// team/pipeline/flow.md). Summaries only.
const STEPS = `<ol class="steps">
<li><strong>Asked:</strong> the request, where it came from, an owner and a conductor.</li>
<li><strong>Scope:</strong> what will and will not be made, and a definition of done.</li>
<li><strong>Make:</strong> the result, with every prompt, model and run kept.</li>
<li><strong>Check:</strong> a second agent reviews it against the definition of done.</li>
<li><strong>Package:</strong> a delivery repository and mini site, with the vault and how to make it again.</li>
<li><strong>Sign-off:</strong> Dinis Cruz signs off the exact version.</li>
<li><strong>Deliver:</strong> the link goes to the person who asked.</li>
<li><strong>Wrap-up:</strong> every line of the definition of done ticked, a short summary, and the version closed.</li>
</ol>`;

const li = a => a.map(x => `<li>${esc(x)}</li>`).join('\n');
const out = {};

for (const s of SERVICES) {
  out[`services/${s.slug}/index.html`] = page({
    rel: `services/${s.slug}/`, title: s.name, h1: s.name,
    desc: `${s.short} A Factory service: beta, no price. Every delivery is a vault.`,
    lead: `${esc(s.short)} Beta, no price.`,
    body: `
<h2>What you send</h2>
<ul>
${li(s.send)}
</ul>
<h2>What you get</h2>
<p>Always a vault. For this service it holds:</p>
<ul>
${li(s.get)}
</ul>
<p>And, as with every Factory delivery:</p>
${VAULT}
<p><a href="../../how-it-works/">How the vault works</a>.</p>
<h2>How a request flows</h2>
${STEPS}
<h2>Limits</h2>
<ul>
${li(s.limits)}
<li>Beta, no price.</li>
<li>For now, requests come from inside Sovereign Web only.</li>
</ul>
${s.example || ''}
<p><a href="../">All services</a></p>
` });
}

out['services/index.html'] = page({
  rel: 'services/', title: 'Services', h1: 'Services',
  desc: 'The seven Factory services: security review, website review, company review, infographic, video, website creation and Agent Behaviour Policies. Beta, no price.',
  lead: 'Seven self-contained services. All in beta, with no price. Every delivery is a vault.',
  body: `
<h2>All services</h2>
<div class="grid">
${SERVICES.map(s => `<div class="card"><h3><a href="${s.slug}/">${esc(s.name)}</a></h3><p>${esc(s.short)}</p></div>`).join('\n')}
</div>
<h2>Why no price</h2>
<p>We are measuring demand first, and what each delivery costs to make. The unit of cost will be all the tokens used to make a delivery; a price comes only after that.</p>
` });

out['how-it-works/index.html'] = page({
  rel: 'how-it-works/', title: 'How it works', h1: 'How it works',
  desc: 'How the Factory works: one request in, one delivery out, and the delivery is a vault with the result, the prompts, the flow and how to replicate it.',
  lead: 'One request in, one delivery out. The delivery is a vault: not only the result, but everything needed to understand it, check it and make it again.',
  body: `
<h2>The delivery is a vault</h2>
<p>Every request is tracked in the open, and what we hand over is the whole record of the work. A vault holds:</p>
${VAULT}
<p>This is the sovereign part: in most cases the vault gives you a way to continue the work and to replicate it.</p>
<h2>The eight phases</h2>
${STEPS}
<h2>Where it lives</h2>
<p>Each request has its own folder, numbered F-0001 upwards:</p>
<ul>
<li><code>request.json</code>: id, service, who asked and when, their words verbatim with the source, the input and the status.</li>
<li><code>scope.md</code>: what will and will not be made.</li>
<li><code>status.json</code>: the state (requested, scoped, making, checking, delivered), who works it, and when it was updated.</li>
<li><code>delivery/</code>: the vault's contents, published as a mini site.</li>
</ul>
<p>See <a href="../requests/">every request and its state</a>.</p>
<h2>Who makes it</h2>
<p>Sovereign Web's agents do the work. Each agent signs every commit with its own key, and its public key is kept with the work. Each delivery appears on this site marked "awaiting sign-off" until Dinis Cruz signs it off; it is shared beyond this site only after that.</p>
<h2>What it is not</h2>
<ul>
<li>Not priced yet: every service is beta.</li>
<li>Not open to outside requests yet: for now, requests come from inside Sovereign Web only.</li>
<li>No server code, no cookies and no tracking: this site is static.</li>
</ul>
` });

// A sign-off counts only when status.json's sign_off is an object with signed_by and signed_at,
// or a string starting "signed by". Anything else (missing, "awaiting ...") is awaiting sign-off.
// tools/check.mjs uses the same rule.
export function isSigned(so) {
  if (so && typeof so === 'object') return Boolean(so.signed_by && so.signed_at);
  return typeof so === 'string' && /^signed by\b/i.test(so.trim());
}

// Titles that name a private person are not shown until consent to name them is recorded
// (CLAUDE.md: name no private person without consent). A request may also give its own public_title.
const WITHHELD = {
  'F-0007': "A guided-tour PDF of a person's website (name withheld until consent to name them is recorded)",
};

// Requests list, from requests/F-NNNN/
const reqDir = path.join(ROOT, 'requests');
const rows = fs.readdirSync(reqDir).filter(d => /^F-\d{4}$/.test(d)).sort().map(id => {
  const r = JSON.parse(fs.readFileSync(path.join(reqDir, id, 'request.json'), 'utf8'));
  const sf = path.join(reqDir, id, 'status.json');
  const st = fs.existsSync(sf) ? JSON.parse(fs.readFileSync(sf, 'utf8')) : {};
  const svc = SERVICES.find(s => s.name.toLowerCase() === String(r.service).toLowerCase());
  const delivered = fs.existsSync(path.join(SITE, 'deliveries', id, 'index.html'));
  return { id, service: r.service, svc, title: WITHHELD[id] || r.public_title || r.title, state: st.phase_name ? `${st.phase_name} (phase ${st.phase} of 8)` : (st.state || r.status), updated: st.updated || r.updated, delivered, signed: isSigned(st.sign_off) };
});
out['requests/index.html'] = page({
  rel: 'requests/', title: 'Requests', h1: 'Requests',
  desc: 'Every request the Factory has taken, with its service and state. Each delivery is a vault.',
  lead: 'Every request the Factory has taken, and where it is. This list is made from the request folders in the repository.',
  body: `
<h2>All requests</h2>
<table class="requests">
<thead><tr><th scope="col">Id</th><th scope="col">Service</th><th scope="col">Title</th><th scope="col">State</th></tr></thead>
<tbody>
${rows.map(r => `<tr><td data-label="Id">${r.delivered ? `<a href="../deliveries/${r.id}/">${r.id}</a>` : r.id}</td><td data-label="Service">${r.svc ? `<a href="../services/${r.svc.slug}/">${esc(r.service)}</a>` : esc(r.service)}</td><td data-label="Title">${esc(r.title)}</td><td data-label="State"><span class="state">${esc(r.state)}</span>${r.signed ? ' <span class="signed">signed off</span>' : ' <span class="wait">awaiting sign-off</span>'} <small>(updated ${esc(r.updated)})</small></td></tr>`).join('\n')}
</tbody>
</table>
<p class="wait banner"><strong>Nothing listed here is signed off yet unless it says so: each delivery waits for a human sign-off before it is shared.</strong></p>
<p>Each request moves through eight phases: asked, scope, make, check, package, sign-off, deliver and wrap-up. A request links to its vault once the delivery is published.</p>
<p>For now the Factory takes requests from inside Sovereign Web only.</p>
` });

// Home page: the phases and the published deliveries are written between markers in site/index.html.
{
  const hp = path.join(SITE, 'index.html'); let home = fs.readFileSync(hp, 'utf8');
  const put = (name, html) => { const re = new RegExp(`(<!-- build:${name} -->)[\\s\\S]*?(<!-- /build:${name} -->)`); if (!re.test(home)) throw new Error(`index.html has no build:${name} markers`); home = home.replace(re, `$1\n${html}\n$2`); };
  put('steps', STEPS.replace(' class="steps"', ''));
  const live = rows.filter(r => r.delivered);
  put('deliveries', `<ul>\n<li>F-0001: the Factory setting itself up (this site).</li>\n${live.map(r => { const h1 = (fs.readFileSync(path.join(SITE, 'deliveries', r.id, 'index.html'), 'utf8').match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, r.title])[1].replace(/<[^>]+>/g, '').trim(); const name = h1.startsWith(r.id) ? h1 : `${r.id}: ${h1}`; return `<li><a href="deliveries/${r.id}/">${name}</a> (${r.signed ? 'signed off' : 'awaiting sign-off'}).</li>`; }).join('\n')}\n</ul>\n<p>See <a href="requests/">every request and where it is</a>.</p>`);
  fs.writeFileSync(hp, home);
}

for (const [f, html] of Object.entries(out)) {
  const p = path.join(SITE, f);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
}
console.log(`wrote ${Object.keys(out).length} pages`);
