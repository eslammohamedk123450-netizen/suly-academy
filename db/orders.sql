-- طلبات الاشتراك: العميل بيحوّل فودافون كاش ويقدّم الطلب، والأدمن بيفعّل
CREATE TABLE IF NOT EXISTS orders (
  id            TEXT PRIMARY KEY,
  user_id       TEXT,
  name          TEXT NOT NULL,
  phone         TEXT NOT NULL,
  plan_id       TEXT NOT NULL,
  plan_name     TEXT NOT NULL,
  days          INTEGER NOT NULL DEFAULT 30,
  amount        INTEGER NOT NULL DEFAULT 0,
  method        TEXT NOT NULL DEFAULT 'vodafone_cash',
  transfer_ref  TEXT,
  status        TEXT NOT NULL DEFAULT 'pending',  -- pending | activated | rejected
  note          TEXT,
  created_at    TEXT NOT NULL,
  activated_at  TEXT,
  activated_by  TEXT
);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(phone, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id, created_at DESC);
