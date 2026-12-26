const { chromium } = require('playwright');
const path = require('path');
const [,, cfgFile, out] = process.argv;
const cfg = require(path.resolve(cfgFile));
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: cfg.w, height: cfg.h }, deviceScaleFactor: 2 });
  await p.addInitScript(c => { window.PARAMS = c; }, cfg);
  await p.goto('file://' + path.resolve(__dirname, 'tool/index.html'));
  await p.waitForTimeout(600);
  await p.screenshot({ path: out, omitBackground: true, clip:{x:0,y:0,width:cfg.w,height:cfg.h} });
  await b.close();
})();
