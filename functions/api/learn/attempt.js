import { json, fail, readJson, sameOrigin, str, accessOf } from '../../_lib/util.js';
import { lessons } from '../../_generated.js';
import {
  starsFor,
  xpForLesson,
  bump,
  seedVocab,
  ensureHomework,
  reviewDueCount,
  nextOf,
  dayKey,
  iso,
} from '../../_lib/learn.js';

// نهاية تمرين الدرس: نجوم + نقاط + واجب + الدرس اللي بعده
export async function onRequestPost({ request, env, data }) {
  if (!sameOrigin(request)) return fail('origin', 403);
  if (!data.user) return fail('unauthorized', 401);
  const uid = data.user.id;

  const body = await readJson(request);
  const slug = str(body?.slug, 120);
  const lesson = lessons[slug];
  if (!lesson) return fail('unknown_lesson', 404);

  const access = await accessOf(env, data.user);
  if (!access.active) return fail('locked', 403);

  const total = Math.max(0, Math.min(999, Number(body?.total) || 0));
  const score = Math.max(0, Math.min(total, Number(body?.score) || 0));
  const seconds = Math.max(0, Math.min(99999, Number(body?.seconds) || 0));
  const wrong = Array.isArray(body?.wrong)
    ? body.wrong.slice(0, 40).map((w) => ({
        q: str(w?.q, 300),
        correct: str(w?.correct, 160),
        wordKey: str(w?.wordKey, 200),
      }))
    : [];

  const stars = starsFor(score, total);
  const prev = await env.DB.prepare(
    'SELECT status, stars, best_score, best_total FROM learn_state WHERE user_id = ? AND lesson_slug = ?'
  )
    .bind(uid, slug)
    .first();
  const first = !prev || prev.status !== 'done';
  const xp = xpForLesson({ score, total, stars, first, seconds });
  const now = iso();
  const keepOld = !!prev && (prev.best_score || 0) > score;
  const bestScore = keepOld ? prev.best_score : score;
  const bestTotal = keepOld ? prev.best_total || total : total;

  await env.DB.prepare(
    `INSERT INTO learn_state (user_id, lesson_slug, status, best_score, best_total, stars, attempts, completed_at, last_at)
     VALUES (?, ?, 'done', ?, ?, ?, 1, ?, ?)
     ON CONFLICT(user_id, lesson_slug) DO UPDATE SET
       status = 'done',
       best_score = excluded.best_score,
       best_total = excluded.best_total,
       stars = MAX(learn_state.stars, excluded.stars),
       attempts = learn_state.attempts + 1,
       completed_at = COALESCE(learn_state.completed_at, excluded.completed_at),
       last_at = excluded.last_at`
  )
    .bind(uid, slug, bestScore, bestTotal || total, stars, now, now)
    .run();

  await env.DB.prepare(
    `INSERT INTO learn_attempts (user_id, lesson_slug, score, total, stars, xp, wrong_json, seconds, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(uid, slug, score, total, stars, xp, JSON.stringify(wrong), seconds, now)
    .run();

  await seedVocab(env, uid, lesson);

  // الكلمات اللي غلط فيها ترجع للمراجعة النهاردة
  for (const w of wrong) {
    if (!w.wordKey) continue;
    await env.DB.prepare(
      `UPDATE learn_vocab SET box = 0, due_on = ?, seen = seen + 1, wrong = wrong + 1, last_at = ?
        WHERE user_id = ? AND word_key = ?`
    )
      .bind(dayKey(), now, uid, w.wordKey)
      .run();
  }

  const st = await bump(env, uid, xp, 'lesson', slug);
  const vocabByEn = new Map((lesson.vocab || []).map((v) => [String(v.en).toLowerCase(), v.en]));
  const wrongEn = wrong
    .map((w) => (w.wordKey ? w.wordKey.split('::')[1] : vocabByEn.get(String(w.correct).toLowerCase()) || ''))
    .filter(Boolean);
  const homeworkId = await ensureHomework(env, uid, lesson, wrongEn);
  const reviewDue = await reviewDueCount(env, uid);
  const next = nextOf(slug);

  return json({
    ok: true,
    stars,
    xp,
    streak: st.streak,
    first,
    homeworkId,
    reviewDue,
    next: next ? { slug: next.slug, title: next.title } : null,
  });
}

export const onRequest = () => fail('method_not_allowed', 405);
