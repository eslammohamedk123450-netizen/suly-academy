import { json, fail, subscriptionOf, publicUser } from '../../_lib/util.js';

export async function onRequestGet({ data, env }) {
  if (!data.user) return fail('مش مسجّل دخول', 401);
  const sub = await subscriptionOf(env, data.user.id);
  return json({ ok: true, user: publicUser(data.user, sub) });
}
