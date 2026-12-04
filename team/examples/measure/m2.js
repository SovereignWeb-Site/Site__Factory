const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1280,height:800}});
await p.goto('https://promptugal-showreel.video.cells.sovereignweb.site/'); console.log(await p.evaluate(()=>document.body.innerText.slice(0,900))); console.log(await p.evaluate(()=>[...document.links].map(a=>a.href).join('\n')));
await p.goto('https://padel-coach.sport.template.sovereignweb.site/'); console.log('PADEL words', await p.evaluate(()=>document.body.innerText.split(/\s+/).filter(Boolean).length));
await b.close(); })();
