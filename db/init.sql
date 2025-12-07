DROP DATABASE IF EXISTS dick_67130500105;
CREATE DATABASE dick_67130500105;

USE dick_67130500105;
-- Create Tables
CREATE TABLE categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE books (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    author VARCHAR(50) NOT NULL,
    price DOUBLE DEFAULT 0.0,
    category_id INT UNSIGNED NOT NULL,
    CONSTRAINT fk_category FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE members (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    phone VARCHAR(15)
);

CREATE TABLE rentals (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    member_id INT UNSIGNED NOT NULL,
    book_id INT UNSIGNED NOT NULL,
    rental_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    return_date DATETIME NULL,
    status ENUM('borrowed', 'returned') DEFAULT 'borrowed',
    CONSTRAINT fk_member FOREIGN KEY (member_id) REFERENCES members(id),
    CONSTRAINT fk_book FOREIGN KEY (book_id) REFERENCES books(id)
);

-- Insert Dummy Data
INSERT INTO categories (name) VALUES 
('Fiction'), ('Technology'), ('Business'), ('Comics');

INSERT INTO books (title, author, price, category_id) VALUES 
('The Great Gatsby', 'F. Scott Fitzgerald', 250.0, 1),
('Clean Code', 'Robert C. Martin', 850.0, 2),
('Zero to One', 'Peter Thiel', 450.0, 3),
('One Piece Vol.1', 'Eiichiro Oda', 75.0, 4),
('Introduction to Java', 'Liang', 600.0, 2);

INSERT INTO members (name, email, phone) VALUES 
('John Doe', 'john@example.com', '0812345678'),
('Jane Smith', 'jane@example.com', '0898765432'),
('Bob Johnson', 'bob@example.com', '0855555555');

INSERT INTO rentals (member_id, book_id, rental_date, status) VALUES 
(1, 2, '2024-01-01 10:00:00', 'borrowed'),
(1, 4, '2024-01-02 11:30:00', 'borrowed'),
(2, 1, '2024-01-03 09:00:00', 'returned'),
(3, 3, '2024-01-04 14:20:00', 'borrowed');