// The Knee VR video frame (F-0039): one three.js scene, in pixel units, that lays out a capture of the site inside a
// floating browser frame, the cell's own 3D knee (its loader and shader, ../explore/model.js), titles, lower thirds,
// notes and captions. Deterministic: window.__render(t) draws the moment t (seconds) of the spec; the recorder
// screenshots each frame. Spec: window.__SPEC, or ?spec=<url> (JSON). Shapes: 1920x1080 or 1080x1920 (?w=&h=).
// Made by cl-8.services.visualisation-2@dinis for F-0039, 12 Dec 2026. Colours and font from the Knee VR site.
import * as T from '../explore/vendor/three-0.180.0.js'
import {loadModel, pose} from '../explore/model.js'

const q = new URLSearchParams(location.search)
const W = +(q.get('w') || 1920), H = +(q.get('h') || 1080), PORTRAIT = H > W
const SPEC = window.__SPEC || await (await fetch(q.get('spec'))).json()
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x)
const lerp = (a, b, k) => a + (b - a) * k

// ---- renderer and a camera in which one world unit is one pixel at z = 0
const renderer = new T.WebGLRenderer({antialias: true, preserveDrawingBuffer: true})
renderer.setPixelRatio(1); renderer.setSize(W, H); renderer.outputColorSpace = T.SRGBColorSpace
document.getElementById('stage').prepend(renderer.domElement)
document.getElementById('stage').style.cssText = `width:${W}px;height:${H}px`
const FOV = 30, DIST = (H / 2) / Math.tan(FOV * Math.PI / 360)
const camera = new T.PerspectiveCamera(FOV, W / H, 10, DIST * 4); camera.position.set(0, 0, DIST)
const scene = new T.Scene()

// ---- background: the site's dark teal, a soft glow and a faint dot grid
const bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
  depthTest: false, depthWrite: false, uniforms: {t: {value: 0}, res: {value: new T.Vector2(W, H)}},
  vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `varying vec2 u; uniform float t; uniform vec2 res;
    void main(){ vec2 p = u * res; vec3 base = vec3(10.,19.,23.)/255.; vec3 glow = vec3(16.,30.,35.)/255.;
      float d = distance(u, vec2(.5 + .08*sin(t*.11), .55)); vec3 c = mix(glow*1.35, base, smoothstep(.0, .75, d));
      vec2 g = mod(p + vec2(t*6., 0.), 36.) - 18.; float dot_ = 1. - smoothstep(.6, 1.4, length(g));
      c += vec3(144.,230.,211.)/255. * dot_ * .05; gl_FragColor = vec4(c, 1.); }`
}))
bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg)

// ---- the browser frame: a rounded panel, a bar with three dots and the address, the screen
const rounded = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return new T.ShapeGeometry(s, 12) }
const SW = 1280, SH = 800, BAR = 44, PAD = 10
const browser = new T.Group(); scene.add(browser)
const shadow = new T.Mesh(rounded(SW + 2 * PAD + 60, SH + BAR + PAD + 60, 40), new T.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: .35}))
shadow.position.set(14, -22, -4); browser.add(shadow)
const body = new T.Mesh(rounded(SW + 2 * PAD, SH + BAR + PAD, 18), new T.MeshBasicMaterial({color: 0x101e23})); browser.add(body)
const rim = new T.Mesh(rounded(SW + 2 * PAD + 3, SH + BAR + PAD + 3, 19), new T.MeshBasicMaterial({color: 0x90e6d3, transparent: true, opacity: .28}))
rim.position.z = -1; browser.add(rim)
for (const [i, c] of [0xfa7061, 0xf2b880, 0x90e6d3].entries()) { const d = new T.Mesh(new T.CircleGeometry(7, 24), new T.MeshBasicMaterial({color: c}))
  d.position.set(-SW / 2 - PAD + 26 + i * 24, (SH + BAR + PAD) / 2 - BAR / 2, 1); browser.add(d) }
const addrCanvas = document.createElement('canvas'); addrCanvas.width = 1400; addrCanvas.height = 60
const addrTex = new T.CanvasTexture(addrCanvas); addrTex.colorSpace = T.SRGBColorSpace
const addr = new T.Mesh(new T.PlaneGeometry(700, 30), new T.MeshBasicMaterial({map: addrTex, transparent: true}))
addr.position.set(40, (SH + BAR + PAD) / 2 - BAR / 2, 1); browser.add(addr)
function setAddress(text) { if (addrCanvas.dataset.t === text) return; addrCanvas.dataset.t = text
  const c = addrCanvas.getContext('2d'); c.clearRect(0, 0, 1400, 60); c.fillStyle = 'rgba(10,19,23,.9)'
  c.beginPath(); c.roundRect(0, 4, 1400, 52, 26); c.fill(); c.fillStyle = '#9fb5b0'; c.font = '500 30px Inter'; c.textAlign = 'center'
  c.fillText(text, 700, 41); addrTex.needsUpdate = true }
