// Records the Galaxy tour frame by frame on a virtual clock (30 fps), 1280x720, anonymised data.
// Usage: node record.js   (needs galaxy.html served at http://localhost:8765/)
const { chromium } = require('playwright');
const FPS = 30, seg = [];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.addInitScript({ path: 'vt.js' });
  await p.goto('http://localhost:8765/galaxy.html');
  await p.waitForFunction(() => window.__stats && window.__stats.nodes, null, { timeout: 60000 }); await p.waitForTimeout(4000);
  console.log('stats', JSON.stringify(await p.evaluate(() => window.__stats)));
  await p.evaluate(() => __vt.start());
  await p.getByText('EN', { exact: true }).click(); await p.evaluate(() => __vt.step(500));
  let n = 0; const t0 = Date.now();
  const rec = async (label, secs) => {
    seg.push({ label, from: n / FPS, to: n / FPS + secs });
    for (let i = 0; i < secs * FPS; i++) { await p.evaluate(() => __vt.step(1000 / 30)); await p.screenshot({ path: `frames2/f${String(n++).padStart(5, '0')}.jpg`, quality: 92, type: 'jpeg' }) }
    console.log(label, n, ((Date.now() - t0) / 1000).toFixed(0) + 's')
  };
  const loading = () => p.evaluate(() => { const roots = [document]; const walk = r => { for (const e of r.querySelectorAll('*')) if (e.shadowRoot) { roots.push(e.shadowRoot); walk(e.shadowRoot) } }; walk(document); return roots.some(r => /Reading the Universe live|A ler o Universo/.test(r.textContent || '')) });
  const settle = async () => { await p.waitForTimeout(300); for (let i = 0; i < 600 && await loading(); i++) { await p.evaluate(() => __vt.step(33)); await p.waitForTimeout(100) } for (let i = 0; i < 30; i++) await p.evaluate(() => __vt.step(33)) };
  const click = async (txt) => { try { const sel = { 'Simple': 'button:has-text("Simple")', 'Galaxy': 'button:has-text("Galaxy")', 'Person A': '[data-go="Person A"]' }[txt]; await (sel ? p.locator(sel) : p.getByText(txt, { exact: true })).first().click({ timeout: 4000, force: true }) } catch (e) { console.log('click fail', txt) } await settle() };
  require('fs').mkdirSync('frames2', { recursive: true }); await rec('constellation', 10);
  await click('Simple'); await rec('simple', 4);
  await click('Galaxy'); await rec('galaxy', 2);
  await click('Person A'); await rec('person', 8);
  await click('Team'); await rec('team', 6);
  await click('Three shields'); await rec('shields', 10);
  await click('Conversation'); await rec('conversation', 6);
  await click('Constellation'); await rec('back', 6);
  require('fs').writeFileSync('segments.json', JSON.stringify({ fps: FPS, frames: n, seg, stats: await p.evaluate(() => window.__stats) }, null, 1));
  await b.close();
})();
