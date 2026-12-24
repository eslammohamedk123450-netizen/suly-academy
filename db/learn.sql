-- ============================================================
--  مِداد أكاديمي — نظام التعلّم (Duolingo-style)
--  Migration — additive only, safe to run more than once (IF NOT EXISTS).
--  كل الجداول الجديدة بادئتها learn_ عشان متتعارضش مع جداول الموقع.
-- ============================================================

-- محاولات الاختبار: صف لكل مرة الطالب يخلّص تمرين درس
CREATE TABLE IF NOT EXISTS learn_attempts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     TEXT NOT NULL,
  lesson_slug TEXT NOT NULL,
  score       INTEGER NOT NULL DEFAULT 0,
  total       INTEGER NOT NULL DEFAULT 0,
  stars       INTEGER NOT NULL DEFAULT 0,
  xp          INTEGER NOT NULL DEFAULT 0,
  wrong_json  TEXT,
  seconds     INTEGER,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_learn_attempts_user ON learn_attempts(user_id, lesson_slug, created_at DESC);

-- حالة الدرس لكل طالب (أفضل نتيجة + النجوم + الإكمال)
CREATE TABLE IF NOT EXISTS learn_state (
  user_id      TEXT NOT NULL,
  lesson_slug  TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'started',   -- started | done
  best_score   INTEGER NOT NULL DEFAULT 0,
  best_total   INTEGER NOT NULL DEFAULT 0,
  stars        INTEGER NOT NULL DEFAULT 0,
  attempts     INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  last_at      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY (user_id, lesson_slug)
);

-- كلمات الحفظ: صندوق لكل كلمة لكل طالب (تكرار متباعد)
CREATE TABLE IF NOT EXISTS learn_vocab (
  user_id     TEXT NOT NULL,
  word_key    TEXT NOT NULL,          -- slug::english-lowercased
  lesson_slug TEXT NOT NULL,
  en          TEXT NOT NULL,
  ar          TEXT,
  box         INTEGER NOT NULL DEFAULT 0,   -- 0 جديد … 5 محفوظة
  due_on      TEXT NOT NULL,                -- YYYY-MM-DD
  seen        INTEGER NOT NULL DEFAULT 0,
  correct     INTEGER NOT NULL DEFAULT 0,
  wrong       INTEGER NOT NULL DEFAULT 0,
  last_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY (user_id, word_key)
);
CREATE INDEX IF NOT EXISTS idx_learn_vocab_due ON learn_vocab(user_id, due_on);

-- الواجبات: واجب لكل درس خلّصه الطالب
CREATE TABLE IF NOT EXISTS learn_homework (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      TEXT NOT NULL,
  lesson_slug  TEXT NOT NULL,
  title        TEXT NOT NULL,
  items_json   TEXT NOT NULL,                -- مهام الواجب (سؤال/نوع/إجابة)
  due_on       TEXT NOT NULL,                -- YYYY-MM-DD
  total        INTEGER NOT NULL DEFAULT 0,
  score        INTEGER NOT NULL DEFAULT 0,
  status       TEXT NOT NULL DEFAULT 'open', -- open | done
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  completed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_learn_homework_user ON learn_homework(user_id, status, due_on);

-- إحصائيات الطالب: نقاط، ستريك، هدف يومي
CREATE TABLE IF NOT EXISTS learn_stats (
  user_id      TEXT PRIMARY KEY,
  xp           INTEGER NOT NULL DEFAULT 0,
  streak       INTEGER NOT NULL DEFAULT 0,
  best_streak  INTEGER NOT NULL DEFAULT 0,
  last_day     TEXT,                          -- آخر يوم نشاط YYYY-MM-DD (توقيت القاهرة)
  daily_goal   INTEGER NOT NULL DEFAULT 50,   -- نقاط الهدف اليومي
  updated_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

-- سجل النشاط اليومي (للستريك والهدف والـ heatmap)
CREATE TABLE IF NOT EXISTS learn_activity (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    TEXT NOT NULL,
  day        TEXT NOT NULL,                   -- YYYY-MM-DD (توقيت القاهرة)
  kind       TEXT NOT NULL,                   -- lesson | review | homework
  xp         INTEGER NOT NULL DEFAULT 0,
  ref        TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_learn_activity_uniq ON learn_activity(user_id, day, kind, ref);
