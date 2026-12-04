// Proof of the template: lays out F-0002 and F-0003, as they sit in Site__Factory today, in the shape of a
// delivery repository (delivery.json, request.json, status.json, models.json, flow.md, replicate.md,
// checks.md, scope.md, prompts/, outputs/, result/), so build.mjs can render them.
// Usage, from the Site__Factory root:  node templates/delivery-site/examples/assemble.mjs <out-dir>
// Then:  node templates/delivery-site/build.mjs <out-dir>/F-0002   (and F-0003), and check.mjs on each site/.
// Reads only; writes only under <out-dir>. Words come from the deliveries' own files and pages.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.resolve(process.argv[2] || 'delivery-examples');
const FACTORY = 'https://sovereignweb-site.github.io/Site__Factory/';
const j = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const cp = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.cpSync(path.join(ROOT, from), to, { recursive: true }); };
const put = (to, v) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, typeof v === 'string' ? v : JSON.stringify(v, null, 2) + '\n'); };
const unesc = s => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const lead = f => unesc((fs.readFileSync(path.join(ROOT, f), 'utf8').match(/<p class="lead">([^<]*)/) || [, ''])[1].trim());

// ---------- F-0002: infographics
{
  const D = path.join(OUT, 'F-0002'); fs.rmSync(D, { recursive: true, force: true });
  const R = 'requests/F-0002', V = `${R}/delivery`;
  for (const f of ['request.json', 'status.json', 'scope.md']) cp(`${R}/${f}`, path.join(D, f));
  for (const f of ['flow.md', 'replicate.md', 'checks.md', 'make.py']) cp(`${V}/${f}`, path.join(D, f));
  cp(`${V}/prompts`, path.join(D, 'prompts'));
  cp(`${V}/final`, path.join(D, 'result'));
  // outputs: names and rejection notes only (the full runs stay in Site__Factory)
  for (const o of fs.readdirSync(path.join(ROOT, V, 'outputs'))) {
    fs.mkdirSync(path.join(D, 'outputs', o), { recursive: true });
    const rej = path.join(ROOT, V, 'outputs', o, 'REJECTED.txt'); if (fs.existsSync(rej)) fs.copyFileSync(rej, path.join(D, 'outputs', o, 'REJECTED.txt'));
  }
  // models.json from usage.json (as OpenRouter reported it) and the request bodies (parameters)
  const usage = j(`${V}/usage.json`); const byModel = {};
  for (const r of usage.runs) {
    const m = byModel[r.model] ||= { model: r.model, via: 'OpenRouter', parameters: {}, runs: 0, rejected: 0, prompt_tokens: 0, completion_tokens: 0, cost_usd: 0 };
    const body = j(`${V}/outputs/${r.run}/request.json`).body; const { model, messages, ...params } = body; m.parameters = params;
    m.runs++; if (r.rejected) m.rejected++; m.prompt_tokens += r.prompt_tokens || 0; m.completion_tokens += r.completion_tokens || 0; m.cost_usd += r.cost_usd || 0;
  }
  for (const m of Object.values(byModel)) { m.cost_usd = +m.cost_usd.toFixed(8); if (!m.rejected) delete m.rejected; }
  put(path.join(D, 'models.json'), {
    external: Object.values(byModel),
    agent_sessions: [{ agent: 'cl-8.services.infographic@dinis', session: 'https://claude.ai/code/session_015gaHdb2Xcny12F5bHcfvXy', for: 'made the prompts, ran the models, wrote the SVGs, checked every image' }],
    total_cost_usd: usage.total_cost_usd,
    cost_note: `Model cost as OpenRouter reported it in each response (${usage.source}). Failed runs were charged 0; the agent's own session is not included.`,
  });
  // result items, with the alt text already written on F-0002's page
  const page = fs.readFileSync(path.join(ROOT, 'site/deliveries/F-0002/index.html'), 'utf8');
  const alt = f => unesc((page.match(new RegExp(`<img src="img/${f.replace(/\./g, '\\.')}" alt="([^"]*)"`)) || [, f])[1]);
  const dims = f => { const m = page.match(new RegExp(`<img src="img/${f.replace(/\./g, '\\.')}"[^>]*width="(\\d+)" height="(\\d+)"`)); return m ? { width: +m[1], height: +m[2] } : {}; };
  const topics = { '1-services': 'What the Factory is', '2-workflow': 'How a request flows', '3-vault': 'What a delivery contains' };
  const result = []; const groups = [];
  for (const [k, t] of Object.entries(topics)) {
    const fs_ = [`${k}.svg`, `${k}__gemini-3-pro-image-preview.jpg`, `${k}__gpt-5.4-image-2.png`];
    const caps = ['Hand-written SVG.', 'Made by google/gemini-3-pro-image-preview (the final 16:9 version).', 'Made by openai/gpt-5.4-image-2 (an alternative; square).'];
    fs_.forEach((f, n) => result.push({ file: `result/${f}`, kind: 'image', alt: alt(f), caption: caps[n], ...dims(f) }));
    groups.push({ title: t, files: fs_.map(f => `result/${f}`) });
  }
  put(path.join(D, 'delivery.json'), {
    id: 'F-0002', title: 'Infographics that explain the Factory',
    summary: lead('site/deliveries/F-0002/index.html'),
    base_url: `${FACTORY}deliveries/F-0002/`, factory_url: FACTORY,
    result_intro: 'Three infographics, each in three versions. Select an image to open it full size.',
    result, result_groups: groups,
  });
}

