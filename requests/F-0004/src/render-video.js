// Renders src/video.html to result/p2-story-video.mp4 (854x480, 15 fps) and one still per scene in outputs/video-stills/.
// Usage, from requests/F-0004/:  node src/render-video.js     Needs Playwright with Chromium, and ffmpeg.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'content.json'), 'utf8'));
const scenes = [...C.video.scenes, C.video.note, C.video.end];
const html = fs.readFileSync(path.join(__dirname, 'video.html'), 'utf8').replace('__SCENES__', JSON.stringify(scenes));
const tmp = path.join(require('os').tmpdir(), 'f0004-frames'); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp);
const page = path.join(tmp, 'video.html'); fs.writeFileSync(page, html);
const stills = path.join(__dirname, '..', 'outputs', 'video-stills'); fs.mkdirSync(stills, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 854, height: 480 } });
  await p.goto('file://' + page); await p.evaluate(() => document.fonts.ready);
  const total = await p.evaluate(() => window.TOTAL), fps = 15, n = Math.round(total * fps);
  for (let f = 0; f < n; f++) {
    await p.evaluate(t => setTime(t), f / fps);
    await p.screenshot({ path: path.join(tmp, `f${String(f).padStart(5, '0')}.png`) });
  }
  for (let i = 0; i < scenes.length; i++) { await p.evaluate(t => setTime(t), i * 6 + 3); await p.screenshot({ path: path.join(stills, `scene-${String(i + 1).padStart(2, '0')}.png`) }); }
  await b.close();
  const out = path.join(__dirname, '..', 'result', 'p2-story-video.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(tmp, 'f%05d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', '-movflags', '+faststart', out]);
  console.log(JSON.stringify({ seconds: total, frames: n, fps, out: 'result/p2-story-video.mp4', bytes: fs.statSync(out).size }));
})();
