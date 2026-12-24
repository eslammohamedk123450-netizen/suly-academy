import { fail, json } from '../../../_lib/util.js';

// تفاصيل مستخدم واحد + اشتراكاته + سجل الإجراءات عليه
export async function onRequestGet({ env, data, params }) {
  if (!data.user) return fail('مش مسجّل دخول', 401);
  if (data.user.role !== 'admin') return fail('مش مسموح', 403);

  const id = String(params.id || '');
  const user = await env.DB.prepare(
    'SELECT id, email, name, phone, role, status, created_at FROM users WHERE id = ?'
  ).bind(id).first();
  if (!user) return fail('المستخدم مش موجود', 404);

  const subs = await env.DB.prepare(
    'SELECT id, starts_at, ends_at, note, created_at FROM subscriptions WHERE user_id = ? ORDER BY created_at DESC LIMIT 50'
  ).bind(id).all();

  const auditRows = await env.DB.prepare(
    'SELECT action, detail, created_at, admin_id FROM admin_audit WHERE target_user_id = ? ORDER BY created_at DESC LIMIT 50'
  ).bind(id).all();

  const now = new Date().toISOString();
  const latest = (subs.results || [])[0] || null;

  return json({
    ok: true,
    user: { ...user, active: !!(latest && latest.ends_at > now), ends_at: latest ? latest.ends_at : null },
    subscriptions: subs.results || [],
    audit: auditRows.results || [],
  });
}

export const onRequest = () => fail('method not allowed', 405);
