import { readSession, sessionSecret } from './_lib/auth.js';

// هيدرز أمان لكل الردود + تحميل المستخدم + رندر حالة الدخول على السيرفر
const esc = (s) =>
  String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const isAssetPath = (p) => /\.(css|js|mjs|json|png|jpe?g|svg|ico|webmanifest|mp3|mp4|webm|woff2?|txt|xml|map)$/i.test(p);

const authAct = (user) =>
  (user.role === 'admin' ? '<a class="login-link admin-link" href="/admin">الإدارة</a>' : '') +
  '<a class="btn-cta" href="/account">حسابي</a>';

const authMm = (user) =>
  '<a class="btn soft" href="/account">حسابي</a>' +
  (user.role === 'admin'
    ? '<a class="btn primary" href="/admin">الإدارة</a>'
    : '<a class="btn primary" href="#" data-logout>خروج</a>');

// بنستبدل زرارات الهيدر بحالتها الصح قبل ما الصفحة توصل للمتصفح — مفيش فلاشة
async function withAuthHeader(res, user) {
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('text/html')) return res;
  let html;
  try {
    html = await res.text();
  } catch {
    return res;
  }
  html = html
    .replace(/<!--AUTH_ACT-->[\s\S]*?<!--\/AUTH_ACT-->/, `<!--AUTH_ACT-->${authAct(user)}<!--/AUTH_ACT-->`)
    .replace(/<!--AUTH_MM-->[\s\S]*?<!--\/AUTH_MM-->/, `<!--AUTH_MM-->${authMm(user)}<!--/AUTH_MM-->`);
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.set('cache-control', 'private, no-store');
  return new Response(html, { status: res.status, statusText: res.statusText, headers });
}

export async function onRequest(context) {
  const { request, env, next, data } = context;
  const url = new URL(request.url);

  data.user = null;

  if (!isAssetPath(url.pathname)) {
    try {
      const session = await readSession(request, sessionSecret(env));
      if (session) {
        const row = await env.DB.prepare(
          'SELECT id, email, name, phone, role, status, created_at, google_sub FROM users WHERE id = ?'
        ).bind(session.uid).first();
        if (row && row.status === 'active') data.user = row;
      }
    } catch {
      data.user = null;
    }
  }

  const res = await next();
  const isApi = url.pathname.startsWith('/api/');
  let out;
  if (data.user && !isApi) out = await withAuthHeader(res, data.user);
  else out = new Response(res.body, res);
  out.headers.set('x-content-type-options', 'nosniff');
  out.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  out.headers.set('x-frame-options', 'SAMEORIGIN');
  if (isApi) out.headers.set('cache-control', 'no-store');
  return out;
}
