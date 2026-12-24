import { json, fail, readJson, sameOrigin, str } from '../../_lib/util.js';
import { xpForHomework, bump, iso } from '../../_lib/learn.js';

// GET /api/learn/homework            → كل الواجبات
// GET /api/learn/homework?id=12      → واجب واحد بمهامه
export async function onRequestGet({ request, env, data }) {
  if (!data.user) return fail('unauthorized', 401);
  const uid = data.user.id;
  const id = Number(new URL(request.url).searchParams.get('id'));

  if (id) {
    const row = await env.DB.prepare('SELECT * FROM learn_homework WHERE id = ? AND user_id = ?').bind(id, uid).first();
    if (!row) return fail('not_found', 404);
    let items = [];
    try {
      items = JSON.parse(row.items_json);
    } catch {
      items = [];
    }
    // مبنبعتش الإجابات قبل ما الطالب يجاوب
    return json({
      ok: true,
      homework: {
        id: row.id,
        title: row.title,
        lessonSlug: row.lesson_slug,
        dueOn: row.due_on,
        status: row.status,
        score: row.score,
        total: row.total,
        items: items.map((it) => ({
          type: it.type,
          kindLabel: it.kindLabel,
          q: it.q,
          sub: it.sub || '',
          words: it.words || null,
        })),
      },
    });
  }

  const rows = await env.DB.prepare(
    `SELECT id, lesson_slug, title, due_on, total, score, status, created_at, completed_at
       FROM learn_homework WHERE user_id = ? ORDER BY (status = 'open') DESC, due_on ASC LIMIT 30`
  )
    .bind(uid)
    .all();
  return json({ ok: true, homework: rows.results || [] });
}

const norm = (s) =>
  String(s ?? '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[.!?،؟,:;"“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// POST /api/learn/homework  { id, check:{ i, value } }  → تصحيح مهمة واحدة (الإجابة بتفضل على السيرفر)
// POST /api/learn/homework  { id, answers:[{ i, ok }] } → تسليم الواجب
export async function onRequestPost({ request, env, data }) {
  if (!sameOrigin(request)) return fail('origin', 403);
  if (!data.user) return fail('unauthorized', 401);
  const uid = data.user.id;
  const body = await readJson(request);
  const id = Number(body?.id);
  const answers = Array.isArray(body?.answers) ? body.answers.slice(0, 40) : [];
  if (!id) return fail('bad_id', 400);

  const row = await env.DB.prepare('SELECT * FROM learn_homework WHERE id = ? AND user_id = ?').bind(id, uid).first();
  if (!row) return fail('not_found', 404);

  // تصحيح مهمة واحدة
  if (body?.check && typeof body.check === 'object') {
    let items = [];
    try {
      items = JSON.parse(row.items_json);
    } catch {}
    const idx = Number(body.check.i);
    const it = items[idx];
    if (!it) return fail('bad_item', 400);
    const accepted = (it.accept && it.accept.length ? it.accept : [it.answer]).map(norm);
    const value = norm(body.check.value);
    return json({ ok: true, right: accepted.includes(value), model: it.answer || '' });
  }

  if (row.status === 'done') return json({ ok: true, already: true, xp: 0, score: row.score, total: row.total });

  let total = row.total;
  try {
    total = JSON.parse(row.items_json).length || total;
  } catch {}
  const score = Math.min(total, answers.filter((a) => a && a.ok).length);
  const xp = xpForHomework(score, total);

  await env.DB.prepare(
    `UPDATE learn_homework SET status = 'done', score = ?, total = ?, completed_at = ? WHERE id = ? AND user_id = ?`
  )
    .bind(score, total, iso(), id, uid)
    .run();

  const st = await bump(env, uid, xp, 'homework', String(id));
  return json({ ok: true, xp, score, total, streak: st.streak });
}

export const onRequest = () => fail('method_not_allowed', 405);