const screenMat = new T.MeshBasicMaterial({color: 0xffffff})
const screen = new T.Mesh(new T.PlaneGeometry(SW, SH), screenMat); screen.position.set(0, -BAR / 2 + PAD / 2, 1); browser.add(screen)
const texCache = new Map(), loader = new T.TextureLoader()
const texture = url => { if (!texCache.has(url)) texCache.set(url, loader.loadAsync(url).then(x => { x.colorSpace = T.SRGBColorSpace; return x })); return texCache.get(url) }

// ---- the phone: a capture of the site at a phone's viewport (390x844 at 2x, so 780x1688 pixels), for the 9:16 cuts
// (gen 3, cl-8.services.visualisation-3@dinis). A shot of kind "phone" shows it; cap.seq or cap.img as for "screen".
const PW = 780, PH = 1688, BZ = 26
const phone = new T.Group(); scene.add(phone)
const pShadow = new T.Mesh(rounded(PW + 2 * BZ + 50, PH + 2 * BZ + 50, 90), new T.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: .35}))
pShadow.position.set(14, -22, -4); phone.add(pShadow)
phone.add(new T.Mesh(rounded(PW + 2 * BZ, PH + 2 * BZ, 84), new T.MeshBasicMaterial({color: 0x101e23})))
const pRim = new T.Mesh(rounded(PW + 2 * BZ + 4, PH + 2 * BZ + 4, 86), new T.MeshBasicMaterial({color: 0x90e6d3, transparent: true, opacity: .28}))
pRim.position.z = -1; phone.add(pRim)
const phoneMat = new T.MeshBasicMaterial({color: 0xffffff})
const pScreen = new T.Mesh(rounded(PW, PH, 60), phoneMat); pScreen.position.z = 1; phone.add(pScreen)
{ const uv = pScreen.geometry.attributes.uv, pos = pScreen.geometry.attributes.position
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / PW + .5, pos.getY(i) / PH + .5) }

// ---- the knee: the cell's own model, loader and shader, centred and scaled to a height in pixels
const kneeRoot = new T.Group(), knee = new T.Group(); kneeRoot.add(knee); scene.add(kneeRoot)
const meshes = await loadModel(knee)
const box = new T.Box3().setFromObject(knee), size = box.getSize(new T.Vector3()), centre = box.getCenter(new T.Vector3())
knee.position.sub(centre); const KH = size.y

// ---- layouts (gen 3 added "wide": a capture that already shows the knee large, given the width, the side knee away): where the knee and the browser frame sit for each kind of shot, in each shape
const L = PORTRAIT ? {
  hero:   {kx: 0, ky: 130, kh: 1050, bx: 0, by: -1400, bs: .8, bo: 0, px: 0, py: -2600, ps: .58},
  title:  {kx: 0, ky: -60, kh: 820, bx: 0, by: -1400, bs: .8, bo: 0, px: 0, py: -2600, ps: .58},
  screen: {kx: 0, ky: -150, kh: 480, bx: 0, by: 280, bs: .82, bo: 1, px: 0, py: -2600, ps: .58},
  end:    {kx: 0, ky: -200, kh: 420, bx: 0, by: -1400, bs: .8, bo: 0, px: 0, py: -2600, ps: .58},
  phone:  {kx: 0, ky: -1700, kh: 420, bx: 0, by: -1400, bs: .8, bo: 0, px: 0, py: 120, ps: .66},
  wide:   {kx: 0, ky: -1500, kh: 480, bx: 0, by: 280, bs: .82, bo: 1, px: 0, py: -2600, ps: .58},
  timeline: {kx: 0, ky: 330, kh: 640, bx: 0, by: -1400, bs: .8, bo: 0, px: 0, py: -2600, ps: .58}
} : {
  hero:   {kx: 0, ky: -20, kh: 720, bx: -1400, by: 0, bs: .92, bo: 0, px: 0, py: -2600, ps: .58},
  title:  {kx: 0, ky: -170, kh: 540, bx: -1400, by: 0, bs: .92, bo: 0, px: 0, py: -2600, ps: .58},
  screen: {kx: 690, ky: -20, kh: 600, bx: -230, by: 20, bs: .92, bo: 1, px: 0, py: -2600, ps: .58},
  end:    {kx: 0, ky: -220, kh: 420, bx: -1400, by: 0, bs: .92, bo: 0, px: 0, py: -2600, ps: .58},
  phone:  {kx: 560, ky: -20, kh: 560, bx: -1400, by: 0, bs: .92, bo: 0, px: -300, py: 0, ps: .52},
  wide:   {kx: 0, ky: -1300, kh: 600, bx: 110, by: 0, bs: 1.0, bo: 1, px: 0, py: -2600, ps: .58},
  timeline: {kx: 0, ky: 170, kh: 480, bx: -1400, by: 0, bs: .92, bo: 0, px: 0, py: -2600, ps: .58}
}
const shotAt = t => SPEC.shots.find(s => t >= s.from && t < s.to) || SPEC.shots[SPEC.shots.length - 1]
function layoutAt(t) {
  const i = SPEC.shots.indexOf(shotAt(t)), s = SPEC.shots[i], prev = SPEC.shots[i - 1] || s
  const k = ease((t - s.from) / (s.blend ?? .8)), a = L[prev.kind], b = L[s.kind]
  const out = {}; for (const key of Object.keys(b)) out[key] = lerp(a[key], b[key], k); return [s, out]
}