// ---------- F-0003: research briefing (PDF)
{
  const D = path.join(OUT, 'F-0003'); fs.rmSync(D, { recursive: true, force: true });
  const R = 'requests/F-0003', V = `${R}/delivery`;
  for (const f of ['request.json', 'status.json', 'scope.md']) cp(`${R}/${f}`, path.join(D, f));
  for (const f of ['flow.md', 'replicate.md', 'build.js', 'card.js', 'sources.json', 'notes.md', 'briefing.html']) cp(`${V}/${f}`, path.join(D, f));
  cp(`${V}/prompts`, path.join(D, 'prompts'));
  cp(`${V}/briefing.pdf`, path.join(D, 'result/briefing.pdf'));
  cp(`${V}/renders`, path.join(D, 'outputs/renders'));
  cp(`${V}/renders/page-1.png`, path.join(D, 'result/preview.png'));
  // checks.md: the reviews, in order
  const reviews = ['critic.md', 'critic-2.md', 'strategy.md'].filter(f => fs.existsSync(path.join(ROOT, R, 'review', f)));
  put(path.join(D, 'checks.md'), '# F-0003 checks\n\n' + reviews.map(f => fs.readFileSync(path.join(ROOT, R, 'review', f), 'utf8').replace(/^# /m, '## ').replace(/^(#{2,5}) /gm, (m, h, o) => o === 0 ? m : '#' + h + ' ').trim()).join('\n\n') + '\n');
  const cost = j(`${R}/cost.json`);
  put(path.join(D, 'models.json'), {
    external: [],
    agent_sessions: cost.sessions.map(s => ({ agent: s.agent, session: s.session, for: s.all_for, cost_usd: /shared/.test(s.all_for || '') ? undefined : s.cost_usd })),
    total_cost_usd: cost.total_usd_research_and_critic,
    cost_note: `Research and critic sessions, whole-session figures as the platform reports them (${cost.measured_at}). Not counted: ${cost.not_counted.join('; ')}. The outreach session is shared with other work and not split.`,
  });
  put(path.join(D, 'delivery.json'), {
    id: 'F-0003', title: 'Research briefing on service factories',
    summary: lead('site/deliveries/F-0003/index.html').replace(/ Beta\.$/, ''),
    base_url: `${FACTORY}deliveries/F-0003/`, factory_url: FACTORY,
    card: 'result/preview.png', card_alt: 'The first page of the briefing: its title, byline and opening paragraphs.',
    result: [{ file: 'result/briefing.pdf', kind: 'pdf', title: 'Read the briefing (PDF, A4, 6 pages)', preview: 'result/preview.png', alt: 'The first page of the briefing: its title, byline and opening paragraphs.' }],
  });
}
console.log(`assembled F-0002 and F-0003 under ${OUT}`);
