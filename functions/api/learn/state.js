import { json, fail } from '../../_lib/util.js';
import { lessons } from '../../_generated.js';
import { statsOf, pathState, reviewDueCount, homeworkDueCount, seedVocab } from '../../_lib/learn.js';

// حالة المسار كاملة للطالب: النقاط والستريك + خريطة الدروس + المستحق عليه
export async function onRequestGet({ env, data }) {
  if (!data.user) return fail('unauthorized', 401);
  const uid = data.user.id;
  try {
    return await build(env, data, uid);
  } catch (e) {
    // الجداول لسه مش موجودة (migration ما اتطبّقتش) — بنقولها بوضوح بدل 500
    return fail('setup', 503, { detail: String(e && e.message ? e.message : e).slice(0, 200) });
  }
}

async function build(env, data, uid) {

  // أول مرة: بنزرع كلمات الحفظ للدروس اللي خلّصها قبل النظام ده
  try {
    const have = await env.DB.prepare('SELECT COUNT(*) AS n FROM learn_vocab WHERE user_id = ?').bind(uid).first();
    if (!have?.n) {
      const done = await env.DB.prepare(
        `SELECT lesson_slug FROM learn_state WHERE user_id = ? AND status = 'done'
         UNION SELECT lesson_slug FROM lesson_progress WHERE user_id = ? AND status = 'completed'`
      )
        .bind(uid, uid)
        .all();
      for (const r of done.results || []) {
        const l = lessons[r.lesson_slug];
        if (l) await seedVocab(env, uid, l);
      }
    }
  } catch {
    /* لو الجداول لسه مش موجودة، منكسرش الصفحة */
  }

  const [stats, path, reviewDue, homeworkDue] = await Promise.all([
    statsOf(env, uid),
    pathState(env, uid),
    reviewDueCount(env, uid),
    homeworkDueCount(env, uid),
  ]);

  return json({
    ok: true,
    user: { name: data.user.name, email: data.user.email },
    stats,
    path: path.units,
    current: path.current,
    doneCount: path.doneCount,
    totalCount: path.totalCount,
    reviewDue,
    homeworkDue,
  });
}

export const onRequest = () => fail('method_not_allowed', 405);
