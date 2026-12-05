const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.addInitScript({ path: 'vt.js' });
  p.on('response', r => { if (r.status() >= 400) console.log('HTTP', r.status(), r.url()) });
  await p.goto('http://localhost:8765/galaxy.html');
  await p.waitForFunction(() => window.__stats && window.__stats.nodes, null, { timeout: 60000 }); await p.waitForTimeout(4000);
  await p.evaluate(() => __vt.start());
  const step = async (s) => { for (let i = 0; i < s * 30; i++) await p.evaluate(() => __vt.step(1000 / 30)) };
  const host = p.locator('#cc-stand > *').first();
  await p.getByText('EN', { exact: true }).click().catch(e => console.log('no EN', e.message));
  await step(2); await p.screenshot({ path: 't-uni.png' });
  for (const name of ['EQUIPA','Team', 'Three shields', 'X-Ray', 'Messages', 'Deliveries', 'Workstreams', 'Conversation']) {
    try { await p.getByText(name, { exact: true }).first().click({ timeout: 3000 }); await step(3); await p.screenshot({ path: 't-' + name.replace(/ /g, '_') + '.png' }); console.log('ok', name) } catch (e) { console.log('fail', name, e.message.slice(0, 80)) } }
  await b.close();
})();
