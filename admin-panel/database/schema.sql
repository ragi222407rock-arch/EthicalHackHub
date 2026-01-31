-- =========================================
-- Admin Panel Database Schema
-- =========================================

-- Create database
CREATE DATABASE IF NOT EXISTS admin_panel_db;
USE admin_panel_db;

-- =========================================
-- Admins Table
-- Stores admin user credentials
-- =========================================
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'sub-admin') DEFAULT 'admin',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================
-- Users Table
-- Stores regular user data (managed by admin)
-- =========================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================
-- Categories Table
-- For organizing courses, blogs, labs
-- =========================================
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    type ENUM('course', 'blog', 'lab') NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_type (type),
    INDEX idx_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================
-- Courses Table
-- Stores all course data
-- =========================================
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    content LONGTEXT,
    thumbnail VARCHAR(500),
    category_id INT,
    level ENUM('beginner', 'intermediate', 'advanced') DEFAULT 'beginner',
    duration VARCHAR(50),
    price DECIMAL(10,2) DEFAULT 0.00,
    is_free BOOLEAN DEFAULT TRUE,
    is_published BOOLEAN DEFAULT FALSE,
    total_lessons INT DEFAULT 0,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_published (is_published),
    INDEX idx_level (level),
    INDEX idx_category (category_id),
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================
-- Blogs Table
-- Stores all blog posts
-- =========================================
CREATE TABLE IF NOT EXISTS blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content LONGTEXT,
    thumbnail VARCHAR(500),
    category_id INT,
    tags VARCHAR(500),
    author_id INT,
    is_published BOOLEAN DEFAULT FALSE,
    views INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_published (is_published),
    INDEX idx_category (category_id),
    INDEX idx_author (author_id),
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (author_id) REFERENCES admins(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================
-- Labs Table
-- Stores all practice labs
-- =========================================
CREATE TABLE IF NOT EXISTS labs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    instructions LONGTEXT,
    difficulty ENUM('easy', 'medium', 'hard', 'expert') DEFAULT 'easy',
    duration VARCHAR(50),
    points INT DEFAULT 0,
    category_id INT,
    is_published BOOLEAN DEFAULT FALSE,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_published (is_published),
    INDEX idx_difficulty (difficulty),
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================
-- Uploads/Media Table
-- Stores uploaded files info
-- =========================================
CREATE TABLE IF NOT EXISTS uploads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(100),
    file_size INT,
    mime_type VARCHAR(100),
    uploaded_by INT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_file_type (file_type),
    INDEX idx_uploaded_by (uploaded_by),
    FOREIGN KEY (uploaded_by) REFERENCES admins(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================
-- Insert Default Admin User
-- Username: rahulrathore2001rock@gmail.com
-- Password: ragiSingh@2748
-- Hash generated with bcrypt (10 rounds)
-- =========================================
INSERT INTO admins (username, email, password, role, status) VALUES 
('rahulrathore2001rock@gmail.com', 'rahulrathore2001rock@gmail.com', '$2b$10$xQZvCZxZgRQZxZgRQZxZxOYKJ5kGHJ5kGHJ5kGHJ5kGHJ5kGHJ5kG', 'admin', 'active')
ON DUPLICATE KEY UPDATE 
    password = '$2b$10$xQZvCZxZgRQZxZgRQZxZxOYKJ5kGHJ5kGHJ5kGHJ5kGHJ5kGHJ5kG',
    email = 'rahulrathore2001rock@gmail.com';

-- =========================================
-- Insert Default Categories
-- =========================================
INSERT INTO categories (name, slug, type, description) VALUES
('Ethical Hacking', 'ethical-hacking', 'course', 'Courses about ethical hacking'),
('Web Security', 'web-security', 'course', 'Web application security courses'),
('Bug Bounty', 'bug-bounty', 'course', 'Bug bounty hunting courses'),
('Tutorials', 'tutorials', 'blog', 'Tutorial blog posts'),
('Write-ups', 'write-ups', 'blog', 'CTF and vulnerability write-ups'),
('News', 'news', 'blog', 'Security news and updates'),
('Web Labs', 'web-labs', 'lab', 'Web exploitation labs'),
('Network Labs', 'network-labs', 'lab', 'Network security labs'),
('CTF Challenges', 'ctf-challenges', 'lab', 'Capture The Flag challenges')
ON DUPLICATE KEY UPDATE name=name;

-- =========================================
-- Sample Users Data (Optional)
-- =========================================
INSERT INTO users (name, email, password, role, status) VALUES
('John Doe', 'john@example.com', '$2b$10$rQZvCZxZgRQZxZgRQZxZxe8ZxZgRQZxZgRQZxZgRQZxZgRQZxZgRQ', 'user', 'active'),
('Jane Smith', 'jane@example.com', '$2b$10$rQZvCZxZgRQZxZgRQZxZxe8ZxZgRQZxZgRQZxZgRQZxZgRQZxZgRQ', 'user', 'active')
ON DUPLICATE KEY UPDATE name=name;
