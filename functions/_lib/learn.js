// ============================================================
//  منطق نظام التعلّم: نجوم، نقاط، ستريك، حفظ الكلمات، والواجبات.
//  كل الدوال بتشتغل على D1 (env.DB) من غير أي حالة عالمية.
// ============================================================
import { curriculum, lessons } from '../_generated.js';

export const TZ = 'Africa/Cairo';
export const BOX_DAYS = [0, 1, 3, 7, 16, 35];

/* ---------- التاريخ بتوقيت القاهرة ---------- */
export function dayKey(d = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(d);
  const g = (t) => parts.find((x) => x.type === t)?.value;
  return `${g('year')}-${g('month')}-${g('day')}`;
}
export function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}
export function daysBetween(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}
export const iso = () => new Date().toISOString();

/* ---------- نجوم ونقاط ---------- */
export function starsFor(score, total) {
  if (!total) return 0;
  const pct = (score / total) * 100;
  if (pct >= 90) return 3;
  if (pct >= 70) return 2;
  if (pct >= 50) return 1;
  return 0;
}
export function xpForLesson({ score = 0, total = 0, stars = 0, first = false, seconds = 0 }) {
  // أول مرة: نقاط كاملة. الإعادة: نقاط أقل (مفيش مزرعة نقاط بالتكرار)
  if (!first) return 3 + stars * 2;
  let xp = 10 + score * 2 + stars * 5 + 10;
  if (seconds > 0 && seconds < 60) xp -= 5; // مرور سريع جدًا من غير قراية
  return Math.max(5, xp);
}
export const xpForReview = (correct) => Math.max(5, correct * 3);
export const xpForHomework = (score, total) => (!total ? 5 : 15 + Math.round((score / total) * 15));

/* ---------- التكرار المتباعد ---------- */
export function srsNext(box, ok) {
  const next = ok ? Math.min(BOX_DAYS.length - 1, (box || 0) + 1) : 1;
  return { box: next, dueOn: addDays(dayKey(), BOX_DAYS[next] ?? 1) };
}

/* ---------- الستريك ---------- */
export function streakAfter(stats, day = dayKey()) {
  const last = stats?.last_day || null;
  let streak = stats?.streak || 0;
  let best = stats?.best_streak || 0;
  if (last === day) return { streak, best: Math.max(best, streak), last_day: day };
  streak = last && daysBetween(last, day) === 1 ? streak + 1 : 1;
  best = Math.max(best, streak);
  return { streak, best, last_day: day };
}

/* ---------- المنهج ---------- */
export function units() {
  const out = [];
  for (const t of curriculum) {
    for (const lv of t.levels || []) {
      for (const sl of lv.sublevels || []) {
        out.push({
          id: sl.id,
          code: sl.code,
          name: sl.name,
          summary: sl.summary || '',
          track: t.name,
          trackShort: t.short,
          levelCode: lv.code,
          levelName: lv.name,
          lessons: (sl.lessons || []).map((l) => ({ slug: l.slug, title: l.title, minutes: l.minutes || 20 })),
        });
      }
    }
  }
  return out;
}
export function flatLessons() {
  const out = [];
  for (const u of units()) {
    for (const l of u.lessons) out.push({ ...l, unitCode: u.code, unitName: u.name, track: u.track });
  }
  return out;
}
export function nextOf(slug) {
  const all = flatLessons();
  const i = all.findIndex((l) => l.slug === slug);
  return i >= 0 && i + 1 < all.length ? all[i + 1] : null;
}

/* ---------- إحصائيات ---------- */
export async function statsOf(env, userId) {
  const row = await env.DB.prepare(
    'SELECT xp, streak, best_streak, last_day, daily_goal FROM learn_stats WHERE user_id = ?'
  )
    .bind(userId)
    .first();
  const today = await env.DB.prepare(
    'SELECT COALESCE(SUM(xp), 0) AS xp FROM learn_activity WHERE user_id = ? AND day = ?'
  )
    .bind(userId, dayKey())
    .first();
  return {
    xp: row?.xp || 0,
    streak: row?.streak || 0,
    best: row?.best_streak || 0,
    lastDay: row?.last_day || null,
    dailyGoal: row?.daily_goal || 50,
    todayXp: today?.xp || 0,
  };
}

