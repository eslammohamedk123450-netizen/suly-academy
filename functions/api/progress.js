import { json, fail, readJson, sameOrigin, str, nowIso } from '../_lib/util.js';
import { subscriptionOf, progressOf } from '../_lib/util.js';
import { lessons } from '../_generated.js';

// تسجيل إن الطالب خلّص الدرس — بيتنادى من صفحة الدرس بعد آخر سؤال
export async function onRequestPost({ request, env, data }) {
  if (!sameOrigin(request)) return fail('origin', 403);
  if (!data.user) return fail('unauthorized', 401);

  const body = await readJson(request);
  const slug = str(body?.slug, 120);
  if (!slug || !lessons[slug]) return fail('unknown_lesson', 404);

  const sub = await subscriptionOf(env, data.user.id);
  if (!sub.active) return fail('locked', 403);

  const score = Math.max(0, Math.min(999, Number(body?.score) || 0));
  const total = Math.max(0, Math.min(999, Number(body?.total) || 0));
  const now = nowIso();

  await env.DB.prepare(
    `INSERT INTO lesson_progress (user_id, lesson_slug, status, score, total, attempts, completed_at, updated_at)
     VALUES (?, ?, 'completed', ?, ?, 1, ?, ?)
     ON CONFLICT(user_id, lesson_slug) DO UPDATE SET
       status = 'completed',
       score = excluded.score,
       total = excluded.total,
       attempts = lesson_progress.attempts + 1,
       completed_at = COALESCE(lesson_progress.completed_at, excluded.completed_at),
       updated_at = excluded.updated_at`
  ).bind(data.user.id, slug, score, total, now, now).run();

  const row = await progressOf(env, data.user.id, slug);
  return json({ ok: true, progress: row });
}

export const onRequestGet = () => fail('method_not_allowed', 405);
