// سيرفر معاينة محلي: بيشغّل صفحات الموقع + Pages Functions على SQLite حقيقي
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const PORT = Number(process.env.PORT || 8123);
const DBF = process.env.DBF || '/tmp/midad-preview.db';
const fresh = !existsSync(DBF);
const db = new DatabaseSync(DBF);
for (const f of ['db/schema.sql', 'db/progress.sql', 'db/learn.sql']) db.exec(await readFile(f, 'utf8'));

const uid = 'u-preview';
if (fresh) {
  db.prepare('INSERT INTO users (id,email,password_hash,name,role,status,created_at) VALUES (?,?,?,?,?,?,?)')
    .run(uid, 'soly@example.com', 'x', 'سولي', 'student', 'active', new Date().toISOString());
  db.prepare('INSERT INTO subscriptions (id,user_id,starts_at,ends_at,created_at) VALUES (?,?,?,?,?)')
    .run('s1', uid, new Date().toISOString(), new Date(Date.now() + 30 * 86400000).toISOString(), new Date().toISOString());
}

function prep(sql, args = []) {
  return {
    bind: (...a) => prep(sql, a),
    async first() { return db.prepare(sql).get(...args) ?? null; },
    async all() { return { results: db.prepare(sql).all(...args) }; },
    async run() { const r = db.prepare(sql).run(...args); return { meta: { last_row_id: Number(r.lastInsertRowid), changes: Number(r.changes) } }; },
  };
}
const env = { DB: { prepare: prep, batch: async (l) => Promise.all(l.map((s) => s.run())) }, SESSION_SECRET: 'x'.repeat(40) };
const user = process.env.GUEST === '1' ? null : db.prepare('SELECT id,email,name,phone,role,status,created_at FROM users WHERE id = ?').get(uid);

const mods = {
  'api/learn/state': await import('../functions/api/learn/state.js'),
  'api/learn/attempt': await import('../functions/api/learn/attempt.js'),
  'api/learn/review': await import('../functions/api/learn/review.js'),
  'api/learn/homework': await import('../functions/api/learn/homework.js'),
  'api/progress': await import('../functions/api/progress.js'),
};

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };

async function readBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return Buffer.concat(chunks).toString('utf8');
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1:' + PORT);
  let p = decodeURIComponent(url.pathname);

  // API
  const key = p.replace(/^\//, '');
  if (mods[key]) {
    const body = req.method === 'POST' ? await readBody(req) : '';
    const request = new Request('http://127.0.0.1:' + PORT + req.url, {
      method: req.method,
      headers: { 'content-type': 'application/json', origin: 'http://127.0.0.1:' + PORT },
      body: body || undefined,
    });
    const mod = mods[key];
    const fn = req.method === 'POST' ? mod.onRequestPost : mod.onRequestGet;
    if (!fn) { res.writeHead(405); res.end('method'); return; }
    const out = await fn({ request, env, data: { user } });
    const text = await out.text();
    res.writeHead(out.status, Object.fromEntries(out.headers));
    res.end(text);
    return;
  }

  // صفحة الدرس
  const m = p.match(/^\/lesson\/([^/]+)$/);
  if (m) {
    const mod = await import('../functions/lesson/[slug].js');
    const request = new Request('http://127.0.0.1:' + PORT + req.url);
    const out = await mod.onRequestGet({ request, env, data: { user }, params: { slug: m[1] } });
    const text = await out.text();
    res.writeHead(out.status, Object.fromEntries(out.headers));
    res.end(text);
    return;
  }

  if (p === '/') p = '/index.html';
  else if (!existsSync('.' + p) && existsSync('.' + p + '.html')) p = p + '.html';
  const f = '.' + p;
  if (!existsSync(f) || (await stat(f)).isDirectory()) {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end('<h1>404</h1>');
    return;
  }
  const ext = f.slice(f.lastIndexOf('.'));
  res.writeHead(200, { 'content-type': types[ext] || 'application/octet-stream' });
  res.end(await readFile(f));
}).listen(PORT, () => console.log('preview on', PORT));
