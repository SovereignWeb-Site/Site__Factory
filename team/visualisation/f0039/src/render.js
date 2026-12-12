// Renders a spec through the frame (frame/frame.html), one screenshot per frame at 30 fps.
//   BASE=http://localhost:8770/f0039/ node render.js <spec.json> <w> <h> <out-dir> [from] [to] [step]
// The site is served from the cell's repository (site/), with this frame folder linked in as f0039/.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path')
const [, , specPath, w, h, out, from = 0, to, step] = process.argv
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8')), FPS = 30
const end = +(to ?? spec.shots[spec.shots.length - 1].to), dt = step ? +step : 1 / FPS
;(async () => {
  fs.mkdirSync(out, { recursive: true })
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const p = await b.newPage({ viewport: { width: +w, height: +h } })
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log('CONSOLE', m.text().slice(0, 200)))
  await p.addInitScript(s => { window.__SPEC = s }, spec)
  await p.route('**/*', r => r.request().url().startsWith((process.env.BASE || 'http://localhost:8770/f0039/').replace(/f0039\/$/, '')) ? r.continue() : r.abort())
  await p.goto((process.env.BASE || 'http://localhost:8770/f0039/') + `frame.html?w=${w}&h=${h}`)
  await p.waitForFunction(() => window.__ready, null, { timeout: 60000 }); await p.evaluate(() => document.fonts.ready)
  let n = 0; const t0 = Date.now()
  for (let t = +from; t < end - 1e-6; t += dt) { await p.evaluate(t => window.__render(t), t); await p.screenshot({ path: `${out}/f${String(n++).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 }) }
  console.log(n, 'frames', ((Date.now() - t0) / 1000).toFixed(0) + 's'); await b.close()
})()
