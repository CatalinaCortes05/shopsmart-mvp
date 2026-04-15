CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL CHECK (stock >= 0),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total NUMERIC(10,2) NOT NULL CHECK (total >= 0),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(10,2) NOT NULL CHECK (unit_price >= 0),
  subtotal NUMERIC(10,2) NOT NULL CHECK (subtotal >= 0)
);

INSERT INTO products (name, description, price, stock, image_url) VALUES
('Aurora Headphones', 'Audífonos inalámbricos con cancelación de ruido.', 289900, 15, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'),
('Nebula Smartwatch', 'Reloj inteligente con monitoreo de actividad.', 359900, 10, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'),
('Nova Backpack', 'Mochila urbana resistente al agua.', 149900, 20, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'),
('Pixel Lamp', 'Lámpara LED decorativa para escritorio.', 89900, 12, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600')
ON CONFLICT DO NOTHING;