// بيضيف نقاط ويحدّث الستريك، وبيسجّل النشاط اليومي
export async function bump(env, userId, xp, kind = null, ref = null) {
  const day = dayKey();
  const cur = await env.DB.prepare(
    'SELECT xp, streak, best_streak, last_day, daily_goal FROM learn_stats WHERE user_id = ?'
  )
    .bind(userId)
    .first();
  const st = cur || { xp: 0, streak: 0, best_streak: 0, last_day: null, daily_goal: 50 };
  const s = streakAfter(st, day);
  const total = (st.xp || 0) + Math.max(0, xp | 0);
  await env.DB.prepare(
    `INSERT INTO learn_stats (user_id, xp, streak, best_streak, last_day, daily_goal, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       xp = excluded.xp, streak = excluded.streak, best_streak = excluded.best_streak,
       last_day = excluded.last_day, updated_at = excluded.updated_at`
  )
    .bind(userId, total, s.streak, s.best, day, st.daily_goal || 50, iso())
    .run();
  if (kind) {
    await env.DB.prepare(
      `INSERT INTO learn_activity (user_id, day, kind, xp, ref) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(user_id, day, kind, ref) DO UPDATE SET xp = learn_activity.xp + excluded.xp`
    )
      .bind(userId, day, kind, xp, ref)
      .run()
      .catch(() => {});
  }
  return { xp: total, streak: s.streak, best: s.best };
}

/* ---------- كلمات الحفظ ---------- */
export const wordKey = (slug, en) => `${slug}::${String(en || '').toLowerCase().trim()}`;

export async function seedVocab(env, userId, lesson) {
  const words = (lesson?.vocab || []).filter((w) => w && w.en);
  if (!words.length) return;
  const today = dayKey();
  const stmt = env.DB.prepare(
    `INSERT OR IGNORE INTO learn_vocab (user_id, word_key, lesson_slug, en, ar, box, due_on)
     VALUES (?, ?, ?, ?, ?, 0, ?)`
  );
  await env.DB.batch(
    words.map((w) => stmt.bind(userId, wordKey(lesson.slug, w.en), lesson.slug, w.en, w.ar || '', today))
  );
}

export async function reviewQueue(env, userId, limit = 12) {
  const rows = await env.DB.prepare(
    `SELECT word_key, lesson_slug, en, ar, box, due_on
       FROM learn_vocab
      WHERE user_id = ? AND due_on <= ?
      ORDER BY box ASC, due_on ASC, RANDOM()
      LIMIT ?`
  )
    .bind(userId, dayKey(), limit)
    .all();
  return rows.results || [];
}

export async function reviewDueCount(env, userId) {
  const row = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM learn_vocab WHERE user_id = ? AND due_on <= ?'
  )
    .bind(userId, dayKey())
    .first();
  return row?.n || 0;
}

