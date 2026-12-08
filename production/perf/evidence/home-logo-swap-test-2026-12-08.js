const { chromium, devices } = require('playwright'); const fs = require('fs');
const sim = fs.readFileSync('sim.html', 'utf8'); const live = fs.readFileSync('../lhsite/live.html', 'utf8');
(async () => { const b = await chromium.launch();
 for (const [vn, opt] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['phone', { ...devices['Pixel 7'] }], ['tablet', { viewport: { width: 820, height: 1180 } }]]) {
  const res = {};
  for (const [name, html] of [['live', live], ['sim', sim]]) {
   const ctx = await b.newContext(opt); const p = await ctx.newPage();
   await p.route(u => u.href.startsWith('https://www.virtualfrontdesk.com/?t='), r => r.fulfill({ status: 200, contentType: 'text/html', body: html }));
   await p.goto('https://www.virtualfrontdesk.com/?t=' + Date.now(), { waitUntil: 'load' });
   await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
   await p.waitForTimeout(2500);
   res[name] = await p.evaluate(() => { const q = s => [...document.querySelectorAll(s)].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10]; });
    const sel = ['.ms_logo_wrap > *', '.neat_logo_wrap > *', '.apple-store_logo_wrap > *', '.play-store_logo_wrap > *', '.logo_wrap > *'];
    const out = {}; for (const s of sel) out[s] = q(s);
    out.broken = [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0 && !i.src.startsWith('data:') && i.getBoundingClientRect().width).map(i => i.src);
    const hp = document.querySelector('.hero_partner_logo_wrap_wrap'); const r = hp && hp.getBoundingClientRect(); out.heroLogosTop = r && [Math.round(r.top + scrollY), Math.round(r.height)];
    out.docH = document.body.scrollHeight; return out; });
   if (vn !== 'tablet') { const el = await p.$('.hero_partner_logo_wrap_wrap'); if (el) await el.screenshot({ path: `sim-${vn}-${name}-hero.png` }); const s2 = await p.$('.why_footer_wrap'); if (s2) { await p.addStyleTag({ content: '*{animation-play-state:paused!important}' }); await s2.screenshot({ path: `sim-${vn}-${name}-strip.png` }); } }
   await ctx.close(); }
  const diffs = []; for (const k in res.live) if (JSON.stringify(res.live[k]) !== JSON.stringify(res.sim[k])) diffs.push(k + ': live ' + JSON.stringify(res.live[k]).slice(0, 300) + ' | sim ' + JSON.stringify(res.sim[k]).slice(0, 300));
  console.log('==', vn, diffs.length ? '\n' + diffs.join('\n') : 'identical sizes/positions');
 }
 await b.close(); })();
