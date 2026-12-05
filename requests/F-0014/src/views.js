// Runs the collaborator's command-centre app: its JavaScript and CSS from the local clone (ws/), the page shell and the
// built data as published on the team site. Names are masked at render time (mask.js); telemetry is blocked.
// Usage: VIEW_PATH=people/<id>/app/ node views.js     (the path is given privately, so no name is written here)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const WS = path.resolve('ws'), SITE = 'https://web-summit.sgit.ai/', VIEW = process.env.VIEW_PATH;
const team = JSON.parse(fs.readFileSync(WS + '/data/team.json')).members.filter(m => m.kind === 'human');
const L = 'ABCDEFGHIJ', MASK = [], MASK_CANVAS = []; // canvas labels sit in small circles, so there a person is just their letter
team.forEach((m, i) => { if (m.name) { MASK_CANVAS.push([m.name, 'Person ' + L[i]]); MASK_CANVAS.push([m.name.split(' ')[0], L[i]]) } MASK_CANVAS.push([m.id, L[i]]) }); team.forEach((m, i) => { const P = 'Person ' + L[i]; if (m.name) { MASK.push([m.name, P]); MASK.push([m.name.split(' ')[0], P]) } MASK.push([m.id, P]); const ini = (m.name || '').split(/\s+/).filter(Boolean).map(w => w[0]).join('').toUpperCase(); if (ini.length >= 2) { MASK.push([ini, L[i] + '\u00b7']); MASK.push([ini.slice(0, 2), L[i] + '\u00b7']) } });
async function open(b, size) {
  const ctx = await b.newContext({ viewport: size || { width: 1280, height: 720 } });
  await ctx.addInitScript(([m, c]) => { window.__MASK = m; window.__MASK_CANVAS = c }, [MASK, MASK_CANVAS]); await ctx.addInitScript({ path: 'vt.js' }); await ctx.addInitScript({ path: 'mask.js' });
  await ctx.route('**/*', async r => { const u = r.request().url();
    if (/telemetry|obs-dinis|feedback\.js|fonts\.g|gravatar/.test(u)) return r.abort();
    if (!u.startsWith(SITE)) return r.continue();
    const rel = decodeURIComponent(u.slice(SITE.length).split('?')[0].split('#')[0]), local = path.join(WS, rel);
    if (/\.(js|mjs|css)$/.test(rel) && fs.existsSync(local)) return r.fulfill({ status: 200, body: fs.readFileSync(local), contentType: rel.endsWith('css') ? 'text/css' : 'application/javascript' });
    return r.continue() });
  return ctx.newPage() }
module.exports = { open, SITE, VIEW };
if (require.main === module) (async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await open(b); p.on('pageerror', e => console.log('ERR', e.message.slice(0, 150)));
  for (const h of (process.env.HASHES || ',#live,#collab,#work,#replay').split(',')) { await p.goto(SITE + VIEW + 'index.html' + h); await p.waitForTimeout(+(process.env.WAIT || 10000)); await p.screenshot({ path: 'v-' + (h.slice(1) || 'home') + '.png' }); console.log('shot', h) }
  await b.close() })();
