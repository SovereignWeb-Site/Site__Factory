// Renders each card of cards.html to a 1080x1920 PNG (transparent where the card has no ground).
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const url = 'file://' + path.resolve(__dirname, 'cards.html');
  const jobs = [['cover', 0], ['tag', 0], ['end', 0], ['api', 1], ['api', 2], ['api', 3], ['api', 4]];
  for (const [c, n] of jobs) { await p.goto(`${url}?card=${c}&steps=${n}`); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${out}/${c}${n ? '-' + n : ''}.png`, omitBackground: true }); }
  await b.close(); console.log('cards rendered');
})();
