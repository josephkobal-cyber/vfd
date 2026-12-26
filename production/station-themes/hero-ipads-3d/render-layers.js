// Exports Figma layers for a settings file: per device a "device" PNG (screen cut out) and a "glass" PNG
// (cover-glass reflections), at 2x, plus corners.json with each screen's corner points in 1x pixels.
// Usage: THREE_DIR=<.../node_modules/three> NODE_PATH=$(npm root -g) node render-layers.js settings.json outdir
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const [,, cfgFile, outDir] = process.argv; const cfg = require(path.resolve(cfgFile));
fs.mkdirSync(outDir, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  async function shot(extra, file) {
    const p = await b.newPage({ viewport: { width: cfg.w, height: cfg.h } });
    p.on('pageerror', e => console.error(e.message));
    await p.route('https://cdn.jsdelivr.net/npm/three@0.169.0/**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(path.join(process.env.THREE_DIR, r.request().url().split('/three@0.169.0/')[1])) }));
    await p.route('https://fonts.googleapis.com/**', r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await p.route('http://render.local/**', r => { const rel = decodeURIComponent(new URL(r.request().url()).pathname).slice(1) || 'index.html'; const f = path.join(__dirname, 'tool', rel); r.fulfill({ status: 200, contentType: f.endsWith('.html') ? 'text/html' : 'image/webp', body: fs.readFileSync(f) }); });
    await p.addInitScript(c => { window.PARAMS = c; }, { ...cfg, pixelRatio: 2, ...extra });
    await p.goto('http://render.local/index.html');
    await p.waitForFunction(() => window.__done === true, null, { timeout: 60000 });
    if (file) fs.writeFileSync(path.join(outDir, file), Buffer.from((await p.evaluate(() => window.__snapshot())).split(',')[1], 'base64'));
    const c = await p.evaluate(() => ({ corners: window.__corners(), strips: window.__strips(80) })); await p.close(); return c;
  }
  for (let n = 0; n < cfg.devices.length; n++) {
    await shot({ only: n, layer: 'device' }, `device-${n}.png`);
    await shot({ only: n, layer: 'glass' }, `glass-${n}.png`);
  }
  const corners = await shot({}, 'full.png');
  fs.writeFileSync(path.join(outDir, 'corners.json'), JSON.stringify(corners));
  console.log('ok');
  await b.close();
})();
