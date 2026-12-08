const fs = require('fs'); const live = fs.readFileSync('live.html', 'utf8');
const T = 'https://www.virtualfrontdesk.com/lhtest/';
const srcset = `${T}h480.webp 480w, ${T}h640.webp 640w, ${T}h800.webp 800w, ${T}h951.webp 951w`, sizes = 'min(77vw, 340px)';
const LIVEHERO = 'https://cdn.virtualfrontdesk.com/optimized/homepage-mobile-hero.webp';
const preload = (h, ss, sz) => h.replace('</title>', `</title><link rel="preload" as="image" media="(max-width: 767px)" ${sz ? `imagesrcset="${ss}" imagesizes="${sz}"` : `href="${ss}"`} type="image/webp" fetchpriority="high">`);
function small(h) { const o = h; h = h.replace(`srcset="${LIVEHERO}" type="image/webp"`, `srcset="${srcset}" sizes="${sizes}" type="image/webp"`); if (h === o) throw 'hero'; return h; }
const promo = h => h.replace('</head>', `<style>.neat_card_6_col.cc-clear_display.cc_size{background-image:url(${T}ai-promo.webp)!important}</style></head>`);
function lazy(h) { let n = 0; h = h.replace(/<source src="(https:\/\/cdn\.virtualfrontdesk\.com\/optimized\/virtual-front-desk-device-video-[^"]+)"/g, (m, u) => { n++; return `<source data-src="${u}"`; }); if (n !== 7) throw 'lazy';
  return h.replace('</body>', `<script>(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var v=e.target;io.unobserve(v);v.querySelectorAll('source[data-src]').forEach(function(s){s.src=s.dataset.src;s.removeAttribute('data-src')});v.load();});},{rootMargin:'400px 0px'});document.querySelectorAll('video').forEach(function(v){if(v.querySelector('source[data-src]'))io.observe(v)})})();</script></body>`); }
// replace each inline SVG > 8KB with an <img> to an external file (simulates logos as image assets)
function svgs(h) { let i = 0; const files = {};
  h = h.replace(/<svg[^>]*>[\s\S]*?<\/svg>/g, m => { if (m.length < 8000) return m; const vb = (m.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/) || []); const key = 'logo' + (i++) + '.svg'; files[key] = m;
    return `<img src="${T}${key}" alt="" width="${vb[1] || 100}" height="${vb[2] || 40}" style="height:100%;width:auto" loading="lazy">`; });
  fs.writeFileSync('svgfiles.json', JSON.stringify(files)); return h; }
const V = { A: live, P: preload(live, LIVEHERO), S: preload(small(live), srcset, sizes) };
V.SV = lazy(promo(V.S)); V.G = svgs(live); V.SG = svgs(V.S); V.SVG = svgs(V.SV);
for (const k in V) fs.writeFileSync('v_' + k + '.html', V[k]);
console.log(Object.entries(V).map(([k, v]) => k + ' ' + Math.round(Buffer.byteLength(v) / 1024) + 'KB').join(', '));
