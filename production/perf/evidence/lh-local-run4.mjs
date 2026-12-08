import fs from 'fs';
import lighthouse from '../lh/node_modules/lighthouse/core/index.js';
import * as cl from '../lh/node_modules/chrome-launcher/dist/index.js';
const [v, runs = 2] = process.argv.slice(2);
for (let i = 1; i <= +runs; i++) {
  const c = await cl.launch({ chromePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', chromeFlags: ['--headless=new', '--no-sandbox', '--ignore-certificate-errors', '--proxy-server=http://127.0.0.1:39275', '--proxy-bypass-list=www.virtualfrontdesk.com', '--host-resolver-rules=MAP www.virtualfrontdesk.com 127.0.0.1:8443'] });
  const res = await lighthouse(`https://www.virtualfrontdesk.com/?lhv=${v}${Date.now()}`, { port: c.port, onlyCategories: ['performance'], logLevel: 'error', output: 'json' });
  await c.kill(); const r = res.lhr, a = r.audits; fs.writeFileSync(`r_${v}${i}.json`, res.report);
  const n = a['network-requests'].details.items; const el = (a['largest-contentful-paint-element'].details?.items?.[0]?.items?.[0]?.node?.snippet || '').slice(0, 60);
  console.log(v + i, Math.round(r.categories.performance.score * 100), 'FCP', a['first-contentful-paint'].displayValue, 'LCP', a['largest-contentful-paint'].displayValue, 'TBT', a['total-blocking-time'].displayValue, 'SI', a['speed-index'].displayValue, 'doc', Math.round(n[0].transferSize / 1024) + '/' + Math.round(n[0].resourceSize / 1024) + 'KB', 'reqs', n.length, 'total', Math.round(a['total-byte-weight'].numericValue / 1024) + 'KB', el);
}
