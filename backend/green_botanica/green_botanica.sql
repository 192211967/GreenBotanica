CREATE DATABASE IF NOT EXISTS green_botanica;
USE green_botanica;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(50) NOT NULL,
  image VARCHAR(255) DEFAULT NULL,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  CONSTRAINT fk_cart_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_cart_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY uq_cart_user_product (user_id, product_id)
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'Pending',
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_order_items_product FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, description, price, category, image, stock) VALUES
('Snake Plant', 'Low-maintenance indoor air purifier plant.', 399.00, 'Plants', 'https://images.unsplash.com/photo-1593482892290-f54927ae5f64?w=800', 30),
('Basil Seeds', 'Organic basil seeds for kitchen gardening.', 99.00, 'Seeds', 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800', 100),
('Lavender Essential Oil', 'Pure lavender oil for relaxation and aroma use.', 249.00, 'Essential Oils', 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=800', 50),
('Vermicompost', 'Natural nutrient-rich fertilizer for all plants.', 179.00, 'Fertilizers', 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800', 80),
('Garden Hand Trowel', 'Durable steel trowel for planting and soil prep.', 299.00, 'Gardening Tools', 'https://images.unsplash.com/photo-1599687266725-1f5b1f5edecf?w=800', 40)
ON DUPLICATE KEY UPDATE name = VALUES(name);
