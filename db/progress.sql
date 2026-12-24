-- تقدّم الطالب في الدروس
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id TEXT NOT NULL,
  lesson_slug TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'completed',
  score INTEGER,
  total INTEGER,
  attempts INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, lesson_slug)
);
CREATE INDEX IF NOT EXISTS idx_progress_user ON lesson_progress(user_id);
