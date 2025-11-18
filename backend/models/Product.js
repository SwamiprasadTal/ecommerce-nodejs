const { pool } = require('../config/database');

class Product {
  static async findAll() {
    const result = await pool.query('SELECT * FROM products ORDER BY id');
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async create(productData) {
    const { name, description, price, category, stockQuantity, imageUrl } = productData;
    const result = await pool.query(
      `INSERT INTO products (name, description, price, category, stock_quantity, image_url)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, description, price, category, stockQuantity, imageUrl]
    );
    return result.rows[0];
  }

  static async update(id, productData) {
    const { name, description, price, category, stockQuantity, imageUrl } = productData;
    const result = await pool.query(
      `UPDATE products
       SET name = $1, description = $2, price = $3, category = $4, 
           stock_quantity = $5, image_url = $6, updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING *`,
      [name, description, price, category, stockQuantity, imageUrl, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }

  static async search(query) {
    const searchTerm = `%${query}%`;
    const result = await pool.query(
      `SELECT * FROM products
       WHERE LOWER(name) LIKE LOWER($1)
          OR LOWER(description) LIKE LOWER($1)
          OR LOWER(category) LIKE LOWER($1)
       ORDER BY id`,
      [searchTerm]
    );
    return result.rows;
  }

  static async findByCategory(category) {
    const result = await pool.query('SELECT * FROM products WHERE category = $1 ORDER BY id', [category]);
    return result.rows;
  }
}

module.exports = Product;

