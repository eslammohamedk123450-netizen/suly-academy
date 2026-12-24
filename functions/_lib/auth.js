// كلمات السر والجلسات
// - التخزين: PBKDF2-SHA256، 210,000 دورة، ملح عشوائي لكل مستخدم (WebCrypto)
// - الجلسة: كوكي موقّع HMAC-SHA256، HttpOnly + Secure + SameSite=Lax
// Cloudflare Workers بيحدّ PBKDF2 بـ 100,000 دورة كحد أقصى، فبنستخدم
// PBKDF2-SHA512 (أثقل من SHA-256 لكل دورة) بالحد الأقصى المسموح.
const ITER = 100000;
const SCHEME = 'pbkdf2-sha512';
const HASH = 'SHA-512';
const BITS = 512;
const enc = new TextEncoder();
const COOKIE = 'mm_session';
const SESSION_DAYS = 30;

const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const ub64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const b64url = (buf) => b64(buf).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ub64url = (s) => ub64(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));

// هاش وهمي عشان مقارنة الوقت لما الإيميل مش موجود (منع تسريب وجود الحساب بالتوقيت)
const DUMMY = 'pbkdf2-sha512$100000$7ENGWty/88Li8OGO4gEgWQ==$NErTlh5UlCq/ZRHYI5RUlzYXxdSvhFiXnF0boqra7GG5+vOXeG12KZIzTLGP3dBBF7lUgIzpWFRMqvpE7hzYfQ==';

async function derive(password, salt, iterations, hash = HASH, bits = BITS) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(
    await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations, hash }, key, bits)
  );
}

export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derive(password, salt, ITER);
  return `${SCHEME}$${ITER}$${b64(salt)}$${b64(hash)}`;
}

export async function verifyPassword(password, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 4) return false;
  const scheme = parts[0];
  // بنقبل المخطط القديم (SHA-256) كمان لو اتوجد
  const algo = scheme === SCHEME ? { hash: HASH, bits: BITS } : scheme === 'pbkdf2' ? { hash: 'SHA-256', bits: 256 } : null;
  if (!algo) return false;
  const iterations = Number(parts[1]);
  if (!Number.isFinite(iterations) || iterations < 10000 || iterations > ITER) return false;
  const salt = ub64(parts[2]);
  const expected = ub64(parts[3]);
  const actual = await derive(password, salt, iterations, algo.hash, algo.bits);
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
  return diff === 0;
}

// نفس التكلفة لما الحساب مش موجود
export const burnTime = (password) => verifyPassword(password, DUMMY);

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

export async function createSession(userId, secret) {
  const payload = b64url(enc.encode(JSON.stringify({ uid: userId, exp: Date.now() + SESSION_DAYS * 86400000 })));
  const sig = b64url(await hmac(secret, payload));
  return `${payload}.${sig}`;
}

export async function readSession(request, secret) {
  const raw = request.headers.get('cookie') || '';
  const token = raw.split(';').map((c) => c.trim()).find((c) => c.startsWith(COOKIE + '='));
  if (!token) return null;
  const value = token.slice(COOKIE.length + 1);
  const [payload, sig] = value.split('.');
  if (!payload || !sig) return null;
  const expected = b64url(await hmac(secret, payload));
  if (sig.length !== expected.length) return null;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff !== 0) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(ub64url(payload)));
    if (!data || typeof data.uid !== 'string' || typeof data.exp !== 'number') return null;
    if (data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export const sessionCookie = (token) =>
  `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}`;

export const clearCookie = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

export const sessionSecret = (env) => {
  const s = env.SESSION_SECRET;
  if (!s || String(s).length < 32) throw new Error('SESSION_SECRET missing');
  return String(s);
};
