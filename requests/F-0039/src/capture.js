// Captures one take of the Knee VR site, served locally from the cell's repository, frame by frame on a virtual clock
// (vt.js, from F-0014): 30 fps screenshots of the page while scripted actions run at set times, as a viewer would.
//   BASE=http://localhost:8770/ node capture.js <take.json> <out-dir>
// take.json: {"page", "w", "h", "dpr" (optional, 2 for the phone takes), "secs", "settle" (ms), "actions": [{"at", "do": click|tap|select|range|drag|scroll (from, to in px, eased; sel optional), "sel", ...}]}
const { chromium } = require('playwright'), fs = require('fs'), path = require('path')
const [, , takePath, out] = process.argv, take = JSON.parse(fs.readFileSync(takePath, 'utf8')), FPS = 30, BASE = process.env.BASE || 'http://localhost:8770/'
;(async () => {
  fs.mkdirSync(out, { recursive: true })
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const p = await b.newPage({ viewport: { width: take.w || 1280, height: take.h || 800 }, deviceScaleFactor: take.dpr || 1 })
  p.on('pageerror', e => console.log('ERR', e.message.slice(0, 160)))
  await p.route('**/*', r => r.request().url().startsWith(BASE) ? r.continue() : r.abort())
  await p.addInitScript({ path: path.join(__dirname, 'vt.js') })
  await p.goto(BASE + take.page); await p.waitForTimeout(take.settle || 4000)
  await p.evaluate(() => __vt.start())
  async function act(a, k) {
    if (a.do === 'click') return p.locator(a.sel).first().click({ force: true })
    if (a.do === 'tap') return p.evaluate(s => document.querySelector(s).click(), a.sel)  // a click that does not scroll the page
    if (a.do === 'select') return p.evaluate(([s, v]) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })) }, [a.sel, a.value])
    if (a.do === 'range') { const v = Math.round(a.from + (a.to - a.from) * k); return p.evaluate(([s, v]) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })) }, [a.sel, v]) }
    if (a.do === 'scroll') { const y = Math.round(a.from + (a.to - a.from) * (k * k * (3 - 2 * k))); return p.evaluate(([s, y]) => { const e = s ? document.querySelector(s) : document.scrollingElement; e.scrollTop = y }, [a.sel || '', y]) }
    if (a.do === 'drag') { const bb = await p.locator(a.sel).first().boundingBox(), x0 = bb.x + bb.width * (a.x ?? .5), y0 = bb.y + bb.height * (a.y ?? .5)
      if (k === 0) { await p.mouse.move(x0, y0); return p.mouse.down() }
      await p.mouse.move(x0 + (a.dx || 0) * k, y0 + (a.dy || 0) * k); if (k >= 1) await p.mouse.up() }
  }
  let n = 0; const total = Math.round(take.secs * FPS), t0 = Date.now()
  for (let i = 0; i < total; i++) {
    const t = i / FPS
    for (const a of take.actions) { const d = a.dur || 0
      if (!d && Math.abs(t - a.at) < .5 / FPS) await act(a, 1)
      else if (d && t >= a.at - .5 / FPS && t <= a.at + d + .5 / FPS) await act(a, Math.max(0, Math.min(1, (t - a.at) / d))) }
    await p.evaluate(() => __vt.step(1000 / 30))
    await p.screenshot({ path: `${out}/f${String(n++).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 })
  }
  console.log(n, 'frames', ((Date.now() - t0) / 1000).toFixed(0) + 's'); await b.close()
})()
