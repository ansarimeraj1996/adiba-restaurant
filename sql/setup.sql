-- ADIBA Restaurant v3 — Full Database Setup
-- Run this entire file in MySQL Workbench

CREATE DATABASE IF NOT EXISTS adiba_restaurant;
USE adiba_restaurant;

CREATE TABLE IF NOT EXISTS menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  image VARCHAR(500),
  is_available BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  date VARCHAR(20) NOT NULL,
  time VARCHAR(20) NOT NULL,
  guests INT NOT NULL,
  occasion VARCHAR(100),
  message TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  image VARCHAR(500) NOT NULL,
  category VARCHAR(100) DEFAULT 'general',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS team_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  image VARCHAR(500),
  bio TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  `key` VARCHAR(100) NOT NULL UNIQUE,
  value TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Seed: Default menu items
INSERT IGNORE INTO menu_items (name, description, price, category, is_available, is_featured) VALUES
('Butter Chicken', 'Creamy tomato-based curry with tender chicken pieces, slow-cooked to perfection', 320.00, 'Main Course', TRUE, TRUE),
('Paneer Tikka', 'Grilled cottage cheese marinated in yogurt and aromatic spices', 280.00, 'Starters', TRUE, TRUE),
('Dum Biryani', 'Fragrant basmati rice layered with tender meat and saffron', 380.00, 'Rice & Biryani', TRUE, TRUE),
('Dal Makhani', 'Slow-cooked black lentils simmered overnight in a rich butter gravy', 220.00, 'Main Course', TRUE, FALSE),
('Seekh Kebab', 'Minced lamb mixed with fresh herbs, skewered and grilled over charcoal', 320.00, 'Starters', TRUE, FALSE),
('Garlic Naan', 'Soft leavened bread topped with garlic and butter, baked in tandoor', 80.00, 'Breads', TRUE, FALSE),
('Gulab Jamun', 'Soft milk-solid dumplings soaked in rose-flavoured sugar syrup', 120.00, 'Desserts', TRUE, FALSE),
('Mango Lassi', 'Thick yogurt blended with fresh Alphonso mangoes and a pinch of cardamom', 100.00, 'Beverages', TRUE, FALSE),
('Shahi Paneer', 'Cottage cheese in a royal cashew and tomato gravy with cream', 300.00, 'Main Course', TRUE, FALSE),
('Samosa (2 pcs)', 'Crispy pastry filled with spiced potatoes and peas, served with mint chutney', 80.00, 'Starters', TRUE, FALSE);

-- Seed: Default team members
INSERT IGNORE INTO team_members (name, role, bio, display_order) VALUES
('Chef Arjun Sharma', 'Head Chef', 'Two decades of culinary mastery across India''s finest kitchens. Specialises in Mughlai and North Indian cuisines.', 1),
('Priya Mehta', 'Restaurant Manager', 'Ensures every guest feels welcomed from the moment they walk in. Her warmth defines the ADIBA experience.', 2),
('Chef Ravi Kumar', 'Sous Chef', 'Expert in traditional Awadhi cooking techniques, bringing authenticity to every dish.', 3);

-- Seed: default site settings
INSERT IGNORE INTO site_settings (`key`, value) VALUES
('restaurant_name', 'ADIBA'),
('address', '123, Mamuranipur, Jhansi, Uttar Pradesh 284204'),
('phone', '+91 95068 22684'),
('email', 'info@adiba-restaurant.com'),
('opening_hours_weekday', '12:00 PM – 11:00 PM'),
('opening_hours_weekend', '11:00 AM – 11:00 PM');
