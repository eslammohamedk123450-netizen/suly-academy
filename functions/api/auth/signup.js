import { fail, json, readJson, sameOrigin, str, EMAIL_RE, uuid, nowIso, ipOf, recordAttempt, tooMany, subscriptionOf, publicUser } from '../../_lib/util.js';
import { hashPassword, createSession, sessionCookie, sessionSecret } from '../../_lib/auth.js';

export async function onRequestPost({ request, env, data }) {
  if (!sameOrigin(request)) return fail('طلب مرفوض', 403);

  const body = await readJson(request);
  if (!body) return fail('بيانات غير صحيحة');

  const name = str(body.name, 60);
  const email = str(body.email, 160).toLowerCase();
  const phone = str(body.phone, 24);
  const password = typeof body.password === 'string' ? body.password : '';

  if (name.length < 2) return fail('اكتب اسمك (حرفين على الأقل)');
  if (!EMAIL_RE.test(email)) return fail('الإيميل مش صحيح');
  if (phone && !/^[0-9+\s-]{6,24}$/.test(phone)) return fail('رقم الموبايل مش صحيح');
  if (password.length < 8) return fail('كلمة السر لازم 8 حروف أو أرقام على الأقل');
  if (password.length > 200) return fail('كلمة السر طويلة أوي');

  const ip = ipOf(request);
  if (await tooMany(env, { ip, minutes: 60, maxIp: 30 })) {
    return fail('محاولات كتير من نفس الجهاز. جرّب بعد شوية.', 429);
  }

  const existing = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
  if (existing) return fail('الإيميل ده مستخدم بالفعل. جرّب تسجيل الدخول.', 409);

  const id = uuid();
  const hash = await hashPassword(password);
  try {
    await env.DB.prepare(
      `INSERT INTO users (id, email, password_hash, name, phone, role, status, created_at)
       VALUES (?, ?, ?, ?, ?, 'student', 'active', ?)`
    ).bind(id, email, hash, name, phone || null, nowIso()).run();
  } catch {
    return fail('الإيميل ده مستخدم بالفعل. جرّب تسجيل الدخول.', 409);
  }

  await recordAttempt(env, { email, ip, ok: 1 });

  const user = await env.DB.prepare(
    'SELECT id, email, name, phone, role, status, created_at FROM users WHERE id = ?'
  ).bind(id).first();
  const sub = await subscriptionOf(env, id);
  const token = await createSession(id, sessionSecret(env));

  return json({ ok: true, user: publicUser(user, sub) }, 201, { 'set-cookie': sessionCookie(token) });
}

export const onRequest = () => fail('method not allowed', 405);
