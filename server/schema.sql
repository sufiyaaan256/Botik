-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─────────────────────────────────────────
-- Table 1: shops
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS shops (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_name               TEXT NOT NULL,
    owner_name              TEXT NOT NULL,
    email                   TEXT NOT NULL UNIQUE,
    password_hash           TEXT NOT NULL,
    whatsapp_number         TEXT,
    instagram_handle        TEXT,
    bot_active              BOOLEAN DEFAULT TRUE,
    greeting_message        TEXT,
    collect_order_details   BOOLEAN DEFAULT TRUE,
    notify_on_zero_stock    BOOLEAN DEFAULT TRUE,
    suggest_alternatives    BOOLEAN DEFAULT FALSE,
    created_at              TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─────────────────────────────────────────
-- Table 2: items
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS items (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id     UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    product_id  TEXT,
    price       NUMERIC NOT NULL,
    image_url   TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─────────────────────────────────────────
-- Table 3: item_sizes
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS item_sizes (
    id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_id  UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    size     TEXT NOT NULL,
    stock    INTEGER DEFAULT 0
);

-- ─────────────────────────────────────────
-- Table 4: orders
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id         UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
    item_id         UUID NOT NULL REFERENCES items(id) ON DELETE SET NULL,
    size            TEXT NOT NULL,
    customer_name   TEXT NOT NULL,
    customer_phone  TEXT NOT NULL,
    address         TEXT,
    pincode         TEXT,
    status          TEXT DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'shipped')),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─────────────────────────────────────────
-- Table 5: bot_activity
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bot_activity (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id         UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
    customer_phone  TEXT NOT NULL,
    item_queried    TEXT,
    size_queried    TEXT,
    was_available   BOOLEAN,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─────────────────────────────────────────
-- Indexes for performance
-- ─────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_items_shop_id         ON items(shop_id);
CREATE INDEX IF NOT EXISTS idx_item_sizes_item_id    ON item_sizes(item_id);
CREATE INDEX IF NOT EXISTS idx_orders_shop_id        ON orders(shop_id);
CREATE INDEX IF NOT EXISTS idx_orders_status         ON orders(status);
CREATE INDEX IF NOT EXISTS idx_bot_activity_shop_id  ON bot_activity(shop_id);
