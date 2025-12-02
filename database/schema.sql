-- Canteen Management System Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS canteen_db;
USE canteen_db;

-- Users table (for customers)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admins table
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products/Menu items table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    image VARCHAR(255),
    availability BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'preparing', 'ready', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert default admin account (plaintext password)
INSERT INTO admins (name, email, password) VALUES 
('Admin', 'admin@canteen.com', 'admin123');

-- Insert sample products
INSERT INTO products (name, description, price, category, image, availability) VALUES
('Chicken Burger', 'Juicy grilled chicken burger with fresh vegetables', 5.99, 'Main Course', 'burger.jpg', TRUE),
('Veggie Pizza', 'Delicious vegetarian pizza with assorted toppings', 8.99, 'Main Course', 'pizza.jpg', TRUE),
('Caesar Salad', 'Fresh romaine lettuce with caesar dressing and croutons', 4.99, 'Salads', 'salad.jpg', TRUE),
('French Fries', 'Crispy golden french fries', 2.99, 'Sides', 'fries.jpg', TRUE),
('Chocolate Cake', 'Rich chocolate cake with chocolate frosting', 3.99, 'Desserts', 'cake.jpg', TRUE),
('Iced Coffee', 'Refreshing iced coffee', 2.49, 'Beverages', 'coffee.jpg', TRUE),
('Orange Juice', 'Fresh squeezed orange juice', 2.99, 'Beverages', 'juice.jpg', TRUE),
('Grilled Sandwich', 'Toasted sandwich with cheese and vegetables', 4.49, 'Main Course', 'sandwich.jpg', TRUE),
('Pasta Alfredo', 'Creamy alfredo pasta with parmesan cheese', 7.99, 'Main Course', 'pasta.jpg', TRUE),
('Mineral Water', 'Bottled mineral water', 1.49, 'Beverages', 'water.jpg', TRUE);

-- Insert sample user (plaintext password)
INSERT INTO users (name, email, password, phone) VALUES
('John Doe', 'user@canteen.com', 'user123', '1234567890');