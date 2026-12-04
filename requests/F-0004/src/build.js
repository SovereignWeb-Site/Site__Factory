// Builds the decks, infographics and A4 documents of the default partner pitch pack from content.json.
// Usage, from requests/F-0004/:  node src/build.js
// Writes result/*.html, result/*.pdf and outputs/renders/*.png (every page as an image, for the overflow check).
// Needs Playwright with Chromium and the Inter font installed. No model is called.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'content.json'), 'utf8'));
const OUT = path.join(__dirname, '..', 'result'), REN = path.join(__dirname, '..', 'outputs', 'renders');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(REN, { recursive: true });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BASE = `
:root{--ink:#1f2a33;--muted:#5b6670;--paper:#fbf7ef;--marigold:#e39b1b;--deep:#2f4b5c;--soft:#f3e6cc;--line:#e2d6bf}
*{box-sizing:border-box}body{margin:0;font-family:Inter,"DejaVu Sans",sans-serif;color:var(--ink);background:var(--paper)}
.tag{display:inline-block;align-self:flex-start;width:max-content;font-size:12px;letter-spacing:.06em;text-transform:uppercase;border:1px solid var(--marigold);color:#8a5a00;border-radius:999px;padding:2px 10px}
.fict{font-size:13px;color:var(--muted)}`;

// simple line icons, one per point, by index
const ICONS = [
  '<path d="M12 3l9 4v6c0 5-4 8-9 9-5-1-9-4-9-9V7z"/>',
  '<circle cx="9" cy="8" r="4"/><path d="M2 21c1-4 4-6 7-6s6 2 7 6"/><path d="M17 11l2 2 4-4"/>',
  '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/>',
  '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  '<path d="M5 12h14M13 6l6 6-6 6"/>',
  '<path d="M4 6h16M4 12h10M4 18h6"/>'
];
const icon = (i, size = 44) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#2f4b5c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[i % ICONS.length]}</svg>`;

