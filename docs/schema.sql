CREATE DATABASE IF NOT EXISTS tarpaulin_store;
USE tarpaulin_store;

CREATE TABLE admins (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(40) NOT NULL DEFAULT 'ADMIN',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE gsm_options (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  value INT NOT NULL UNIQUE,
  label VARCHAR(120) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE colors (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL UNIQUE,
  hex_code VARCHAR(20) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE pricing (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  gsm_option_id BIGINT NOT NULL,
  price_per_sq_ft DECIMAL(10,2) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY (gsm_option_id) REFERENCES gsm_options(id)
);

CREATE TABLE products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(180) NOT NULL,
  category VARCHAR(120) NOT NULL,
  description TEXT,
  base_price DECIMAL(10,2) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  popular BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE product_images (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT NOT NULL,
  image_url VARCHAR(800) NOT NULL,
  alt_text VARCHAR(255),
  sort_order INT NOT NULL DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE product_sizes (
  product_id BIGINT NOT NULL,
  size_label VARCHAR(80) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE product_specs (
  product_id BIGINT NOT NULL,
  spec VARCHAR(160) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE product_gsm_options (
  product_id BIGINT NOT NULL,
  gsm_option_id BIGINT NOT NULL,
  PRIMARY KEY (product_id, gsm_option_id),
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (gsm_option_id) REFERENCES gsm_options(id)
);

CREATE TABLE product_colors (
  product_id BIGINT NOT NULL,
  color_id BIGINT NOT NULL,
  PRIMARY KEY (product_id, color_id),
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (color_id) REFERENCES colors(id)
);

CREATE TABLE inquiries (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_name VARCHAR(180) NOT NULL,
  gsm INT,
  color VARCHAR(120),
  length_ft DECIMAL(10,2),
  width_ft DECIMAL(10,2),
  quantity INT,
  calculated_price DECIMAL(12,2),
  customer_name VARCHAR(120),
  customer_phone VARCHAR(40),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO admins (name, email, password_hash) VALUES
('Store Admin', 'admin@shieldtarp.com', '$2a$10$replace-with-bcrypt-hash');

INSERT INTO gsm_options (value, label) VALUES
(90, '90 GSM Light Duty'),
(120, '120 GSM Utility'),
(150, '150 GSM Standard'),
(200, '200 GSM Heavy Duty'),
(250, '250 GSM Industrial');

INSERT INTO colors (name, hex_code) VALUES
('Royal Blue', '#155EEF'),
('Forest Green', '#15803D'),
('Signal Yellow', '#FACC15'),
('Graphite Black', '#18181B'),
('Silver Grey', '#A1A1AA');

INSERT INTO pricing (gsm_option_id, price_per_sq_ft)
SELECT id, CASE value
  WHEN 90 THEN 7.50
  WHEN 120 THEN 9.00
  WHEN 150 THEN 11.00
  WHEN 200 THEN 14.00
  WHEN 250 THEN 18.00
END
FROM gsm_options;

INSERT INTO products (name, category, description, base_price, popular) VALUES
('HDPE Waterproof Tarpaulin', 'Waterproof Covers', 'Heat-sealed industrial HDPE tarpaulin for trucks, storage yards, and monsoon protection.', 899.00, TRUE),
('Truck Body Tarpaulin', 'Transport Covers', 'Reinforced truck cover with rope-ready seams and weather-resistant coating.', 1499.00, TRUE),
('Agriculture Pond Liner Sheet', 'Agriculture', 'Durable agricultural covering for crop protection, temporary pond lining, and farm storage.', 1199.00, FALSE),
('Construction Site Cover', 'Construction', 'Tough site cover for cement bags, steel, machinery, scaffolding, and open material storage.', 1699.00, FALSE);

INSERT INTO product_images (product_id, image_url, alt_text, sort_order) VALUES
(1, 'https://images.unsplash.com/photo-1605217613423-0a61bd0b8f85?auto=format&fit=crop&w=1200&q=80', 'Blue waterproof tarpaulin material', 0),
(1, 'https://images.unsplash.com/photo-1530982011887-3cc11cc85693?auto=format&fit=crop&w=1200&q=80', 'Outdoor covered storage', 1),
(2, 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80', 'Truck logistics yard', 0),
(3, 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80', 'Agriculture field cover use', 0),
(4, 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80', 'Construction site cover', 0);

INSERT INTO product_sizes (product_id, size_label) VALUES
(1, '9 x 12 ft'), (1, '12 x 18 ft'), (1, '15 x 21 ft'), (1, '18 x 24 ft'),
(2, '16 x 20 ft'), (2, '18 x 24 ft'), (2, '20 x 30 ft'),
(3, '12 x 15 ft'), (3, '18 x 24 ft'), (3, '24 x 30 ft'),
(4, '15 x 18 ft'), (4, '18 x 30 ft'), (4, '24 x 36 ft');

INSERT INTO product_specs (product_id, spec) VALUES
(1, 'HDPE woven fabric'), (1, 'UV stabilized'), (1, 'Heat-sealed edges'), (1, 'Aluminium eyelets'),
(2, 'Double stitched border'), (2, 'High tear resistance'), (2, 'Rust-proof eyelets'), (2, 'Transport grade finish'),
(3, 'Water-resistant coating'), (3, 'Flexible folding'), (3, 'Farm-grade polymer'), (3, 'Easy wash surface'),
(4, 'Abrasion resistant'), (4, 'Industrial weave'), (4, 'Corner reinforcement'), (4, 'All-weather usage');

INSERT INTO product_gsm_options (product_id, gsm_option_id)
SELECT 1, id FROM gsm_options WHERE value IN (120, 150, 200, 250)
UNION ALL SELECT 2, id FROM gsm_options WHERE value IN (150, 200, 250)
UNION ALL SELECT 3, id FROM gsm_options WHERE value IN (120, 150, 200)
UNION ALL SELECT 4, id FROM gsm_options WHERE value IN (150, 200, 250);

INSERT INTO product_colors (product_id, color_id)
SELECT 1, id FROM colors WHERE name IN ('Royal Blue', 'Forest Green', 'Silver Grey')
UNION ALL SELECT 2, id FROM colors WHERE name IN ('Royal Blue', 'Graphite Black', 'Signal Yellow')
UNION ALL SELECT 3, id FROM colors WHERE name IN ('Forest Green', 'Silver Grey', 'Royal Blue')
UNION ALL SELECT 4, id FROM colors WHERE name IN ('Graphite Black', 'Signal Yellow', 'Royal Blue');
