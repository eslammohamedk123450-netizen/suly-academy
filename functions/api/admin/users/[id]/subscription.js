import { fail, json, readJson, sameOrigin, audit, uuid, nowIso, str } from '../../../../_lib/util.js';

const DAY = 86400000;
const iso = (d) => new Date(d).toISOString();

// تفعيل / تمديد / إيقاف اشتراك — كلها مسجّلة في سجل الإجراءات
export async function onRequestPost({ request, env, data, params }) {
  if (!sameOrigin(request)) return fail('طلب مرفوض', 403);
  if (!data.user) return fail('مش مسجّل دخول', 401);
  if (data.user.role !== 'admin') return fail('مش مسموح', 403);

  const id = String(params.id || '');
  const target = await env.DB.prepare('SELECT id, email FROM users WHERE id = ?').bind(id).first();
  if (!target) return fail('المستخدم مش موجود', 404);

  const body = await readJson(request);
  if (!body) return fail('بيانات غير صحيحة');
  const action = str(body.action, 20);
  const note = str(body.note, 200) || null;

  const latest = await env.DB.prepare(
    'SELECT id, ends_at FROM subscriptions WHERE user_id = ? ORDER BY ends_at DESC LIMIT 1'
  ).bind(id).first();
  const now = Date.now();

  if (action === 'activate' || action === 'extend') {
    let endsAt;
    if (body.ends_at) {
      const d = new Date(String(body.ends_at));
      if (isNaN(d.getTime())) return fail('التاريخ مش صحيح');
      if (d.getTime() <= now) return fail('التاريخ لازم يكون في المستقبل');
      if (d.getTime() > now + 5 * 365 * DAY) return fail('التاريخ بعيد أوي');
      endsAt = iso(d);
    } else {
      const days = Number(body.days);
      if (!Number.isFinite(days) || days < 1 || days > 1825) return fail('عدد الأيام لازم بين 1 و 1825');
      const base = action === 'extend' && latest && new Date(latest.ends_at).getTime() > now
        ? new Date(latest.ends_at).getTime()
        : now;
      endsAt = iso(base + Math.round(days) * DAY);
    }

    await env.DB.prepare(
      'INSERT INTO subscriptions (id, user_id, starts_at, ends_at, note, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).bind(uuid(), id, nowIso(), endsAt, note, nowIso(), data.user.id).run();

    await audit(env, {
      adminId: data.user.id,
      action: action === 'extend' ? 'extend' : 'activate',
      targetUserId: id,
      detail: `${endsAt}${note ? ' — ' + note : ''}`,
    });

    return json({ ok: true, ends_at: endsAt });
  }

  if (action === 'deactivate') {
    if (!latest) return fail('مفيش اشتراك يتوقف', 400);
    if (latest.ends_at <= nowIso()) return fail('الاشتراك منتهي بالفعل', 400);
    // بنقصّر كل الاشتراكات اللي لسه في المستقبل، عشان الحساب يقفل فعلًا
    const res = await env.DB.prepare(
      'UPDATE subscriptions SET ends_at = ? WHERE user_id = ? AND ends_at > ?'
    ).bind(nowIso(), id, nowIso()).run();
    await audit(env, {
      adminId: data.user.id,
      action: 'deactivate',
      targetUserId: id,
      detail: `${res.meta?.changes ?? ''} rows${note ? ' — ' + note : ''}`,
    });
    return json({ ok: true, ends_at: nowIso() });
  }

  return fail('إجراء غير معروف');
}

export const onRequest = () => fail('method not allowed', 405);
