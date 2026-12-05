const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('console', m => { if (m.type()==='error'||m.type()==='warning') errs.push(m.text().slice(0,200)) }); p.on('pageerror', e => errs.push('PAGEERR '+e.message));
  const t0 = Date.now(); await p.goto('http://localhost:8765/galaxy.html');
  await p.waitForTimeout(25000);
  console.log('stats', JSON.stringify(await p.evaluate(()=>window.__stats)));
  // fps over 5 s
  const fps = await p.evaluate(() => new Promise(r => { let n=0; const s=performance.now(); const f=()=>{ n++; if(performance.now()-s<5000) requestAnimationFrame(f); else r(n/((performance.now()-s)/1000)); }; requestAnimationFrame(f); }));
  console.log('fps', fps.toFixed(1));
  await p.screenshot({ path: 'g1.png' });
  console.log(errs.slice(0,15).join('\n'));
  await b.close();
})();
