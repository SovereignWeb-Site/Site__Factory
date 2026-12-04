const { chromium } = require('playwright');
const [base, out, ...paths] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); let fail = 0;
  for (const scheme of ['light', 'dark']) for (const w of [360, 1280]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    for (const u of paths) {
      const r = await p.goto(base + u); const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      const ok = r.status() === 200 && sw <= w; if (!ok) fail++;
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${scheme} ${w} ${u} status=${r.status()} scrollWidth=${sw}`);
      await p.screenshot({ path: `${out}/${scheme}-${w}-${(u || 'home').replace(/\//g, '_')}.png`, fullPage: true });
    }
    await p.close();
  }
  await b.close(); process.exit(fail ? 1 : 0);
})();
