import { readSession, sessionSecret } from './_lib/auth.js';

// هيدرز أمان لكل الردود + تحميل المستخدم للمسارات اللي محتاجاه
export async function onRequest(context) {
  const { request, env, next, data } = context;
  const url = new URL(request.url);

  data.user = null;

  const needsUser = url.pathname.startsWith('/api/') || url.pathname.startsWith('/lesson/');
  if (needsUser) {
    try {
      const session = await readSession(request, sessionSecret(env));
      if (session) {
        const row = await env.DB.prepare(
          'SELECT id, email, name, phone, role, status, created_at FROM users WHERE id = ?'
        ).bind(session.uid).first();
        if (row && row.status === 'active') data.user = row;
      }
    } catch {
      data.user = null;
    }
  }

  const res = await next();
  const out = new Response(res.body, res);
  out.headers.set('x-content-type-options', 'nosniff');
  out.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  out.headers.set('x-frame-options', 'SAMEORIGIN');
  if (url.pathname.startsWith('/api/')) out.headers.set('cache-control', 'no-store');
  return out;
}
