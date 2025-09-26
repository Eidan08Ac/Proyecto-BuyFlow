-- ==============================================
-- 1. CREAR BASE DE DATOS
-- ==============================================
DROP DATABASE IF EXISTS buyflow_db;
CREATE DATABASE buyflow_db;
USE buyflow_db;

-- ==============================================
-- 2. CREAR TABLAS (estructura de createDatabase.sql)
-- ==============================================

-- Ejemplo (ajusta con tu script real de createDatabase.sql):
CREATE TABLE categories (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    parent_id CHAR(36),
    image_url VARCHAR(255),
    FOREIGN KEY (parent_id) REFERENCES categories(id)
);

CREATE TABLE brands (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    logo_url VARCHAR(255),
    website_url VARCHAR(255)
);

CREATE TABLE users (
    id CHAR(36) PRIMARY KEY,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    role ENUM('admin','vendor','customer') DEFAULT 'customer',
    email_verified BOOLEAN DEFAULT false
);

CREATE TABLE user_addresses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id CHAR(36),
    address_line_1 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100),
    is_default BOOLEAN DEFAULT false,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE products (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    short_description VARCHAR(255),
    sku VARCHAR(100) UNIQUE,
    price DECIMAL(10,2),
    compare_price DECIMAL(10,2),
    category_id CHAR(36),
    brand_id CHAR(36),
    stock_quantity INT,
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (brand_id) REFERENCES brands(id)
);

CREATE TABLE product_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id CHAR(36),
    image_url VARCHAR(255),
    alt_text VARCHAR(255),
    sort_order INT DEFAULT 0,
    is_primary BOOLEAN DEFAULT false,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE product_variants (
    id CHAR(36) PRIMARY KEY,
    product_id CHAR(36),
    name VARCHAR(150),
    sku VARCHAR(100),
    price DECIMAL(10,2),
    stock_quantity INT,
    variant_options JSON,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE shopping_carts (
    id CHAR(36) PRIMARY KEY,
    user_id CHAR(36),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cart_id CHAR(36),
    product_id CHAR(36),
    variant_id CHAR(36),
    quantity INT,
    price DECIMAL(10,2),
    FOREIGN KEY (cart_id) REFERENCES shopping_carts(id),
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (variant_id) REFERENCES product_variants(id)
);

CREATE TABLE orders (
    id CHAR(36) PRIMARY KEY,
    user_id CHAR(36),
    order_number VARCHAR(50) UNIQUE,
    status ENUM('pending','confirmed','shipped','delivered','cancelled') DEFAULT 'pending',
    subtotal DECIMAL(10,2),
    tax_amount DECIMAL(10,2),
    shipping_amount DECIMAL(10,2),
    total_amount DECIMAL(10,2),
    payment_status ENUM('pending','paid','failed','refunded') DEFAULT 'pending',
    shipping_address JSON,
    billing_address JSON,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id CHAR(36),
    product_id CHAR(36),
    quantity INT,
    unit_price DECIMAL(10,2),
    total_price DECIMAL(10,2),
    product_snapshot JSON,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id CHAR(36),
    payment_method VARCHAR(50),
    amount DECIMAL(10,2),
    status ENUM('pending','completed','failed','refunded'),
    transaction_id VARCHAR(100),
    FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE product_reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id CHAR(36),
    user_id CHAR(36),
    rating INT CHECK (rating >=1 AND rating <=5),
    title VARCHAR(100),
    comment TEXT,
    is_verified_purchase BOOLEAN DEFAULT false,
    is_approved BOOLEAN DEFAULT false,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE wishlists (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id CHAR(36),
    product_id CHAR(36),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE marketplace_integrations (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(100),
    api_endpoint VARCHAR(255),
    is_active BOOLEAN DEFAULT true
);

CREATE TABLE marketplace_products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    marketplace_id CHAR(36),
    external_product_id VARCHAR(100),
    product_id CHAR(36),
    external_url VARCHAR(255),
    FOREIGN KEY (marketplace_id) REFERENCES marketplace_integrations(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- ==============================================
-- 3. INSERTAR DATOS (todo lo que estaba en seedDatabase.sql)
-- ==============================================

-- Aquí copias y pegas todo lo que ya tienes en tu script seedDatabase.sql
-- (categorías, marcas, usuarios, productos, carritos, órdenes, etc.)

