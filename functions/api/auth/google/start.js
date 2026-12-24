import { str } from '../../../_lib/util.js';

const safeNext = (v) => {
  const s = str(v, 200);
  return s && s.startsWith('/') && !s.startsWith('//') ? s : '/account';
};
const rand = () => {
  const b = crypto.getRandomValues(new Uint8Array(16));
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
};

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const clientId = env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return new Response(null, { status: 302, headers: { location: '/login?error=google', 'cache-control': 'no-store' } });
  }
  const state = rand();
  const next = safeNext(url.searchParams.get('next'));
  const p = new URLSearchParams({
    client_id: String(clientId),
    redirect_uri: `https://${url.host}/api/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });
  return new Response(null, {
    status: 302,
    headers: {
      location: `https://accounts.google.com/o/oauth2/v2/auth?${p.toString()}`,
      'set-cookie': `mm_oauth=${state}.${encodeURIComponent(next)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      'cache-control': 'no-store',
    },
  });
}
