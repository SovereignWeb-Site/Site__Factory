// The team map ("The whole team as one map", in the map maker's command centre at APP=people/<id>/app/), run from a local build of the team site at a
// past release, with its data anonymised before it is drawn (anonymise-map.py) and a render-time mask as a backstop.
// The page's clock (Date.now) is set to the moment the build was made, so "the last 7 days" reads as that week.
//   BASE=http://localhost:8766/ AT=2026-11-11T20:00:00Z node map.js shot '#collab?map=1&fs=1' out.png
const { chromium } = require('playwright'), fs = require('fs'), path = require('path')
const BASE = process.env.BASE || 'http://localhost:8766/', AT = Date.parse(process.env.AT || '2026-11-11T20:00:00Z')
const PAGE = BASE + (process.env.APP || '').replace(/\/?$/, '/') + 'index.html'   // the path is given privately
// backstop mask: first names of people without consent (the data is already anonymised; these never reach a file here)
const MASK = (process.env.MASK_NAMES || '').split(',').filter(Boolean).map(n => [n, 'Person'])
async function open(b, size) {
  const ctx = await b.newContext({ viewport: size || { width: 1280, height: 720 }, colorScheme: 'dark' })
  await ctx.addInitScript(([m, at]) => { window.__MASK = m; window.__AT = at }, [MASK, AT])
  await ctx.addInitScript({ path: path.join(__dirname, 'vt.js') }); await ctx.addInitScript({ path: path.join(__dirname, 'mask.js') })
  await ctx.route('**/*', r => { const u = r.request().url()
    if (!u.startsWith(BASE) || /telemetry|obs-dinis|feedback\.js/.test(u)) return r.abort()
    return r.continue() })
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message.slice(0, 160))); return p }
module.exports = { open, PAGE, AT }
if (require.main === module) (async () => {
  const [, , cmd, hash, out] = process.argv
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const p = await open(b); await p.goto(PAGE + (hash || '#collab?map=1')); await p.waitForTimeout(+(process.env.WAIT || 4000))
  await p.screenshot({ path: out || 'map.png' }); console.log('shot', hash); await b.close() })()
