// Records the collaborator's live team view frame by frame on a virtual clock (30 fps, 1280x720), names masked.
// Usage: VIEW_PATH=people/<id>/app/ node record-views.js     (path given privately)
const { chromium } = require('playwright'); const fs = require('fs');
const { open, SITE, VIEW } = require('./views.js');
const FPS = 30, seg = [], OUT = 'frames-views2';
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await open(b);
  await p.goto(SITE + VIEW + 'index.html#live'); await p.waitForTimeout(15000);
  await p.getByText('Got it', { exact: true }).click({ timeout: 3000 }).catch(() => {});
  await p.evaluate(() => __vt.start());
  let n = 0; const t0 = Date.now();
  const rec = async (label, secs) => { seg.push({ label, from: n / FPS, to: n / FPS + secs });
    for (let i = 0; i < secs * FPS; i++) { await p.evaluate(() => __vt.step(1000 / 30)); await p.screenshot({ path: `${OUT}/f${String(n++).padStart(5, '0')}.jpg`, quality: 92, type: 'jpeg' }) }
    console.log(label, n, ((Date.now() - t0) / 1000).toFixed(0) + 's') };
  const click = async t => { const ok = await p.evaluate(t => { const a = [...document.querySelectorAll('a.rp-chip, a.cc-btn')].find(e => e.textContent.trim() === t); if (a) a.click(); return !!a }, t); await p.evaluate(() => __vt.step(50)); if (!ok) console.log('click fail', t) };
  await rec('messages', 10);
  await click('3D'); await rec('messages-3d', 10);
  await click('3D'); await click('Workstreams'); await rec('workstreams', 10);
  await click('Deliverables'); await rec('deliverables', 12);
  fs.writeFileSync('segments-views.json', JSON.stringify({ fps: FPS, frames: n, seg }, null, 1));
  await b.close();
})();
