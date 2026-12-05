// Records the Galaxy (lib/gravity and assets/cc/stand.js) from a past moment, frame by frame on a virtual clock
// (30 fps, 1280x720), with the data anonymised before it is drawn (galaxy.html). The site's files come from a local
// build of the team site at that moment (WS, served under /ws/ and in place of https://web-summit.sgit.ai/), and
// GitHub's commits API is answered from the local clone (commits-at.py), so the messages are those of that week.
//   AT=2026-11-11T20:00:00Z COMMITS=gh-1111 OUT=frames-galaxy node record-galaxy.js   (galaxy.html at http://localhost:8765/)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path')
const FPS = 30, seg = [], OUT = process.env.OUT || 'frames-galaxy', AT = Date.parse(process.env.AT || '2026-11-11T20:00:00Z')
const WS = path.resolve(process.env.WS || 'ws'), COMMITS = path.resolve(process.env.COMMITS || 'gh-commits'), SITE = 'https://web-summit.sgit.ai/'
const TYPES = { js: 'application/javascript', mjs: 'application/javascript', css: 'text/css', json: 'application/json', md: 'text/markdown', html: 'text/html', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }
;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } })
  await ctx.addInitScript(at => { window.__AT = at }, AT); await ctx.addInitScript({ path: path.join(__dirname, 'vt.js') })
  await ctx.route('**/*', r => { const u = r.request().url()
    if (u.startsWith('https://api.github.com/repos/SGit-AI/SGit-AI__Website__Web-Summit/commits')) { const pg = +(new URL(u).searchParams.get('page') || 1); return r.fulfill({ status: 200, contentType: 'application/json', body: fs.readFileSync(`${COMMITS}/commits-${pg}.json`) }) }
    if (u.startsWith(SITE)) { const rel = decodeURIComponent(u.slice(SITE.length).split('?')[0].split('#')[0]) || 'index.html', f = path.join(WS, rel)
      return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[rel.split('.').pop()] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' }) }
    // the library's own two outside requests, as in the live page: three.js 0.147.0 and its fonts
    if (u.startsWith('http://localhost:8765/') || u.startsWith('https://cdn.jsdelivr.net/npm/three@0.147.0/') || /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) return r.continue()
    return r.abort() })
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message.slice(0, 150)))
  await p.goto('http://localhost:8765/galaxy.html')
  await p.waitForFunction(() => window.__stats && window.__stats.nodes, null, { timeout: 90000 }); await p.waitForTimeout(4000)
  console.log('stats', JSON.stringify(await p.evaluate(() => window.__stats)), 'page date', await p.evaluate(() => new Date().toISOString()))
  await p.evaluate(() => __vt.start())
  await p.locator('[data-lang="en"]').first().click({ force: true }).catch(() => console.log('no EN')); await p.evaluate(() => __vt.step(500))
  let n = 0; const t0 = Date.now()
  const rec = async (label, secs) => { seg.push({ label, from: n / FPS, to: n / FPS + secs })
    for (let i = 0; i < secs * FPS; i++) { await p.evaluate(() => __vt.step(1000 / 30)); await p.screenshot({ path: `${OUT}/f${String(n++).padStart(5, '0')}.jpg`, quality: 92, type: 'jpeg' }) }
    console.log(label, n, ((Date.now() - t0) / 1000).toFixed(0) + 's') }
  const loading = () => p.evaluate(() => { const roots = [document]; const walk = r => { for (const e of r.querySelectorAll('*')) if (e.shadowRoot) { roots.push(e.shadowRoot); walk(e.shadowRoot) } }; walk(document); return roots.some(r => /Reading the Universe live|A ler o Universo/.test(r.textContent || '')) })
  const settle = async () => { await p.waitForTimeout(300); for (let i = 0; i < 600 && await loading(); i++) { await p.evaluate(() => __vt.step(33)); await p.waitForTimeout(100) } for (let i = 0; i < 30; i++) await p.evaluate(() => __vt.step(33)) }
  // the page's own controls, by their data attributes (11 Nov 2026 release: tabs data-sub, people data-go, the hour dial data-h)
  const click = async sel => { try { await p.locator(sel).first().click({ timeout: 4000, force: true }) } catch (e) { console.log('click fail', sel) }; await settle() }
  await rec('constellation', 12)
  await click('[data-h="9"]'); await rec('09:00', 3)
  await click('[data-h="12"]'); await rec('12:00', 3)
  await click('[data-h="16"]'); await rec('16:00', 3)
  await click('[data-h="now"]'); await rec('now', 3)
  await click('[data-go="Person A"]'); await rec('person', 9)
  await click('[data-sub="team"]'); await rec('team', 8)
  await click('[data-sub="shield"]'); await rec('shields', 12)
  await click('[data-sub="talk"]'); await rec('conversation', 9)
  await click('[data-sub="uni"]'); await rec('back', 8)
  fs.writeFileSync(OUT + '-segments.json', JSON.stringify({ fps: FPS, frames: n, at: new Date(AT).toISOString(), seg, stats: await p.evaluate(() => window.__stats) }, null, 1))
  await b.close()
})()
