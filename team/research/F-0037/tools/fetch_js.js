// Save the visible text of a page that needs JavaScript: node tools/fetch_js.js <id> <url>
const {chromium} = require('playwright'); const fs = require('fs'); const path = require('path');
const [id, url] = process.argv.slice(2); const dir = path.join(__dirname, '..', 'pages');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(url, {waitUntil: 'networkidle', timeout: 60000}).catch(() => {}); await p.waitForTimeout(2500);
  const t = await p.evaluate(() => document.body ? document.body.innerText : '');
  fs.writeFileSync(path.join(dir, id + '.txt'), t + '\n');
  fs.writeFileSync(path.join(dir, id + '.meta.json'), JSON.stringify({id, url, final_url: p.url(), fetched: new Date().toISOString().slice(0,16) + 'Z', chars: t.length, via: 'Chromium (Playwright)'}, null, 1));
  console.log(id, t.length, p.url()); await b.close(); })();
