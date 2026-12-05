const { chromium } = require('playwright'); const { open, SITE, VIEW } = require('./views.js');
const CLIP = { x: 25, y: 191, width: 1230, height: 692 };
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
 const p = await open(b, { width: 1280, height: 960 }); await p.goto(SITE + VIEW + 'index.html#live'); await p.waitForTimeout(15000);
 await p.getByText('Got it', { exact: true }).click({ timeout: 3000 }).catch(() => {});
 const at = process.env.AT || '2026-11-11T16:00:00Z', rate = process.env.RATE || '3600';
 await p.evaluate(() => { const r = document.querySelector('[data-lv-dial-r]'); r.value = r.min; r.dispatchEvent(new Event('input')) }); await p.waitForTimeout(6000);
 console.log(await p.evaluate(([at, rate]) => { const pb = document.querySelector('[data-lv-play="' + rate + '"]'); pb && pb.click();
   const r = document.querySelector('[data-lv-dial-r]'); const v = -Math.round((Date.now() - Date.parse(at)) / 6e4); r.value = String(Math.max(+r.min, v)); r.dispatchEvent(new Event('input')); r.dispatchEvent(new Event('change')); return [!!pb, r.min, r.value] }, [at, rate]));
 for (const [i, w] of [[1, 3000], [2, 5000], [3, 5000]]) { await p.waitForTimeout(w); await p.screenshot({ path: 'h' + i + '.png', clip: CLIP }) }
 await p.evaluate(() => { const a = [...document.querySelectorAll('a.rp-chip')].find(e => e.textContent.trim() === 'Deliverables'); a && a.click() });
 await p.waitForTimeout(5000); await p.screenshot({ path: 'h4.png', clip: CLIP }); await b.close() })();
