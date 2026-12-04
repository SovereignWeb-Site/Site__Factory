const { chromium } = require('playwright');
const urls = ['https://promptugal.news/','https://promptugal-showreel.video.cells.sovereignweb.site/','https://agile.history.sovereignweb.site/','https://padel-coach.sport.template.sovereignweb.site/'];
(async () => {
  const b = await chromium.launch(); 
  for (const u of urls) {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    const t0 = Date.now();
    try { await p.goto(u, { waitUntil: 'load', timeout: 30000 }); } catch (e) { console.log(u, 'ERR', e.message.split('\n')[0]); continue; }
    const load = Date.now() - t0;
    const r = await p.evaluate(async () => {
      const words = (document.querySelector('main')||document.body).innerText.split(/\s+/).filter(Boolean).length;
      const media = [...document.querySelectorAll('video,audio')].map(m => ({ src: m.currentSrc || m.src || (m.querySelector('source')||{}).src, d: m.duration }));
      return { title: document.title, words, media, h: document.body.scrollHeight };
    });
    // wait for media metadata
    if (r.media.length) { await p.waitForTimeout(4000); r.media = await p.evaluate(() => [...document.querySelectorAll('video,audio')].map(m => ({ src: (m.currentSrc||m.src||'').slice(-60), d: m.duration }))); }
    console.log(JSON.stringify({ u, load_ms: load, ...r }));
    await p.close();
  }
  await b.close();
})();
