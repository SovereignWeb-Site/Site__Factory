const { chromium } = require('playwright');
const c=['agile-history','abp-explainer','sealed-secrets','data-centres','higgsfield-showreel','agile-cells','estate-debrief','promptugal-showreel'];
(async () => { const b = await chromium.launch(); const p = await b.newPage();
for (const n of c){ try{ await p.goto(`https://${n}.video.cells.sovereignweb.site/video/`,{waitUntil:'load',timeout:20000}); await p.waitForTimeout(2500);
const r=await p.evaluate(()=>({v:[...document.querySelectorAll('video')].map(m=>m.duration), no:/No version approved yet/i.test(document.body.innerText), t:(document.querySelector('main')||document.body).innerText.slice(0,200).replace(/\s+/g,' ')}));
console.log(n, JSON.stringify(r)); }catch(e){console.log(n,'ERR')} }
await b.close(); })();
