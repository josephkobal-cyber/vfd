// node render.js <outDir> <fps> [onlyTimesCsv]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const out = process.argv[2]; const fps = +process.argv[3] || 60; const only = process.argv[4];
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 614, height: 568 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(__dirname, 'scene.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const fontOk = await page.evaluate(() => document.fonts.check('500 13px Manrope'));
  console.log('Manrope loaded:', fontOk);
  const stage = await page.$('#stage');
  const times = only ? only.split(',').map(Number) : Array.from({ length: 6 * fps }, (_, i) => i * 1000 / fps);
  let i = 0;
  for (const t of times) {
    await page.evaluate((t) => window.seek(t), t);
    await stage.screenshot({ path: path.join(out, only ? `t${t}.png` : `f${String(i).padStart(4, '0')}.png`), omitBackground: true });
    i++;
  }
  await browser.close();
  console.log('frames', i);
})();
