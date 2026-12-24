import { json, fail, readJson, sameOrigin, str, uuid, nowIso } from '../_lib/util.js';
import { plans, pay } from '../_generated.js';

// إنشاء طلب اشتراك — بيحصل بعد ما العميل يحوّل فودافون كاش
export async function onRequestPost({ request, env, data }) {
  if (!sameOrigin(request)) return fail('origin', 403);
  // الطلب محتاج حساب: التفعيل بيحصل على الحساب، ومفيش تحويل من غير حساب
  if (!data.user) return fail('سجّل دخولك الأول عشان نقدر نفعّل حسابك بعد التحويل.', 401);

  const body = await readJson(request);
  const name = str(body?.name, 60);
  const phone = str(body?.phone, 20).replace(/[^\d+]/g, '');
  const planId = str(body?.plan, 20);
  const ref = str(body?.ref, 40);

  if (name.length < 3) return fail('اكتب اسمك بالكامل', 400);
  if (!/^01[0125]\d{8}$/.test(phone)) return fail('رقم الموبايل مش صحيح', 400);

  const plan = (plans || []).find((p) => p.id === planId);
  if (!plan) return fail('الباقة مش موجودة', 400);

  const id = uuid();
  const now = nowIso();
  try {
    await env.DB.prepare(
      `INSERT INTO orders (id, user_id, name, phone, plan_id, plan_name, days, amount, method, transfer_ref, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)`
    )
      .bind(id, data.user?.id ?? null, name, phone, plan.id, plan.name, plan.days, plan.amount, pay?.method || 'vodafone_cash', ref || null, now)
      .run();
  } catch {
    return fail('مش قادر أسجّل الطلب دلوقتي، جرّب تاني.', 500);
  }

  return json(
    { ok: true, order: { id, plan: plan.id, plan_name: plan.name, days: plan.days, amount: plan.amount, status: 'pending', created_at: now } },
    201
  );
}

export const onRequest = () => fail('method_not_allowed', 405);
