import { nowIso, uuid } from '../../../_lib/util.js';
import { createSession, sessionCookie, sessionSecret } from '../../../_lib/auth.js';

const go = (location, extra = {}) =>
  new Response(null, {
    status: 302,
    headers: { location, 'cache-control': 'no-store', ...extra },
  });

const cookieOf = (request, name) => {
  const raw = request.headers.get('cookie') || '';
  const hit = raw.split(';').map((c) => c.trim()).find((c) => c.startsWith(name + '='));
  return hit ? hit.slice(name.length + 1) : '';
};

const b64json = (s) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const fail = (code) => go(`/login?error=${code}`, { 'set-cookie': 'mm_oauth=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' });

  if (url.searchParams.get('error')) return fail('google_cancelled');
  const code = url.searchParams.get('code') || '';
  const state = url.searchParams.get('state') || '';
  if (!code || !state) return fail('google');

  // CSRF: الحالة اللي طلعت من عندنا لازم ترجع زي ما هي
  const raw = cookieOf(request, 'mm_oauth');
  const [savedState, encNext] = raw.split('.');
  if (!savedState || savedState !== state) return fail('google_state');
  let next = '/account';
  try {
    const n = decodeURIComponent(encNext || '');
    if (n.startsWith('/') && !n.startsWith('//')) next = n;
  } catch {}

  const clientId = env.GOOGLE_CLIENT_ID;
  const clientSecret = env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) return fail('google');

  // تبديل الكود بتوكن
  let tok;
  try {
    const res = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: String(clientId),
        client_secret: String(clientSecret),
        redirect_uri: `https://${url.host}/api/auth/google/callback`,
        grant_type: 'authorization_code',
      }),
    });
    tok = await res.json();
  } catch {
    return fail('google');
  }
  if (!tok || !tok.id_token) return fail('google');

  // التوكن جاي مباشرة من جوجل على TLS، فبنقرا الـ id_token ونتأكد من صاحبه
  let claims;
  try {
    claims = b64json(String(tok.id_token).split('.')[1]);
  } catch {
    return fail('google');
  }
  const audOk = String(claims.aud) === String(clientId);
  const issOk = ['https://accounts.google.com', 'accounts.google.com'].includes(String(claims.iss));
  const expOk = Number(claims.exp) * 1000 > Date.now();
  if (!audOk || !issOk || !expOk) return fail('google');

  const email = String(claims.email || '').toLowerCase().trim();
  if (!email || claims.email_verified === false) return fail('google_email');

  const sub = String(claims.sub || '');
  const name = String(claims.name || '').slice(0, 80) || email.split('@')[0];

  // المستخدم موجود؟ بالإيميل أو بمعرّف جوجل
  let user = await env.DB.prepare('SELECT id, email, role, status, google_sub FROM users WHERE email = ?').bind(email).first();
  if (!user && sub) {
    user = await env.DB.prepare('SELECT id, email, role, status, google_sub FROM users WHERE google_sub = ?').bind(sub).first();
  }

  if (user) {
    if (user.status !== 'active') return fail('google_status');
    if (!user.google_sub && sub) {
      await env.DB.prepare('UPDATE users SET google_sub = ? WHERE id = ?').bind(sub, user.id).run();
    }
  } else {
    const id = uuid();
    const now = nowIso();
    // حساب جوجل مش بياخد كلمة سر — القيمة دي مستحيل تعدّي التحقق
    const noPassword = 'google-only$0$AA==$AA==';
    await env.DB.prepare(
      `INSERT INTO users (id, email, name, phone, role, status, password_hash, google_sub, created_at)
       VALUES (?, ?, ?, NULL, 'student', 'active', ?, ?, ?)`
    ).bind(id, email, name, noPassword, sub || null, now).run();
    user = { id, email, role: 'student', status: 'active' };
  }

  const token = await createSession(user.id, sessionSecret(env));
  return go(next, {
    'set-cookie': `${sessionCookie(token)}; Max-Age=2592000`,
  });
}