function deck(p) {
  const L = 'en', S = [];
  S.push(`<section class="s title"><span class="tag">${esc(C.draft_note[L])}</span><h1>${esc(p.title[L])}</h1><p class="sub">${esc(p.subtitle[L])}</p><p class="fict">${esc(C.fictional_note[L])}</p></section>`);
  S.push(`<section class="s quote"><p>${esc(p.paragraphs[L][0])}</p></section>`);
  p.points[L].forEach(([h, t], i) => S.push(`<section class="s point"><div class="num">${i + 1}</div>${icon(i, 96)}<h2>${esc(h)}</h2><p>${esc(t)}</p></section>`));
  const roles = p.id === 1
    ? [['The operator', 'Dinis Cruz guides the work in plain words and signs off.'], ['The agent team', 'Builds, checks and keeps the site running; signs its own work.'], ['The partner', 'Brisa Lenta Studio: the design, the creative direction, the client.'], ['The client', 'Owns the site, its files, its history and its address.']]
    : [['Brisa Lenta Studio', 'Sets the design rules and leads the creative direction.'], ['Forno da Ponte', 'Owns the site and changes its own content.'], ['The agent team', 'Builds on top, checks every change, keeps it running.'], ['The choice', 'Every step can be kept in an open repository, if the bakery wants it.']];
  S.push(`<section class="s roles"><h2>Who does what</h2><div class="grid">${roles.map(([h, t]) => `<div><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div></section>`);
  S.push(`<section class="s close"><p>${esc(p.paragraphs[L][2])}</p><p class="fict">${esc(C.fictional_note[L])}</p></section>`);
  const css = `${BASE}@page{size:1280px 720px;margin:0}
.s{width:1280px;height:720px;padding:80px 96px;page-break-after:always;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:center}
.s::after{content:"";position:absolute;right:-120px;bottom:-120px;width:420px;height:420px;border-radius:50%;background:var(--soft)}
.s>*{position:relative;z-index:1}
.s .foot{position:absolute;left:96px;bottom:34px;font-size:18px;color:var(--muted);z-index:2}
.s .tag{font-size:18px;padding:4px 14px}
.title h1{font-size:68px;line-height:1.05;margin:24px 0 16px;color:var(--deep);max-width:980px}.title .sub{font-size:28px;color:var(--muted);margin:0 0 24px}
.quote p{font-size:34px;line-height:1.4;max-width:1060px;border-left:8px solid var(--marigold);padding-left:32px}
.point .num{font-size:120px;font-weight:700;color:var(--marigold);line-height:1;margin-bottom:8px}.point h2{font-size:56px;margin:16px 0 8px;color:var(--deep)}.point p{font-size:30px;color:var(--muted);max-width:900px}
.roles h2{font-size:48px;margin:0 0 32px;color:var(--deep)}.grid{display:grid;grid-template-columns:1fr 1fr;gap:28px 48px}.grid h3{font-size:28px;margin:0 0 6px;color:#8a5a00}.grid p{font-size:22px;margin:0;color:var(--ink)}
.close p:first-child{font-size:32px;line-height:1.45;max-width:1060px}`;
  const FOOT = `<p class="foot">${esc(C.fictional_note[L])} ${esc(C.draft_note[L])}</p>`;
  for (let i = 0; i < S.length; i++) S[i] = S[i].replace('</section>', FOOT + '</section>');
  return { html: `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(p.title[L])}: deck</title><style>${css}</style></head><body>${S.join('')}</body></html>`, slides: S.length };
}

function infographic(p) {
  const L = 'en', pts = p.points[L];
  const css = `${BASE}@page{size:1600px 900px;margin:0}body{width:1600px;height:900px;overflow:hidden}
.wrap{padding:56px 72px;height:900px;display:flex;flex-direction:column}
h1{font-size:54px;margin:12px 0 4px;color:var(--deep)}.sub{font-size:24px;color:var(--muted);margin:0 0 28px}
.flow{display:grid;grid-template-columns:repeat(${pts.length},1fr);gap:18px;align-items:stretch;margin-top:20px}
.card{background:#fff;border:2px solid var(--line);border-radius:18px;padding:26px 20px;display:flex;flex-direction:column;gap:10px;position:relative}
.card .n{position:absolute;top:-18px;left:18px;background:var(--marigold);color:#fff;font-weight:700;border-radius:999px;width:38px;height:38px;display:flex;align-items:center;justify-content:center;font-size:20px}
.card h2{font-size:30px;margin:6px 0 0;color:var(--deep);line-height:1.15}.card p{font-size:22px;margin:0;color:var(--ink);line-height:1.35}
.foot{display:flex;justify-content:space-between;margin-top:auto;font-size:16px;color:var(--muted)}
.journey{display:flex;align-items:center;justify-content:center;gap:22px;margin:auto 0 auto}.journey div{background:var(--deep);color:#fff;border-radius:999px;padding:16px 28px;font-size:22px;font-weight:600}.journey div.hi{background:var(--marigold)}.journey span{font-size:30px;color:var(--marigold)}`;
  const J = p.id === 1 ? ['Dinis Cruz and the agents', 'Brisa Lenta Studio', 'The client', 'A site the client owns'] : ['Brisa Lenta sets the rules', 'The bakery changes its content', 'Every change checked', 'Live, and theirs'];
  const cards = pts.map(([h, t], i) => `<div class="card"><span class="n">${i + 1}</span>${icon(i, 52)}<h2>${esc(h)}</h2><p>${esc(t)}</p></div>`).join('');
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(p.title[L])}: infographic</title><style>${css}</style></head><body><div class="wrap"><span class="tag">${esc(C.draft_note[L])}</span><h1>${esc(p.title[L])}</h1><p class="sub">${esc(p.subtitle[L])}</p><div class="flow">${cards}</div><div class="journey">${J.map((x, i) => (i ? '<span aria-hidden="true">&#8594;</span>' : '') + `<div class="${i === J.length - 1 ? 'hi' : ''}">${esc(x)}</div>`).join('')}</div><div class="foot"><span>${esc(C.fictional_note[L])}</span><span>Made by an agent team guided by Dinis Cruz. Open, not rented.</span></div></div></body></html>`;
}

function a4(p, L) {
  const css = `${BASE}@page{size:A4;margin:0}body{width:210mm;height:297mm;overflow:hidden;background:#fff}
.page{padding:18mm 18mm 14mm;height:297mm;display:flex;flex-direction:column}
.band{height:10mm;background:var(--marigold);margin:-18mm -18mm 12mm}
h1{font-size:25pt;line-height:1.1;margin:4mm 0 2mm;color:var(--deep)}.sub{font-size:12pt;color:var(--muted);margin:0 0 7mm}
.cols{display:grid;grid-template-columns:1.7fr 1fr;gap:9mm;flex:1}
.body p{font-size:11pt;line-height:1.55;margin:0 0 4.5mm}
.side{align-self:start;background:var(--paper);border-radius:4mm;padding:6mm}.side h2{font-size:12pt;margin:0 0 3mm;color:#8a5a00}
.side div{margin-bottom:3.6mm}.side b{display:block;font-size:10.5pt;color:var(--deep)}.side span{font-size:9.5pt;color:var(--ink)}
.foot{border-top:1px solid var(--line);padding-top:3mm;font-size:8.5pt;color:var(--muted);display:flex;justify-content:space-between;gap:6mm}`;
  const side = p.points[L].map(([h, t]) => `<div><b>${esc(h)}</b><span>${esc(t)}</span></div>`).join('');
  const head = L === 'pt' ? 'Em resumo' : 'In short';
  const made = L === 'pt' ? 'Feito por uma equipa de agentes guiada por Dinis Cruz.' : 'Made by an agent team guided by Dinis Cruz.';
  return `<!doctype html><html lang="${L === 'pt' ? 'pt-PT' : 'en-GB'}"><head><meta charset="utf-8"><title>${esc(p.title[L])}</title><style>${css}</style></head><body><div class="page"><div class="band"></div><span class="tag">${esc(C.draft_note[L])}</span><h1>${esc(p.title[L])}</h1><p class="sub">${esc(p.subtitle[L])}</p><div class="cols"><div class="body">${p.paragraphs[L].map(x => `<p>${esc(x)}</p>`).join('')}</div><aside class="side"><h2>${head}</h2>${side}</aside></div><div class="foot"><span>${esc(C.fictional_note[L])}</span><span>${made}</span></div></div></body></html>`;
}

(async () => {
  const b = await chromium.launch(), report = [];
  async function render(name, html, w, h, pdfOpts) {
    const f = path.join(OUT, name + '.html'); fs.writeFileSync(f, html);
    const pg = await b.newPage({ viewport: { width: w, height: h } });
    await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready);
    await pg.pdf({ path: path.join(OUT, name + '.pdf'), printBackground: true, ...pdfOpts });
    // overflow check: any element wider or taller than its page box
    const over = await pg.evaluate(() => [...document.querySelectorAll('section,.wrap,.page')].reduce((n, box) => { const B = box.getBoundingClientRect(); return n + [...box.querySelectorAll('h1,h2,h3,p,div,span,svg')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > B.right + 1 || r.bottom > B.bottom + 1); }).length; }, 0));
    const n = await pg.evaluate(() => Math.max(1, document.querySelectorAll('section').length));
    for (let i = 0; i < n; i++) {
      const el = (await pg.$$('section'))[i] || (await pg.$('body'));
      await el.screenshot({ path: path.join(REN, `${name}-${String(i + 1).padStart(2, '0')}.png`) });
    }
    report.push({ name, pages: n, overflowing: over }); await pg.close();
  }
  for (const p of C.propositions) {
    const d = deck(p);
    await render(`p${p.id}-deck`, d.html, 1280, 720, { width: '1280px', height: '720px' });
    await render(`p${p.id}-infographic`, infographic(p), 1600, 900, { width: '1600px', height: '900px', pageRanges: '1' });
    for (const L of ['en', 'pt']) await render(`p${p.id}-a4-${L}`, a4(p, L), 794, 1123, { format: 'A4', pageRanges: '1' });
  }
  fs.writeFileSync(path.join(__dirname, '..', 'outputs', 'build-report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report));
  await b.close();
})();
