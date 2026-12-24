import { fail, json } from '../../_lib/util.js';

// كل طلبات الاشتراك (أدمن بس)
export async function onRequestGet({ env, data }) {
  if (!data.user) return fail('مش مسجّل دخول', 401);
  if (data.user.role !== 'admin') return fail('مش مسموح', 403);

  const { results } = await env.DB.prepare(
    `SELECT o.id, o.name, o.phone, o.plan_id, o.plan_name, o.days, o.amount, o.method, o.transfer_ref,
            o.status, o.created_at, o.activated_at, o.user_id,
            u.email AS user_email,
            (SELECT MAX(s.ends_at) FROM subscriptions s WHERE s.user_id = o.user_id) AS user_ends_at
     FROM orders o LEFT JOIN users u ON u.id = o.user_id
     ORDER BY CASE o.status WHEN 'pending' THEN 0 ELSE 1 END, o.created_at DESC
     LIMIT 200`
  ).all();

  const rows = results || [];
  return json({
    ok: true,
    orders: rows,
    counts: {
      total: rows.length,
      pending: rows.filter((r) => r.status === 'pending').length,
      activated: rows.filter((r) => r.status === 'activated').length,
    },
  });
}

export const onRequest = () => fail('method_not_allowed', 405);
