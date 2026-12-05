// Records the team map ("The whole team as one map") from a local, anonymised build of the team site at a past
// release, frame by frame on a virtual clock (30 fps, 1280x720). The page believes it is AT (default 11 Nov 2026 20:00Z).
// Shots: the whole map; a focus on the map's maker (Person D), the Galaxy's maker (Person B), and two more people (A, the team's operator, and E); the agents' ring; the agents and
// their work; 3D; then the map's own playback of the last 24 hours at 1 hour a second.
//   BASE=http://localhost:8766/ AT=2026-11-11T20:00:00Z OUT=frames-map node record-map.js
// Static shots (nothing moves on the page) are one screenshot repeated; moving ones are a screenshot per frame.
const { chromium } = require('playwright'), fs = require('fs')
const { open, PAGE } = require('./map.js')
const FPS = 30, OUT = process.env.OUT || 'frames-map', seg = []
// the recording's own stylesheet: the map large, its layout buttons on top, the time of the playback pinned top right;
// the page's header, notes, key, controls and the message ticker (commit subjects) hidden
const CSS = `.tm-top,.tm>p.note,.tm-key,.tm>.tm-tabs~.tm-tabs,.tmf-clip,.tmf .tmf-tick,.tmf label,.tmf [data-tmf-play],.tmf .rp-scrub,.tmf a,.tmf button{display:none!important}
.tm-svg{height:610px!important;max-height:none!important;width:100%!important}
.tmf [data-tmf-now]{position:fixed;top:14px;right:22px;font-size:20px;z-index:9;background:#0b1424cc;padding:6px 12px;border-radius:8px}
.tm-3d canvas{max-height:610px}`
;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const p = await open(b, { width: 1280, height: 720 })
  await p.goto(PAGE + '#collab?map=1&fs=1&l=ring'); await p.waitForTimeout(4000)
  await p.addStyleTag({ content: CSS }); await p.evaluate(() => window.scrollTo(0, 0))
  await p.evaluate(() => __vt.start())
  let n = 0; const t0 = Date.now()
  const step = async ms => { for (let i = 0; i < Math.round(ms * FPS / 1000); i++) await p.evaluate(() => __vt.step(1000 / 30)) }
  const shot = () => p.screenshot({ path: `${OUT}/f${String(n).padStart(5, '0')}.jpg`, quality: 92, type: 'jpeg' })
  const still = async (label, secs) => { seg.push({ label, from: n / FPS, to: n / FPS + secs }); await step(400); await shot(); const src = `${OUT}/f${String(n).padStart(5, '0')}.jpg`; n++
    for (let i = 1; i < secs * FPS; i++) fs.copyFileSync(src, `${OUT}/f${String(n++).padStart(5, '0')}.jpg`); console.log(label, n, ((Date.now() - t0) / 1000).toFixed(0) + 's') }
  const moving = async (label, secs) => { seg.push({ label, from: n / FPS, to: n / FPS + secs })
    for (let i = 0; i < secs * FPS; i++) { await p.evaluate(() => __vt.step(1000 / 30)); await shot(); n++ } console.log(label, n, ((Date.now() - t0) / 1000).toFixed(0) + 's') }
  // as a viewer would: tap a person (tap again to clear), a layout button, the 3D switch; then let the page settle
  const tap = async sel => { await p.evaluate(sel => document.querySelector(sel).dispatchEvent(new MouseEvent('click', { bubbles: true })), sel); await step(300); await p.waitForTimeout(1200); await p.evaluate(() => window.scrollTo(0, 0)) }
  await still('whole map, people ring', 11)
  await tap('[data-tm-f="person-d"]'); await still('focus the map maker', 6)
  await tap('[data-tm-f="person-b"]'); await still('focus the Galaxy maker', 5)
  await tap('[data-tm-f="person-a"]'); await still('focus Person A', 5)
  await tap('[data-tm-f="person-e"]'); await still('focus Person E', 5)
  await tap('[data-tm-f="person-e"]'); await tap('[data-tm-l="agents"]'); await still('agents ring', 7)
  await tap('[data-tm-l="work"]'); await still('agents and their work', 8)
  await tap('[data-tm-l="ring"]'); await tap('[data-tm-3d]'); await step(8000); await moving('3D', 10)
  await tap('[data-tm-3d]'); await step(500)
  await p.evaluate(() => document.querySelector('[data-tmf-play]').click()); await moving('playback, last 24 h at 1 h a second', 24)
  fs.writeFileSync(OUT + '-segments.json', JSON.stringify({ fps: FPS, frames: n, at: process.env.AT || '2026-11-11T20:00:00Z', seg }, null, 1))
  await b.close()
})()
