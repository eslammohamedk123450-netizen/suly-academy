import { fail, json } from '../../_lib/util.js';

// قائمة المستخدمين + البحث (أدمن بس)
export async function onRequestGet({ request, env, data }) {
  if (!data.user) return fail('مش مسجّل دخول', 401);
  if (data.user.role !== 'admin') return fail('مش مسموح', 403);

  const q = (new URL(request.url).searchParams.get('q') || '').trim().slice(0, 60);
  const like = `%${q}%`;
  const now = new Date().toISOString();

  const stmt = q
    ? env.DB.prepare(
        `SELECT u.id, u.email, u.name, u.phone, u.role, u.status, u.created_at,
                (SELECT MAX(s.ends_at) FROM subscriptions s WHERE s.user_id = u.id) AS ends_at
         FROM users u
         WHERE u.email LIKE ?1 OR u.name LIKE ?1 OR u.phone LIKE ?1
         ORDER BY u.created_at DESC LIMIT 200`
      ).bind(like)
    : env.DB.prepare(
        `SELECT u.id, u.email, u.name, u.phone, u.role, u.status, u.created_at,
                (SELECT MAX(s.ends_at) FROM subscriptions s WHERE s.user_id = u.id) AS ends_at
         FROM users u ORDER BY u.created_at DESC LIMIT 200`
      );

  const { results } = await stmt.all();
  const users = (results || []).map((u) => ({
    ...u,
    active: !!(u.ends_at && u.ends_at > now),
  }));

  return json({
    ok: true,
    now,
    users,
    counts: {
      total: users.length,
      active: users.filter((u) => u.active).length,
      expired: users.filter((u) => !u.active && u.ends_at).length,
      none: users.filter((u) => !u.ends_at).length,
    },
  });
}

export const onRequest = () => fail('method not allowed', 405);
