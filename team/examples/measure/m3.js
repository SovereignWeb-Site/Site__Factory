const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1280,height:800}});
const t0=Date.now(); await p.goto('https://promptugal-showreel.video.cells.sovereignweb.site/video/',{waitUntil:'load'}); const ld=Date.now()-t0; await p.waitForTimeout(6000);
console.log('load',ld, JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('video,audio')].map(m=>({src:(m.currentSrc||m.src||'').slice(-80),d:m.duration})))));
console.log(await p.evaluate(()=>document.querySelector('main')?.innerText.slice(0,600)));
await b.close(); })();
