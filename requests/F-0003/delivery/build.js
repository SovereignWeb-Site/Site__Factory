// Build briefing.pdf and page renders from briefing.html. Run from anywhere: node build.js
// Uses the Playwright and Chromium already in the container; system fonts only (Caladea, Inter).
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const dir = __dirname, html = 'file://' + path.join(dir, 'briefing.html');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(html, { waitUntil: 'load' });
  await page.pdf({
    path: path.join(dir, 'briefing.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-family:Inter,sans-serif;font-size:7pt;color:#777;width:100%;padding:0 19mm;display:flex;justify-content:space-between"><span>Service factories: a briefing. The Factory (Sovereign Web). Beta.</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
  });

  await browser.close();
  console.log('built', path.join(dir, 'briefing.pdf'));
})();
