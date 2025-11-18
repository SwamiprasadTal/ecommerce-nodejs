const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'ecommerce_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

// Initialize database schema
const initializeDatabase = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL CHECK (price > 0),
        category VARCHAR(100) NOT NULL,
        stock_quantity INTEGER NOT NULL CHECK (stock_quantity >= 0),
        image_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Check if products exist, if not, insert sample data
    const result = await pool.query('SELECT COUNT(*) FROM products');
    if (parseInt(result.rows[0].count) === 0) {
      await pool.query(`
        INSERT INTO products (name, description, price, category, stock_quantity, image_url) VALUES
        ('Laptop Pro 15', 'High-performance laptop with 16GB RAM and 512GB SSD', 1299.99, 'Electronics', 25, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'),
        ('Wireless Mouse', 'Ergonomic wireless mouse with long battery life', 29.99, 'Electronics', 100, 'https://images.unsplash.com/photo-1527814050087-3793815479db'),
        ('Mechanical Keyboard', 'RGB backlit mechanical keyboard with blue switches', 89.99, 'Electronics', 50, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3'),
        ('Cotton T-Shirt', 'Comfortable 100% cotton t-shirt in various colors', 19.99, 'Clothing', 200, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'),
        ('Denim Jeans', 'Classic fit denim jeans with stretch fabric', 49.99, 'Clothing', 75, 'https://images.unsplash.com/photo-1542272604-787c3835535d'),
        ('Running Shoes', 'Lightweight running shoes with cushioned sole', 79.99, 'Footwear', 60, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'),
        ('Coffee Maker', 'Programmable coffee maker with thermal carafe', 59.99, 'Home & Kitchen', 40, 'https://images.unsplash.com/photo-1517668808823-f8c76b5e32d2'),
        ('Bluetooth Speaker', 'Portable Bluetooth speaker with 360-degree sound', 39.99, 'Electronics', 80, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1'),
        ('Yoga Mat', 'Non-slip yoga mat with carrying strap', 24.99, 'Sports', 90, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f'),
        ('Backpack', 'Water-resistant backpack with laptop compartment', 44.99, 'Accessories', 55, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62')
      `);
      console.log('Sample data inserted successfully');
    }

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

module.exports = {
  pool,
  initializeDatabase,
};