// ---- the overlay (HTML over the canvas): titles, lower thirds, notes, the mark and captions
const $ = id => document.getElementById(id)
const fade = (t, s, d = .4) => Math.min(ease((t - s.from) / d), ease((s.to - t) / d))
function overlay(t, s) {
  const px = v => `${v}px`, sc = PORTRAIT ? 1 : 1
  $('title').style.top = px(s.kind === 'end' ? (PORTRAIT ? 330 : 110) : (PORTRAIT ? 330 : 150)); $('t1').style.fontSize = px(PORTRAIT ? 120 : 112); $('t2').style.fontSize = px(PORTRAIT ? 44 : 40)
  const tl = (s.title && PORTRAIT && s.titlePortrait) || s.title
  $('t1').textContent = tl ? tl[0] : ''; $('t2').textContent = tl ? tl[1] || '' : ''; $('t3').textContent = tl ? tl[2] || '' : ''
  $('t3').style.fontSize = px(PORTRAIT ? 42 : 40); $('t2').style.whiteSpace = $('t3').style.whiteSpace = 'pre-line'
  if (PORTRAIT && s.kind === 'end') { $('t1').style.fontSize = px(96); $('t2').style.fontSize = px(36) }
  $('title').style.opacity = s.title ? fade(t, s) : 0
  const lo = $('lower'); lo.style.fontSize = px(PORTRAIT ? 36 : 30); $('lowerText').textContent = s.lower || ''
  Object.assign(lo.style, PORTRAIT ? {left: px(60), top: px(255)} : {left: px(80), top: px(70)}); lo.style.opacity = s.lower ? fade(t, s) : 0
  // the notes: the video's own (SPEC.disclaimer: "For learning anatomy only; not medical advice.") and, whenever the knee
  // is on screen, the atlas credit (SPEC.credit); a shot can add its own (s.note). Small but legible, in every shape.
  const notes = [s.note, SPEC.disclaimer, SPEC.credit].filter(Boolean), no = $('note'); no.textContent = [...new Set(notes)].join('\n')
  no.style.whiteSpace = 'pre-line'; no.style.fontSize = px(PORTRAIT ? 30 : 24)
  Object.assign(no.style, PORTRAIT ? {background: 'rgba(10,19,23,.82)', borderRadius: '.4em', padding: '.25em .6em'} : {})  // legible over a capture (gen 3)
  Object.assign(no.style, PORTRAIT ? {left: px(60), right: px(60), bottom: px(405), top: '', textAlign: 'center'} : {left: px(80), bottom: px(28), top: ''}); no.style.opacity = notes.length ? Math.min(1, ease((t - SPEC.shots[0].from) / .4)) : 0
  const mk = $('mark'); mk.style.fontSize = px(PORTRAIT ? 52 : 40); Object.assign(mk.style, PORTRAIT ? {right: px(60), top: px(260)} : {right: px(70), top: px(56)})
  mk.style.opacity = s.mark ? fade(t, s) : 0
  // the timeline (gen 3): s.timeline = {items: [{x (0 to 1), label, text, slot}], race: [from, to]}; the head runs from
  // race[0] to race[1] over the shot's first 80% and each item appears as the head passes it. A slot is drawn muted.
  const tlEl = $('tl'), tw = PORTRAIT ? 900 : 1600
  Object.assign(tlEl.style, {left: px((W - tw) / 2), width: px(tw), top: px(PORTRAIT ? 1080 : 700), fontSize: px(PORTRAIT ? 30 : 28)})
  tlEl.style.opacity = s.timeline ? fade(t, s) : 0
  if (s.timeline) { const [r0, r1] = s.timeline.race || [0, 1], hx = r0 + (r1 - r0) * ease(Math.min(1, (t - s.from) / ((s.to - s.from) * .8)))
    $('tlFill').style.width = px(hx * tw); $('tlHead').style.left = px(hx * tw)
    if (tlEl.dataset.shot !== String(s.from)) { tlEl.dataset.shot = String(s.from); tlEl.querySelectorAll('.it').forEach(e => e.remove())
      s.timeline.items.forEach((it, i) => { const e = document.createElement('div'); e.className = 'it' + (it.slot ? ' slot' : ''); e.style.left = px(it.x * tw)
        const d = document.createElement('div'); d.style[i % 2 ? 'top' : 'bottom'] = px(26); d.innerHTML = '<b></b><span></span>'
        const n = s.timeline.items.length; if (it.x <= 0) Object.assign(d.style, {transform: 'translateX(-12px)', textAlign: 'left'}); else if (it.x >= 1 && n > 1) Object.assign(d.style, {transform: 'translateX(calc(-100% + 12px))', textAlign: 'right'})
        d.querySelector('b').textContent = it.label; d.querySelector('span').textContent = it.text; e.append(document.createElement('i'), d); tlEl.append(e) }) }
    tlEl.querySelectorAll('.it').forEach((e, i) => { const x = s.timeline.items[i].x; e.style.opacity = hx + 1e-6 >= x ? Math.min(1, (hx - x) * 12 + .25) : 0 }) }
  const c = (SPEC.captions || []).find(c => t >= c.from && t < c.to), cap = $('cap')
  cap.textContent = c ? c.text : ''; cap.style.fontSize = px(PORTRAIT ? 50 : 44); cap.style.maxWidth = px(PORTRAIT ? 940 : 1500)
  // 9:16: clear of the top 250 px and the bottom 400 px (the brief, section 4)
  Object.assign(cap.style, PORTRAIT ? {bottom: px(Math.max(520, 405 + no.offsetHeight + 16)), top: ''} : {bottom: px(Math.max(110, 28 + no.offsetHeight + 16)), top: ''})  // above the notes, however many lines (gen 3); cap.style.opacity = c ? Math.min(ease((t - c.from) / .15), ease((c.to - t) / .15)) : 0
}

