// Load each URL in Chromium, save innerText to <dir>/<n>.txt, print status and length.
const { chromium } = require('playwright'); const fs = require('fs');
const dir = process.argv[2]; const urls = process.argv.slice(3);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36' });
  for (let i = 0; i < urls.length; i++) {
    const p = await ctx.newPage(); let st = null, t = '', err = '';
    try { const r = await p.goto(urls[i], { waitUntil: 'domcontentloaded', timeout: 45000 }); st = r && r.status();
      await p.waitForTimeout(3500); t = await p.evaluate(() => document.title + '\n' + (document.body ? document.body.innerText : '')); }
    catch (e) { err = String(e).slice(0, 120); }
    fs.writeFileSync(`${dir}/${i}.txt`, t); console.log(i, st, t.length, urls[i], err); await p.close();
  }
  await b.close();
})();
