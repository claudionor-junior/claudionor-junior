// Servidor local mínimo que imita a Vercel (public/ estático + api/*.js).
// Uso: npm run dev   (alternativa a "vercel dev", que exige login)
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
// Carrega .env se existir (sem dependências)
try {
  for (const l of fs.readFileSync(path.join(root, '.env'), 'utf8').split('\n')) {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch (_) {}

const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = decodeURIComponent(url.pathname);
  if (p.startsWith('/api/')) {
    const nome = p.slice(5);
    const arq = path.join(root, 'api', nome + '.js');
    if (!/^[a-z-]+$/.test(nome) || nome.startsWith('_') || !fs.existsSync(arq)) { res.statusCode = 404; return res.end('Not found'); }
    // Imita req.body / req.query / res.json da Vercel
    req.query = Object.fromEntries(url.searchParams);
    const chunks = []; for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks).toString();
    try { req.body = raw && (req.headers['content-type'] || '').includes('json') ? JSON.parse(raw) : raw; } catch { req.body = {}; }
    res.status = (c) => { res.statusCode = c; return res; };
    res.json = (o) => { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(o)); };
    delete require.cache[require.resolve(arq)];
    try { return await require(arq)(req, res); } catch (e) { res.statusCode = 500; return res.end('Erro'); }
  }
  const rel = p === '/' ? 'index.html' : p.slice(1);
  const arq = path.join(root, 'public', rel);
  if (!arq.startsWith(path.join(root, 'public')) || !fs.existsSync(arq) || fs.statSync(arq).isDirectory()) { res.statusCode = 404; return res.end('Not found'); }
  res.setHeader('Content-Type', tipos[path.extname(arq)] || 'application/octet-stream');
  fs.createReadStream(arq).pipe(res);
}).listen(process.env.PORT || 3000, () => console.log('Emplacamento VD em http://localhost:' + (process.env.PORT || 3000)));