// cap.crop [x0, y0, x1, y1] (fractions, from the top left; keep the screen's aspect) gives a closer look (gen 3)
// ---- one frame
window.__render = async t => {
  const [s, l] = layoutAt(t)
  bg.material.uniforms.t.value = t
  kneeRoot.position.set(l.kx, l.ky, 0); kneeRoot.scale.setScalar(l.kh / KH)
  const kn = s.knee || {}
  knee.rotation.set(-.08 + (kn.tilt || 0), (kn.turn ?? -.77) + t * (kn.spin ?? .32), 0)
  pose(meshes, kn.bend || 0, kn.spread || 0)
  browser.position.set(l.bx, l.by + Math.sin(t * .6) * 6, 0); browser.scale.setScalar(l.bs)
  browser.rotation.set(Math.sin(t * .4) * .012, PORTRAIT ? 0 : .10 + Math.sin(t * .3) * .015, 0)
  browser.visible = l.bo > .01 || s.kind === 'screen' || s.kind === 'wide'
  // a phone shot with cap.crop [0, y0, 1, y1] and s.zoom shows that band of the capture on a shorter, larger phone, its top
  // where the phone's top always is (gen 3): a closer look without cutting the page's text at the sides
  const pc = s.kind === 'phone' && s.cap && s.cap.crop, band = pc ? pc[3] - pc[1] : 1, zs = pc ? (s.zoom || 1) * l.ps : l.ps
  phone.position.set(l.px, (pc ? l.py + (PH + 2 * BZ) * (l.ps - zs * band) / 2 : l.py) + Math.sin(t * .6) * 6, 0); phone.scale.set(zs, zs * band, zs); phone.rotation.set(0, Math.sin(t * .3) * .03, 0)
  phone.visible = l.py > -2400
  if (s.cap) { const c = s.cap, url = c.seq ? c.seq.replace('%05d', String(Math.min(c.n - 1, Math.floor((t - s.from) * (c.fps || 30)) + (c.start || 0))).padStart(5, '0')) : c.img
    const m = s.kind === 'phone' ? phoneMat : screenMat; m.map = await texture(url); m.needsUpdate = true;
    { const k = c.crop || [0, 0, 1, 1]; m.map.repeat.set(k[2] - k[0], k[3] - k[1]); m.map.offset.set(k[0], 1 - k[3]) } setAddress(c.address || 'sovereignwebsite.github.io/AgileCell__Education__Knee-VR') }
  overlay(t, s)
  renderer.render(scene, camera)
}
window.__ready = true
