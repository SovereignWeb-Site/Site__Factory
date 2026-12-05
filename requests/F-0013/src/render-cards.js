// Draw each card of cards.json as a 1080x1920 PNG with Playwright (local fonts only: Inter Display, Charter).
// Usage: node render-cards.js <cards.json> <screens-dir> <out-dir>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [cardsFile, shotsDir, outDir] = process.argv.slice(2);
const { cards } = JSON.parse(fs.readFileSync(cardsFile, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });

// Colours taken from the site: purple accent #7556F6, lime, lilac, near-black.
const THEMES = {
  light: { bg: '#FAFAF7', fg: '#14141F', sub: '#4A4A5A', accent: '#7556F6' },
  dark:  { bg: '#16161F', fg: '#FFFFFF', sub: '#C9C9D6', accent: '#DDF56B' },
  lilac: { bg: '#E6E0FF', fg: '#14141F', sub: '#3A3550', accent: '#7556F6' },
  lime:  { bg: '#DDF56B', fg: '#14141F', sub: '#2E3310', accent: '#14141F' },
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s) => esc(s).replace(/&lt;em&gt;/g, '<em>').replace(/&lt;\/em&gt;/g, '</em>');

function html(c) {
  const t = THEMES[c.theme];
  const shot = c.shot ? 'data:image/png;base64,' + fs.readFileSync(path.join(shotsDir, c.shot)).toString('base64') : null;
  const parts = [];
  if (c.kicker) parts.push(`<div class="kicker"><span class="dot"></span>${esc(c.kicker)}</div>`);
  if (c.head) parts.push(`<h1>${rich(c.head)}</h1>`);
  if (c.body) parts.push(`<p class="body">${esc(c.body)}</p>`);
  if (shot) parts.push(`<div class="shot"><img src="${shot}" style="margin-top:-${(c.crop_top||0)*100}%"></div><div class="credit">audio-genius.com</div>`);
  if (c.list) parts.push('<ul>' + c.list.map((x) => `<li><span class="tick">✓</span>${esc(x)}</li>`).join('') + '</ul>');
  if (c.chips) parts.push('<div class="chips">' + c.chips.map((x) => `<span>${esc(x)}</span>`).join('') + '</div>');
  if (c.quote) parts.push(`<div class="quote"><div class="qm">“</div><p>${esc(c.quote)}</p><div class="who"><span class="av">${esc(c.who[0])}</span><span><b>${esc(c.who)}</b><br>${esc(c.role)}</span></div></div>`);
  if (c.cite) parts.push(`<div class="cite">${esc(c.cite)}</div>`);
  if (c.url) parts.push(`<div class="url">${esc(c.url)}</div>`);
  if (c.small) parts.push(`<div class="small">${esc(c.small)}</div>`);
  if (c.labels) parts.push('<div class="labels">' + c.labels.map((x) => `<span>${esc(x)}</span>`).join('') + '</div>');
  const big = !c.shot && !c.list && !c.chips && !c.quote && !c.body;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1920px;background:${t.bg};color:${t.fg};font-family:'Inter Display','Inter',sans-serif;overflow:hidden}
  .frame{position:absolute;left:84px;right:84px;top:230px;bottom:400px;display:flex;flex-direction:column;justify-content:center;gap:44px}
  .brand{position:absolute;left:84px;top:110px;font:700 34px 'Inter Display';letter-spacing:-0.5px;color:${t.fg};opacity:.9}
  .brand i{color:${t.accent};font-style:normal}
  .kicker{font:700 30px 'Inter';letter-spacing:3px;text-transform:uppercase;color:${t.accent};display:flex;align-items:center;gap:18px}
  .dot{width:16px;height:16px;border-radius:50%;background:${t.accent};display:inline-block}
  h1{font:800 ${big ? 104 : 84}px/1.06 'Inter Display';letter-spacing:-2.5px;text-wrap:balance}
  h1 em{font-family:'Bitstream Charter',serif;font-style:italic;font-weight:400;color:${t.accent};letter-spacing:-1px}
  .body{font:400 44px/1.38 'Inter';color:${t.sub};text-wrap:pretty}
  .shot{border-radius:28px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.18)}
  .shot img{width:100%;display:block}
  .credit{font:500 26px 'JetBrains Mono';color:${t.sub};margin-top:-26px}
  ul{list-style:none;display:flex;flex-direction:column;gap:34px}
  li{font:600 50px/1.25 'Inter';display:flex;gap:26px;align-items:flex-start}
  .tick{flex:none;width:58px;height:58px;border-radius:50%;background:${t.accent};color:${t.bg};font-size:34px;display:flex;align-items:center;justify-content:center;margin-top:2px}
  .chips{display:flex;flex-wrap:wrap;gap:20px}
  .chips span{font:600 40px 'Inter';padding:18px 30px;border-radius:999px;background:#fff;border:3px solid ${t.accent}33}
  .quote{background:#E6E0FF;border-radius:36px;padding:48px 52px;box-shadow:16px 16px 0 #DDF56B}
  .qm{font:700 120px/0.6 'Bitstream Charter';color:#7556F6;height:56px}
  .quote p{font:400 50px/1.3 'Bitstream Charter',serif;color:#14141F;margin:10px 0 34px}
  .who{display:flex;gap:22px;align-items:center;font:400 30px/1.35 'Inter';color:#4A4A5A}
  .who b{color:#14141F;font-weight:700}
  .av{width:76px;height:76px;border-radius:50%;background:#7556F6;color:#fff;font:700 34px 'Inter';display:flex;align-items:center;justify-content:center}
  .cite{font:500 30px 'JetBrains Mono';color:${t.accent}}
  .url{font:800 72px 'Inter Display';color:${t.accent};letter-spacing:-1px}
  .small{font:500 34px 'Inter';color:${t.sub}}
  .labels{display:flex;flex-direction:column;gap:12px;margin-top:20px}
  .labels span{font:500 28px 'JetBrains Mono';color:${t.sub}}
  </style></head><body><div class="brand">Audio <i>Genius</i></div><div class="frame">${parts.join('')}</div></body></html>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const c of cards) {
    await p.setContent(html(c), { waitUntil: 'load' });
    await p.waitForTimeout(150);
    const f = path.join(outDir, c.id + '.png');
    await p.screenshot({ path: f });
    console.log(f);
  }
  await b.close();
})();
