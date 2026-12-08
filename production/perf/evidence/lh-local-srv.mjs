import http2 from 'http2'; import fs from 'fs'; import zlib from 'zlib';
const svgf = JSON.parse(fs.readFileSync('svgfiles.json'));
const s = http2.createSecureServer({ key: fs.readFileSync('k.pem'), cert: fs.readFileSync('c.pem'), allowHTTP1: true }, (q, r) => {
  const u = new URL(q.url, 'https://x'); const v = u.searchParams.get('lhv');
  if (u.pathname === '/' && v) { const name = v.replace(/\d+$/, ''); r.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'content-encoding': 'gzip', 'cache-control': 'no-cache' }); return r.end(zlib.gzipSync(fs.readFileSync(`v_${name}.html`))); }
  const m = u.pathname.match(/^\/lhtest\/(.+)$/);
  if (m && fs.existsSync('lhtest/' + m[1])) { r.writeHead(200, { 'content-type': 'image/webp', 'cache-control': 'max-age=31536000' }); return r.end(fs.readFileSync('lhtest/' + m[1])); }
  if (m && svgf[m[1]]) { r.writeHead(200, { 'content-type': 'image/svg+xml', 'content-encoding': 'gzip', 'cache-control': 'max-age=31536000' }); return r.end(zlib.gzipSync(svgf[m[1]])); }
  r.writeHead(404); r.end(); });
s.listen(8443, () => console.log('up'));
