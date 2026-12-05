// Capture the public Audio Genius pages, section by section, for the F-0013 reel.
// Usage: node capture.js <out-dir>
// Rejects optional cookies first, so nothing optional is stored.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const out = process.argv[2] || '.';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1000, height: 1400 }, deviceScaleFactor: 2 });
  for (const [name, url] of [['home', 'https://www.audio-genius.com/'], ['security', 'https://www.audio-genius.com/security']]) {
    await p.goto(url, { waitUntil: 'networkidle' });
    await p.waitForTimeout(2000);
    const rej = p.getByText('Reject all');
    if (await rej.count()) { await rej.first().click(); await p.waitForTimeout(800); }
    const secs = await p.$$('section');
    for (let i = 0; i < secs.length; i++) {
      const t = (await secs[i].innerText()).slice(0, 70).replace(/\n/g, ' | ');
      const bb = await secs[i].boundingBox();
      if (!bb || bb.height < 40) continue;
      await secs[i].scrollIntoViewIfNeeded();
      await p.waitForTimeout(700);
      const f = path.join(out, name + '-sec-' + i + '.png');
      await secs[i].screenshot({ path: f });
      console.log(f, Math.round(bb.height), t);
    }
  }
  await b.close();
})();
