const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    project: 'ShopSmart MVP',
    message: 'API funcionando correctamente',
    status: 200
  });
});

app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS server_time');
    res.json({ status: 'ok', database: 'connected', time: result.rows[0].server_time });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, description, price, stock, image_url FROM products ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Error obteniendo productos', error: error.message });
  }
});

app.get('/api/customers', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, full_name, email FROM customers ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Error obteniendo clientes', error: error.message });
  }
});

app.post('/api/customers', async (req, res) => {
  const { fullName, email } = req.body;

  if (!fullName || !email) {
    return res.status(400).json({ message: 'fullName y email son obligatorios' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO customers (full_name, email) VALUES ($1, $2) RETURNING id, full_name, email',
      [fullName, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error creando cliente', error: error.message });
  }
});

app.post('/api/orders', async (req, res) => {
  const { customerName, customerEmail, items } = req.body;

  if (!customerName || !customerEmail || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Datos incompletos para generar el pedido' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    let customerResult = await client.query('SELECT id FROM customers WHERE email = $1 LIMIT 1', [customerEmail]);
    let customerId;

    if (customerResult.rows.length === 0) {
      const insertedCustomer = await client.query(
        'INSERT INTO customers (full_name, email) VALUES ($1, $2) RETURNING id',
        [customerName, customerEmail]
      );
      customerId = insertedCustomer.rows[0].id;
    } else {
      customerId = customerResult.rows[0].id;
    }

    let total = 0;
    for (const item of items) {
      const product = await client.query('SELECT id, price, stock FROM products WHERE id = $1', [item.productId]);
      if (product.rows.length === 0) {
        throw new Error(`Producto ${item.productId} no existe`);
      }
      const row = product.rows[0];
      if (row.stock < item.quantity) {
        throw new Error(`Stock insuficiente para el producto ${item.productId}`);
      }
      total += Number(row.price) * Number(item.quantity);
    }

    const orderResult = await client.query(
      'INSERT INTO orders (customer_id, total) VALUES ($1, $2) RETURNING id, created_at, total',
      [customerId, total]
    );

    for (const item of items) {
      const product = await client.query('SELECT id, name, price, stock FROM products WHERE id = $1', [item.productId]);
      const row = product.rows[0];
      const unitPrice = Number(row.price);
      const subtotal = unitPrice * Number(item.quantity);

      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) VALUES ($1, $2, $3, $4, $5)',
        [orderResult.rows[0].id, item.productId, item.quantity, unitPrice, subtotal]
      );

      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [item.quantity, item.productId]);
    }

    await client.query('COMMIT');

    res.status(201).json({
      message: 'Pedido generado correctamente',
      order: orderResult.rows[0]
    });
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ message: 'Error generando pedido', error: error.message });
  } finally {
    client.release();
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT o.id, c.full_name AS customer_name, c.email AS customer_email, o.total, o.created_at
      FROM orders o
      JOIN customers c ON c.id = o.customer_id
      ORDER BY o.id DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Error obteniendo pedidos', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`ShopSmart backend running on port ${PORT}`);
});
