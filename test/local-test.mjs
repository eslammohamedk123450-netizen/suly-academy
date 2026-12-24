// اختبار محلي للمنطق: SQLite حقيقي (node:sqlite) + شيم لـ D1
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

const db = new DatabaseSync(':memory:');
for (const f of ['db/schema.sql', 'db/progress.sql', 'db/learn.sql']) {
  db.exec(readFileSync(f, 'utf8'));
}

function prep(sql, args = []) {
  const st = {
    _args: args,
    bind(...a) { return prep(sql, a); },
    async first() { const r = db.prepare(sql).get(...st._args); return r ?? null; },
    async all() { return { results: db.prepare(sql).all(...st._args) }; },
    async run() {
      const r = db.prepare(sql).run(...st._args);
      return { meta: { last_row_id: Number(r.lastInsertRowid), changes: Number(r.changes) } };
    },
  };
  return st;
}
const env = { DB: { prepare: prep, batch: async (list) => Promise.all(list.map((s) => s.run())) } };

const uid = 'u-test-1';
db.prepare('INSERT INTO users (id,email,password_hash,name,role,status,created_at) VALUES (?,?,?,?,?,?,?)')
  .run(uid, 't@example.com', 'x', 'طالب تجربة', 'student', 'active', new Date().toISOString());
const now = new Date().toISOString();
db.prepare('INSERT INTO subscriptions (id,user_id,starts_at,ends_at,created_at) VALUES (?,?,?,?,?)')
  .run('s1', uid, now, new Date(Date.now() + 30 * 86400000).toISOString(), now);

const data = { user: { id: uid, name: 'طالب تجربة', email: 't@example.com' } };
const req = (body) => new Request('https://midad.academy.suly.cloud/api/learn/x', {
  method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://midad.academy.suly.cloud' },
  body: JSON.stringify(body),
});
const GET = (q = '') => new Request('https://midad.academy.suly.cloud/api/learn/homework' + q);

const attempt = await import('../functions/api/learn/attempt.js');
const state = await import('../functions/api/learn/state.js');
const review = await import('../functions/api/learn/review.js');
const homework = await import('../functions/api/learn/homework.js');

const out = (r) => r.json();
const show = (label, o) => console.log(label, JSON.stringify(o));

// 1) أول محاولة: 15/17 → 2 نجوم
let r = await out(await attempt.onRequestPost({ request: req({ slug: 'a1-1-greetings', score: 15, total: 17, seconds: 240, wrong: [{ q: 'How ___ you?', correct: 'are' }] }), env, data }));
show('attempt1', r);

// 2) الحالة
let st = await out(await state.onRequestGet({ request: GET(), env, data }));
show('state', { stats: st.stats, current: st.current?.slug, units: st.path.map(u => [u.code, u.done + '/' + u.total]), reviewDue: st.reviewDue, homeworkDue: st.homeworkDue });

// 3) المراجعة
let rq = await out(await review.onRequestGet({ request: GET(), env, data }));
show('reviewQueue', { n: rq.cards.length, first: rq.cards[0] });
let rv = await out(await review.onRequestPost({ request: req({ results: rq.cards.slice(0, 4).map((c, i) => ({ key: c.key, ok: i % 2 === 0 })) }), env, data }));
show('reviewPost', rv);

// 4) الواجب: قراءة + تصحيح مهمة + تسليم
let hw = await out(await homework.onRequestGet({ request: GET('?id=' + r.homeworkId), env, data }));
show('hw', { id: hw.homework.id, total: hw.homework.total, first: hw.homework.items[0] });
let chk = await out(await homework.onRequestPost({ request: req({ id: r.homeworkId, check: { i: 0, value: 'WRONG ANSWER' } }), env, data }));
show('hwCheckBad', chk);
let chk2 = await out(await homework.onRequestPost({ request: req({ id: r.homeworkId, check: { i: 0, value: hw.homework.items[0].q.includes('اكتب بالإنجليزي') ? 'hello' : 'x' } }), env, data }));
show('hwCheckMaybe', chk2);
let done = await out(await homework.onRequestPost({ request: req({ id: r.homeworkId, answers: [{ i: 0, ok: true }, { i: 1, ok: false }] }), env, data }));
show('hwDone', done);

// 5) محاولة تانية أحسن: 17/17 → 3 نجوم
r = await out(await attempt.onRequestPost({ request: req({ slug: 'a1-1-greetings', score: 17, total: 17, seconds: 300, wrong: [] }), env, data }));
show('attempt2', r);
st = await out(await state.onRequestGet({ request: GET(), env, data }));
show('state2', { stats: st.stats, done: st.doneCount + '/' + st.totalCount, current: st.current?.slug, path: st.path.map(u => ({ code: u.code, done: u.done, pct: u.pct, lessons: u.lessons })) });

// 6) من غير تسجيل دخول
const anon = await state.onRequestGet({ request: GET(), env, data: { user: null } });
console.log('anon status', anon.status);
