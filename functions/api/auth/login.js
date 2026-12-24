import { fail, json, readJson, sameOrigin, str, ipOf, recordAttempt, tooMany, subscriptionOf, publicUser } from '../../_lib/util.js';
import { verifyPassword, burnTime, createSession, sessionCookie, sessionSecret } from '../../_lib/auth.js';

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return fail('طلب مرفوض', 403);

  const body = await readJson(request);
  if (!body) return fail('بيانات غير صحيحة');

  const email = str(body.email, 160).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || !password) return fail('اكتب الإيميل وكلمة السر');

  const ip = ipOf(request);
  if (await tooMany(env, { email, ip })) {
    return fail('محاولات دخول كتير. استنى ربع ساعة وجرّب تاني.', 429);
  }

  const user = await env.DB.prepare(
    'SELECT id, email, name, phone, role, status, password_hash, created_at FROM users WHERE email = ?'
  ).bind(email).first();

  if (!user) {
    await burnTime(password);
    await recordAttempt(env, { email, ip, ok: 0 });
    return fail('الإيميل أو كلمة السر مش صح', 401);
  }

  const ok = await verifyPassword(password, user.password_hash);
  if (!ok) {
    await recordAttempt(env, { email, ip, ok: 0 });
    return fail('الإيميل أو كلمة السر مش صح', 401);
  }
  if (user.status !== 'active') {
    await recordAttempt(env, { email, ip, ok: 0 });
    return fail('الحساب ده موقوف. كلّمنا على info@suly.cloud', 403);
  }

  await recordAttempt(env, { email, ip, ok: 1 });
  const sub = await subscriptionOf(env, user.id);
  const token = await createSession(user.id, sessionSecret(env));

  return json({ ok: true, user: publicUser(user, sub) }, 200, { 'set-cookie': sessionCookie(token) });
}

export const onRequest = () => fail('method not allowed', 405);
