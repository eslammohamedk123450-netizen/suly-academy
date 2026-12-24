import { fail, json } from '../../_lib/util.js';

// أرقام لوحة الإدارة على /account — كلها حقيقية من D1 (أدمن بس)
export async function onRequestGet({ env, data }) {
  if (!data.user) return fail('مش مسجّل دخول', 401);
  if (data.user.role !== 'admin') return fail('مش مسموح', 403);

  const now = new Date().toISOString();
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
  const dayStart = new Date(Date.now() - 24 * 3600000).toISOString();

  const main = env.DB.prepare(
    `SELECT
       (SELECT COUNT(*) FROM users WHERE role = 'student')                       AS students,
       (SELECT COUNT(*) FROM users WHERE role = 'teacher')                       AS teachers,
       (SELECT COUNT(*) FROM users WHERE role = 'admin')                         AS admins,
       (SELECT COUNT(*) FROM users WHERE created_at >= ?1)                       AS new_users_week,
       (SELECT COUNT(*) FROM subscriptions WHERE ends_at > ?2)                   AS subs_active,
       (SELECT COUNT(DISTINCT user_id) FROM subscriptions WHERE ends_at > ?2)    AS subs_students,
       (SELECT COUNT(*) FROM subscriptions)                                      AS subs_total,
       (SELECT COUNT(*) FROM lesson_progress WHERE status = 'completed')         AS lessons_done,
       (SELECT COUNT(DISTINCT user_id) FROM lesson_progress)                     AS lessons_students,
       (SELECT COUNT(*) FROM learn_attempts)                                     AS attempts,
       (SELECT COUNT(DISTINCT user_id) FROM learn_attempts)                      AS learners,
       (SELECT COUNT(*) FROM learn_attempts WHERE created_at >= ?3)              AS attempts_24h,
       (SELECT COUNT(*) FROM learn_state WHERE status = 'done')                  AS lessons_done_learn,
       (SELECT COUNT(*) FROM learn_homework WHERE status = 'done')               AS homework_done,
       (SELECT COUNT(*) FROM learn_vocab)                                        AS vocab_words,
       (SELECT COALESCE(SUM(xp), 0) FROM learn_stats)                            AS xp_total`
  ).bind(weekAgo, now, dayStart);

  try {
    const r = await main.first();
    return json({ ok: true, now, stats: r || {} });
  } catch {
    return fail('تعذّر قراءة الأرقام', 500);
  }
}
