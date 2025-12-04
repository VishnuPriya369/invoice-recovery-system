-- Create database
CREATE DATABASE IF NOT EXISTS invoice_recovery_db;
USE invoice_recovery_db;

-- Clients table
CREATE TABLE IF NOT EXISTS clients (
    id INT PRIMARY KEY AUTO_INCREMENT,
    client_name VARCHAR(100) NOT NULL,
    company_name VARCHAR(100),
    city VARCHAR(50),
    contact_person VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cases table
CREATE TABLE IF NOT EXISTS cases (
    id INT PRIMARY KEY AUTO_INCREMENT,
    client_id INT NOT NULL,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    invoice_amount DECIMAL(10, 2) NOT NULL,
    invoice_date DATE NOT NULL,
    due_date DATE NOT NULL,
    status ENUM('New', 'In Follow-up', 'Partially Paid', 'Closed') DEFAULT 'New',
    last_follow_up_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
);

-- Indexes for performance
CREATE INDEX idx_cases_status ON cases(status);
CREATE INDEX idx_cases_due_date ON cases(due_date);
CREATE INDEX idx_cases_client_id ON cases(client_id);

-- Sample data
INSERT INTO clients (client_name, company_name, city, contact_person, phone, email) VALUES
('John Smith', 'Tech Corp', 'New York', 'John Smith', '+1-555-0101', 'john@techcorp.com'),
('Sarah Johnson', 'Global Solutions', 'London', 'Sarah Johnson', '+44-20-7946-0958', 'sarah@globalsolutions.com'),
('Robert Chen', 'Innovate Inc', 'San Francisco', 'Robert Chen', '+1-555-0102', 'robert@innovate.com');

INSERT INTO cases (client_id, invoice_number, invoice_amount, invoice_date, due_date, status, last_follow_up_notes) VALUES
(1, 'INV-2023-001', 5000.00, '2023-10-01', '2023-10-31', 'New', 'Initial follow-up scheduled'),
(2, 'INV-2023-002', 7500.00, '2023-10-05', '2023-11-04', 'In Follow-up', 'Client requested payment extension'),
(3, 'INV-2023-003', 3200.50, '2023-10-10', '2023-11-09', 'Partially Paid', 'Partial payment received');