import { fail, json, readJson, sameOrigin, nowIso, uuid, audit } from '../../../_lib/util.js';

// تفعيل طلب: بندوّر على المستخدم (بالربط أو الموبايل) وبنضيف الاشتراك
export async function onRequestPost({ request, env, data }) {
  if (!sameOrigin(request)) return fail('origin', 403);
  if (!data.user) return fail('مش مسجّل دخول', 401);
  if (data.user.role !== 'admin') return fail('مش مسموح', 403);

  const body = await readJson(request);
  const id = String(body?.id || '').trim();
  if (!id) return fail('bad_id', 400);

  const order = await env.DB.prepare('SELECT * FROM orders WHERE id = ?').bind(id).first();
  if (!order) return fail('الطلب مش موجود', 404);
  if (order.status === 'activated') return fail('الطلب ده متفعل قبل كده', 409);

  // مين المستخدم؟ الربط، أو الموبايل، أو الإيميل اللي في الحساب
  let user = null;
  if (order.user_id) {
    user = await env.DB.prepare('SELECT id, email, role FROM users WHERE id = ?').bind(order.user_id).first();
  }
  if (!user) {
    user = await env.DB.prepare(
      `SELECT id, email, role FROM users WHERE replace(replace(phone,' ',''),'+20','0') = ? LIMIT 1`
    ).bind(order.phone).first();
  }
  if (!user) return fail('مفيش حساب على الموقع بالرقم ده — اعمل حساب للعميل الأول أو اربطه', 422);

  const now = nowIso();
  const current = await env.DB.prepare(
    'SELECT MAX(ends_at) AS ends_at FROM subscriptions WHERE user_id = ?'
  ).bind(user.id).first();
  const base = current?.ends_at && current.ends_at > now ? current.ends_at : now;
  const ends = new Date(new Date(base).getTime() + Number(order.days || 30) * 86400000).toISOString();

  await env.DB.prepare(
    `INSERT INTO subscriptions (id, user_id, starts_at, ends_at, note, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    uuid(), user.id, now, ends,
    `طلب ${order.plan_name} — ${order.phone}${order.transfer_ref ? ' — عملية ' + order.transfer_ref : ''}`,
    now, data.user.id
  ).run();

  await env.DB.prepare(
    `UPDATE orders SET status = 'activated', activated_at = ?, activated_by = ?, user_id = ? WHERE id = ?`
  ).bind(now, data.user.id, user.id, id).run();

  await audit(env, { adminId: data.user.id, action: 'order.activate', targetUserId: user.id, detail: `${order.plan_name} / ${order.amount} / ${order.phone}` });

  return json({ ok: true, user: { id: user.id, email: user.email }, ends_at: ends, order_id: id });
}

export const onRequest = () => fail('method_not_allowed', 405);
