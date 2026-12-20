CREATE TABLE IF NOT EXISTS menu_items (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('ingredient', 'sauce', 'side')),
  name TEXT NOT NULL,
  short_name TEXT,
  tagline TEXT,
  price REAL NOT NULL,
  top_price REAL,
  calories INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 25 CHECK (stock >= 0),
  low_stock_threshold INTEGER NOT NULL DEFAULT 5,
  category TEXT,
  accent TEXT,
  meta_json TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_number TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'fired' CHECK (status IN ('fired', 'preparing', 'ready', 'completed')),
  side_id TEXT REFERENCES menu_items(id),
  side_name TEXT,
  side_price REAL NOT NULL DEFAULT 0,
  subtotal REAL NOT NULL,
  tax REAL NOT NULL,
  total REAL NOT NULL,
  total_calories INTEGER NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'INR',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS order_layers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  layer_type TEXT NOT NULL,
  label TEXT NOT NULL,
  price REAL NOT NULL,
  calories INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_order_layers_order_id ON order_layers(order_id, position);
