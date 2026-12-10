// Drives Bookvault's public quote page (quote.bookvault.app) headless and records its own API answers.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const log = [];
  p.on('response', async r => { const u = r.url(); if (u.includes('api.bookvault.app')) { let t = ''; try { t = await r.text(); } catch (e) {} log.push({ url: u, status: r.status(), body: t.slice(0, 6000) }); } });
  await p.goto('https://quote.bookvault.app/', { waitUntil: 'networkidle' });
  await p.evaluate(() => {
    const ck = (id) => { const e = document.getElementById(id); e.checked = true; $(e).trigger('change'); };
    ck('Binding-1'); ck('Lamination-2'); ck('Size-3');
    $('#nudHeight').val(246).trigger('change').trigger('input'); $('#nudWidth').val(189).trigger('change').trigger('input');
    ck('TextStock-1'); ck('CoverStock-1-5'); ck('pcmColour');
    $('#nudColour').val(134).trigger('change').trigger('input'); $('#nudMono').val(0).trigger('change').trigger('input');
  });
  await p.evaluate(() => Calculate()); await p.waitForTimeout(5000);
  await p.evaluate(() => { $('#cboCountry').val('1').trigger('change'); $('#nudCopies').val(10).trigger('change'); $('#txtAreaCode').val('').trigger('change'); });
  await p.evaluate(() => GetEstimate()); await p.waitForTimeout(8000);
  const shown = await p.evaluate(() => document.querySelector('#pnlServices') ? document.querySelector('#pnlServices').innerText : '');
  require('fs').writeFileSync('quote-log.json', JSON.stringify({ shown, log }, null, 1));
  console.log(shown.slice(0, 3000)); console.log(log.map(l => l.status + ' ' + l.url.slice(0, 140)).join('\n'));
  await b.close();
})();
