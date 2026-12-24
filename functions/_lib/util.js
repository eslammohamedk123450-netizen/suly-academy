// أدوات مشتركة
export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

export const fail = (error, status = 400, extra = {}) => json({ ok: false, error, ...extra }, status);

export const nowIso = () => new Date().toISOString();
export const uuid = () => crypto.randomUUID();

export const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export async function readJson(request) {
  try {
    const body = await request.json();
    return body && typeof body === 'object' ? body : null;
  } catch {
    return null;
  }
}

// منع CSRF: الطلبات اللي بتغيّر حاجة لازم تيجي من نفس الموقع
export function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true; // طلبات من نفس الموقع من غير Origin (نادر) — الـ SameSite=Lax بيغطيها
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export const ipOf = (request) => request.headers.get('cf-connecting-ip') || '';

// أقصى عدد محاولات في نافذة زمنية
export async function tooMany(env, { email = null, ip = null, minutes = 15, maxEmail = 8, maxIp = 40 }) {
  const since = new Date(Date.now() - minutes * 60000).toISOString();
  if (email) {
    const row = await env.DB.prepare(
      `SELECT COUNT(*) AS n FROM login_attempts WHERE email = ? AND ok = 0 AND ts >= ?`
    ).bind(email, since).first();
    if ((row?.n ?? 0) >= maxEmail) return true;
  }
  if (ip) {
    const row = await env.DB.prepare(
      `SELECT COUNT(*) AS n FROM login_attempts WHERE ip = ? AND ok = 0 AND ts >= ?`
    ).bind(ip, since).first();
    if ((row?.n ?? 0) >= maxIp) return true;
  }
  return false;
}

export async function recordAttempt(env, { email, ip, ok }) {
  await env.DB.prepare(`INSERT INTO login_attempts (email, ip, ts, ok) VALUES (?, ?, ?, ?)`)
    .bind(email || '', ip || '', nowIso(), ok ? 1 : 0)
    .run();
}

export async function audit(env, { adminId, action, targetUserId = null, detail = null }) {
  await env.DB.prepare(
    `INSERT INTO admin_audit (id, admin_id, action, target_user_id, detail, created_at) VALUES (?, ?, ?, ?, ?, ?)`
  ).bind(uuid(), adminId, action, targetUserId, detail ? String(detail).slice(0, 500) : null, nowIso()).run();
}

// حالة الاشتراك: نشط لو فيه صف ends_at في المستقبل
export async function subscriptionOf(env, userId) {
  const row = await env.DB.prepare(
    `SELECT ends_at, starts_at, note FROM subscriptions WHERE user_id = ? ORDER BY ends_at DESC LIMIT 1`
  ).bind(userId).first();
  const now = nowIso();
  if (!row) return { active: false, ends_at: null, starts_at: null, note: null };
  return { active: row.ends_at > now, ends_at: row.ends_at, starts_at: row.starts_at, note: row.note ?? null };
}

// ============================================================
//  قاعدة الوصول الوحيدة: مين يقدر يفتح المحتوى
//  الأدمن بيفتح كل حاجة من غير اشتراك — أي بوابة جديدة تستخدم accessOf
// ============================================================
export const isAdmin = (user) => !!user && user.role === 'admin';

export async function accessOf(env, user) {
  if (!user) return { active: false, admin: false, ends_at: null, starts_at: null, note: null };
  const sub = await subscriptionOf(env, user.id);
  const admin = isAdmin(user);
  return { ...sub, admin, active: admin ? true : sub.active };
}

export const publicUser = (u, sub) => ({
  id: u.id,
  email: u.email,
  name: u.name,
  phone: u.phone ?? null,
  role: u.role,
  status: u.status,
  created_at: u.created_at,
  google: !!u.google_sub,
  subscription: sub ?? { active: false, ends_at: null },
});

// تقدّم الطالب في درس معيّن
export async function progressOf(env, userId, slug) {
  if (!userId || !slug) return null;
  try {
    return await env.DB.prepare(
      `SELECT status, score, total, attempts, completed_at FROM lesson_progress WHERE user_id = ? AND lesson_slug = ?`
    ).bind(userId, slug).first();
  } catch {
    return null;
  }
}
