// For each claim: load the page in Chromium (JS rendered), get innerText, search the quote (normalised).
const { chromium } = require('playwright'); const fs = require('fs');
const claims = JSON.parse(fs.readFileSync(process.argv[2])); const out = process.argv[3]; const dir = process.argv[4];
const norm = s => s.toLowerCase().replace(/[‘’“”"'`]/g, "'").replace(/[‐-―−-]/g, '-').replace(/ /g, ' ').replace(/\s+/g, ' ');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36' });
  const cache = {}; const res = [];
  for (const [id, firm, , url, quote] of claims) {
    if (!(url in cache)) {
      let text = '', status = null, err = null;
      try {
        if (url.endsWith('.pdf')) { err = 'pdf'; }
        else { const p = await ctx.newPage(); const r = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); status = r && r.status();
          await p.waitForTimeout(3500); text = await p.evaluate(() => document.body ? document.body.innerText : ''); await p.close(); }
      } catch (e) { err = String(e).slice(0, 160); }
      cache[url] = { text, status, err }; fs.writeFileSync(`${dir}/${encodeURIComponent(url).slice(0, 180)}.txt`, text);
    }
    const c = cache[url]; const found = c.text && norm(c.text).includes(norm(quote));
    res.push({ id, firm, url, quote, http: c.status, error: c.err, chars: c.text.length, found });
    console.log(id, found ? 'FOUND' : 'no', c.status, c.err || '', c.text.length);
  }
  fs.writeFileSync(out, JSON.stringify(res, null, 1)); await b.close();
})();
