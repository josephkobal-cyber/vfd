const { chromium, devices } = require('playwright');
const fs = require('fs');
(async () => {
 let html = await (await fetch('https://www.virtualfrontdesk.com/')).text();
 html = html.replace(/(<source src="https:\/\/cdn\.virtualfrontdesk\.com\/optimized\/hero-video-\d-720\.mp4" type="video\/mp4" media=")all(")/g, '$1(min-width: 768px)$2');
 const pic = '<picture data-hero-mobile="1"><source media="(max-width: 767px)" srcset="https://cdn.virtualfrontdesk.com/optimized/homepage-mobile-hero.webp" type="image/webp"/><img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="x" width="951" height="1164" fetchpriority="high" decoding="async"/></picture>';
 // insert after the hero_image_wrap_wrap closing: find wrap start then matching end by depth
 const start = html.indexOf('<div class="hero_image_wrap_wrap');
 let i = start, depth = 0; const re = /<\/?div\b[^>]*>/g; re.lastIndex = start; let m;
 while ((m = re.exec(html))) { depth += m[0][1] === '/' ? -1 : 1; if (depth === 0) { i = m.index + m[0].length; break; } }
 html = html.slice(0, i) + pic + html.slice(i);
 const css = '<style>picture[data-hero-mobile]{display:none}\n@media (max-width:767px){.hero_image_wrap_wrap{display:none!important}picture[data-hero-mobile]{display:block;order:-1;width:77%;max-width:340px;margin:0 auto 33px}picture[data-hero-mobile] img{display:block;width:100%;height:auto;aspect-ratio:951/1164}}</style>';
 html = html.replace('</head>', css + '</head>');
 console.log('media replaced:', (html.match(/media="\(min-width: 768px\)"/g)||[]).length);
 const b = await chromium.launch();
 for (const [n, o] of [['pixel7', { ...devices['Pixel 7'] }], ['iphoneSE', { ...devices['iPhone SE'] }], ['767', { viewport: { width: 767, height: 1000 } }], ['tablet820', { viewport: { width: 820, height: 1180 } }], ['desktop', { viewport: { width: 1440, height: 900 } }]]) {
  const ctx = await b.newContext(o); const p = await ctx.newPage(); const hits = {}; let tot = 0;
  await p.route('https://www.virtualfrontdesk.com/', r => r.fulfill({ contentType: 'text/html', body: html }));
  await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); window.__lcp=null; new PerformanceObserver(l=>{const e=l.getEntries().pop(); window.__lcp={t:Math.round(e.startTime), el:e.element&&e.element.tagName, url:(e.url||'').split('/').pop()}}).observe({type:'largest-contentful-paint',buffered:true}); });
  p.on('requestfinished', async r => { const u = r.url(); const s = await r.sizes(); tot += s.responseBodySize + s.responseHeadersSize; if (/hero-video|homepage-mobile-hero|neat-frame\.webp/.test(u)) hits[u.split('/').pop()] = (hits[u.split('/').pop()] || 0) + s.responseBodySize; });
  await p.goto('https://www.virtualfrontdesk.com/', { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(6000);
  const st = await p.evaluate(() => { const pic = document.querySelector('picture[data-hero-mobile] img'); const r = pic.getBoundingClientRect(); const w = document.querySelector('.hero_image_wrap_wrap').getBoundingClientRect(); return { pic: Math.round(r.width) + 'x' + Math.round(r.height) + '@' + Math.round(r.top), picSrc: pic.currentSrc.slice(0, 60), wrap: Math.round(w.width) + 'x' + Math.round(w.height), cls: window.__cls.toFixed(3), lcp: window.__lcp }; });
  await p.screenshot({ path: `mob/final-${n}.png` });
  console.log(n, 'firstViewMB', (tot / 1048576).toFixed(2), JSON.stringify(st), JSON.stringify(Object.fromEntries(Object.entries(hits).map(([k, v]) => [k, Math.round(v / 1024) + 'KB']))));
  await ctx.close(); }
 await b.close(); })();
