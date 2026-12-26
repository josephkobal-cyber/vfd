// Renders a settings JSON from the control page (tool/index.html) with WebGL at 2x, transparent background.
// Usage: THREE_DIR=/path/to/node_modules/three NODE_PATH=$(npm root -g) node render.js settings.json out.png
// three.js is loaded from cdn.jsdelivr.net in the browser; here those requests are served from a local npm copy.
// The bottom fade is applied to the pixels afterwards by fade.py.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const [,, cfgFile, out] = process.argv;
const cfg = require(path.resolve(cfgFile));
const THREE_DIR = process.env.THREE_DIR;
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: cfg.w, height: cfg.h } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.route('https://cdn.jsdelivr.net/npm/three@0.169.0/**', r => {
    const rel = r.request().url().split('/three@0.169.0/')[1];
    r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(path.join(THREE_DIR, rel)) });
  });
  await p.route('https://fonts.googleapis.com/**', r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  await p.route('http://render.local/**', r => {
    const rel = decodeURIComponent(new URL(r.request().url()).pathname).replace(/^\//, '') || 'index.html';
    const f = path.join(__dirname, 'tool', rel);
    const type = f.endsWith('.html') ? 'text/html' : f.endsWith('.webp') ? 'image/webp' : 'application/octet-stream';
    r.fulfill({ status: 200, contentType: type, body: fs.readFileSync(f) });
  });
  await p.addInitScript(c => { window.PARAMS = { ...c, pixelRatio: 2 }; }, cfg);
  await p.goto('http://render.local/index.html');
  await p.waitForFunction(() => window.__done === true, null, { timeout: 60000 }).catch(() => {});
  if (errs.length) console.error('page errors:', errs);
  const data = await p.evaluate(() => window.__snapshot());
  const raw = out.replace(/\.png$/, '') + '-nofade.png';
  fs.writeFileSync(raw, Buffer.from(data.split(',')[1], 'base64'));
  await b.close();
  execFileSync('python3', ['-I', path.resolve(__dirname, 'fade.py'), raw, out, String(cfg.fade.from), String(cfg.fade.to)], { stdio: 'inherit' });
})();
