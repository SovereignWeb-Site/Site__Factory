const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto('file://' + process.argv[2]);
  await p.addStyleTag({ content: 'body{padding:48px 70px;font-size:15pt} h1{font-size:44pt} .summary,.sub{display:none}' });
  await p.screenshot({ path: process.argv[3], clip: { x: 0, y: 0, width: 1200, height: 630 } }); await b.close();
})();
