import { fail, json, sameOrigin, audit } from '../../../../_lib/util.js';
import { hashPassword } from '../../../../_lib/auth.js';

// كلمة سر مؤقتة للمستخدم (بديل إعادة التعيين بالإيميل لحد ما يبقى فيه خدمة إيميل)
export async function onRequestPost({ request, env, data, params }) {
  if (!sameOrigin(request)) return fail('طلب مرفوض', 403);
  if (!data.user) return fail('مش مسجّل دخول', 401);
  if (data.user.role !== 'admin') return fail('مش مسموح', 403);

  const id = String(params.id || '');
  const target = await env.DB.prepare('SELECT id, email FROM users WHERE id = ?').bind(id).first();
  if (!target) return fail('المستخدم مش موجود', 404);

  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  const temp = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');

  await env.DB.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(await hashPassword(temp), id).run();
  await audit(env, { adminId: data.user.id, action: 'temp_password', targetUserId: id, detail: 'كلمة سر مؤقتة' });

  return json({ ok: true, email: target.email, temp_password: temp });
}

export const onRequest = () => fail('method not allowed', 405);