/* ---------- الواجبات ---------- */
const norm = (s) =>
  String(s ?? '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[.!?،؟,:;"“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

function shuffled(arr) {
  return arr
    .map((w) => ({ w, k: Math.random() }))
    .sort((a, b) => a.k - b.k)
    .map((o) => o.w);
}

// بيبني مهام الواجب من محتوى الدرس (كلمات + تمارين موجودة)
export function buildHomework(lesson, wrongEn = []) {
  const items = [];
  const vocab = (lesson.vocab || []).filter((v) => v && v.en && v.ar);
  const wrong = vocab.filter((v) => wrongEn.includes(String(v.en).toLowerCase()));
  const rest = vocab.filter((v) => !wrongEn.includes(String(v.en).toLowerCase()));

  shuffled(wrong.concat(rest))
    .slice(0, 3)
    .forEach((v) => {
      items.push({
        type: 'translate',
        kindLabel: 'ترجمة',
        q: `اكتب بالإنجليزي: <b>${v.ar}</b>`,
        sub: v.say ? `النطق: ${v.say}` : '',
        answer: v.en,
        accept: [v.en],
        wordKey: wordKey(lesson.slug, v.en),
      });
    });

  shuffled((lesson.exercises || []).filter((e) => e.a === 'gap'))
    .slice(0, 2)
    .forEach((e) => {
      const ans = Array.isArray(e.answer) ? e.answer[0] : e.answer;
      items.push({
        type: 'gap',
        kindLabel: 'كمّل الفراغ',
        q: e.q,
        sub: e.hint || '',
        answer: ans,
        accept: Array.isArray(e.answer) ? e.answer : [e.answer],
      });
    });

  shuffled((lesson.exercises || []).filter((e) => e.a === 'order'))
    .slice(0, 1)
    .forEach((e) => {
      items.push({
        type: 'order',
        kindLabel: 'رتّب الجملة',
        q: 'رتّب الكلمات عشان تكوّن جملة صحيحة',
        words: shuffled(e.words.slice()),
        answer: e.answer,
      });
    });

  // مهمة كتابة: الطالب يكتب جملة كاملة من الدرس — بتتصحح مقارنة بالإجابة النموذجية
  const orders = (lesson.exercises || []).filter((e) => e.a === 'order');
  if (orders.length) {
    const e = shuffled(orders)[0];
    items.push({
      type: 'write',
      kindLabel: 'اكتب الجملة كاملة',
      q: `اكتب الجملة دي كاملة بالإنجليزي: <b>${e.q.replace(/^رتّب الكلمات:\s*/, '')}</b>`,
      sub: 'من غير ما تبص على الترتيب — اكتبها لوحدك.',
      answer: e.answer,
      accept: [e.answer],
    });
  }

  return items.slice(0, 6);
}

export async function ensureHomework(env, userId, lesson, wrongEn = []) {
  // واجب واحد لكل درس — لو موجود (مفتوح أو خلص) بنرجعه ومبنكررش
  const existing = await env.DB.prepare(
    `SELECT id FROM learn_homework WHERE user_id = ? AND lesson_slug = ? ORDER BY id DESC LIMIT 1`
  )
    .bind(userId, lesson.slug)
    .first();
  if (existing) return existing.id;

  const items = buildHomework(lesson, wrongEn);
  if (!items.length) return null;
  const due = addDays(dayKey(), 2);
  const res = await env.DB.prepare(
    `INSERT INTO learn_homework (user_id, lesson_slug, title, items_json, due_on, total, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 'open', ?)`
  )
    .bind(userId, lesson.slug, `واجب: ${lesson.title}`, JSON.stringify(items), due, items.length, iso())
    .run();
  return res.meta?.last_row_id ?? null;
}

export async function homeworkDueCount(env, userId) {
  const row = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM learn_homework WHERE user_id = ? AND status = 'open'`
  )
    .bind(userId)
    .first();
  return row?.n || 0;
}

/* ---------- الحالة الكاملة للمسار ---------- */
export async function pathState(env, userId) {
  const mine = await env.DB.prepare(
    'SELECT lesson_slug, status, best_score, best_total, stars, attempts, completed_at FROM learn_state WHERE user_id = ?'
  )
    .bind(userId)
    .all();
  const legacy = await env.DB.prepare(
    'SELECT lesson_slug, status, score, total FROM lesson_progress WHERE user_id = ?'
  )
    .bind(userId)
    .all();

  const map = new Map();
  for (const r of legacy.results || []) {
    if (r.status === 'completed') {
      map.set(r.lesson_slug, {
        status: 'done',
        best_score: r.score || 0,
        best_total: r.total || 0,
        stars: starsFor(r.score || 0, r.total || 0),
        attempts: 1,
      });
    }
  }
  for (const r of mine.results || []) map.set(r.lesson_slug, r);

  const list = units().map((u) => {
    const lessonsOut = u.lessons.map((l) => {
      const s = map.get(l.slug);
      return {
        slug: l.slug,
        title: l.title,
        minutes: l.minutes,
        status: s?.status === 'done' ? 'done' : 'open',
        xp: 10,
        stars: s?.stars || 0,
        best: s?.best_score || 0,
        bestTotal: s?.best_total || 0,
        attempts: s?.attempts || 0,
      };
    });
    const done = lessonsOut.filter((l) => l.status === 'done').length;
    return {
      ...u,
      lessons: lessonsOut,
      done,
      total: lessonsOut.length,
      pct: lessonsOut.length ? Math.round((done / lessonsOut.length) * 100) : 0,
    };
  });

  // الترتيب: الدرس اللي بعده بس هو المفتوح، والباقي مقفول لحد ما اللي قبله يخلص
  let gateOpen = true;
  for (const u of list) {
    for (const l of u.lessons) {
      if (l.status === 'done') continue;
      if (gateOpen) {
        l.status = 'open';
        gateOpen = false;
      } else {
        l.status = 'locked';
      }
    }
  }

  // أول درس مش مخلّص = "أنت هنا"
  let current = null;
  for (const u of list) {
    for (const l of u.lessons) {
      if (!current && l.status !== 'done') current = l;
    }
  }
  if (!current) {
    const all = list.flatMap((u) => u.lessons);
    current = all[all.length - 1] || null;
  }

  const doneCount = list.reduce((n, u) => n + u.done, 0);
  const totalCount = list.reduce((n, u) => n + u.total, 0);
  return { units: list, current, doneCount, totalCount };
}
