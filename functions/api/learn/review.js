import { json, fail, readJson, sameOrigin, str } from '../../_lib/util.js';
import { lessons } from '../../_generated.js';
import { reviewQueue, srsNext, bump, xpForReview, reviewDueCount, iso } from '../../_lib/learn.js';

// قائمة كلمات الحفظ المستحقة النهاردة
export async function onRequestGet({ env, data }) {
  if (!data.user) return fail('unauthorized', 401);
  const rows = await reviewQueue(env, data.user.id, 12);
  const cards = rows.map((r) => {
    const l = lessons[r.lesson_slug];
    const w = (l?.vocab || []).find((v) => String(v.en).toLowerCase() === String(r.en).toLowerCase());
    return {
      key: r.word_key,
      en: r.en,
      ar: r.ar,
      say: w?.say || '',
      box: r.box,
      lessonTitle: l ? `${l.title} · ${l.levelCode || ''}` : '',
    };
  });
  return json({ ok: true, cards, due: await reviewDueCount(env, data.user.id) });
}

// نتيجة المراجعة: كل كلمة عرفها/مش عارف → الصندوق اللي بعده
export async function onRequestPost({ request, env, data }) {
  if (!sameOrigin(request)) return fail('origin', 403);
  if (!data.user) return fail('unauthorized', 401);
  const uid = data.user.id;
  const body = await readJson(request);
  const results = Array.isArray(body?.results) ? body.results.slice(0, 60) : [];
  if (!results.length) return fail('empty', 400);

  let correct = 0;
  for (const r of results) {
    const key = str(r?.key, 200);
    if (!key) continue;
    const ok = !!r?.ok;
    if (ok) correct++;
    const row = await env.DB.prepare('SELECT box FROM learn_vocab WHERE user_id = ? AND word_key = ?')
      .bind(uid, key)
      .first();
    if (!row) continue;
    const next = srsNext(row.box || 0, ok);
    await env.DB.prepare(
      `UPDATE learn_vocab SET box = ?, due_on = ?, seen = seen + 1,
         correct = correct + ?, wrong = wrong + ?, last_at = ?
       WHERE user_id = ? AND word_key = ?`
    )
      .bind(next.box, next.dueOn, ok ? 1 : 0, ok ? 0 : 1, iso(), uid, key)
      .run();
  }

  const xp = xpForReview(correct);
  const st = await bump(env, uid, xp, 'review', new Date().toISOString().slice(0, 10) + '-' + results.length);
  return json({ ok: true, xp, streak: st.streak, correct, total: results.length, due: await reviewDueCount(env, uid) });
}

export const onRequest = () => fail('method_not_allowed', 405);
