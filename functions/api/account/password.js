import { fail, json, readJson, sameOrigin } from '../../_lib/util.js';
import { hashPassword, verifyPassword, createSession, sessionCookie, sessionSecret } from '../../_lib/auth.js';

// تغيير كلمة السر للحساب نفسه (محتاج كلمة السر الحالية)
export async function onRequestPost({ request, env, data }) {
  if (!sameOrigin(request)) return fail('طلب مرفوض', 403);
  if (!data.user) return fail('مش مسجّل دخول', 401);

  const body = await readJson(request);
  if (!body) return fail('بيانات غير صحيحة');

  const current = typeof body.current === 'string' ? body.current : '';
  const next = typeof body.next === 'string' ? body.next : '';
  if (!current || !next) return fail('اكتب كلمة السر الحالية والجديدة');
  if (next.length < 8) return fail('كلمة السر الجديدة لازم 8 حروف أو أرقام على الأقل');
  if (next.length > 200) return fail('كلمة السر طويلة أوي');
  if (next === current) return fail('كلمة السر الجديدة لازم تكون مختلفة');

  const row = await env.DB.prepare('SELECT password_hash FROM users WHERE id = ?').bind(data.user.id).first();
  if (!row) return fail('الحساب مش موجود', 404);
  if (!(await verifyPassword(current, row.password_hash))) return fail('كلمة السر الحالية مش صح', 401);

  const hash = await hashPassword(next);
  await env.DB.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(hash, data.user.id).run();

  // جلسة جديدة بعد التغيير
  const token = await createSession(data.user.id, sessionSecret(env));
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie(token) });
}

export const onRequest = () => fail('method not allowed', 405);
