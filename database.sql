-- =====================================================
-- Transformer Issue Database Schema
-- Database: transformer_issue
-- =====================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS `transformer_issue` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `transformer_issue`;

-- =====================================================
-- Table 1: STORES
-- Based on CEL T Stores.xlsx
-- =====================================================
CREATE TABLE IF NOT EXISTS `stores` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `display_name` VARCHAR(255) NOT NULL UNIQUE COMMENT 'Store display name (e.g., CEL/CCA-3/Store)',
  `location_type` VARCHAR(100) DEFAULT NULL COMMENT 'Type of location',
  `description` TEXT DEFAULT NULL COMMENT 'Additional store description',
  `store_type` ENUM('starting', 'intermediate', 'final') DEFAULT 'intermediate' COMMENT 'Store type: starting, intermediate, or final product store',
  `is_active` BOOLEAN DEFAULT TRUE COMMENT 'Whether the store is currently active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_display_name` (`display_name`),
  INDEX `idx_store_type` (`store_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Table 2: RM (Raw Materials)
-- Column names matching Excel Monthly Closing Report
-- =====================================================
CREATE TABLE IF NOT EXISTS `rm` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `sl_no` INT DEFAULT NULL COMMENT 'SL #',
  `product_code` VARCHAR(100) NOT NULL COMMENT 'Product Code',
  `category` VARCHAR(100) DEFAULT NULL COMMENT 'Category',
  `items_name` VARCHAR(255) NOT NULL COMMENT 'Items Name',
  `unit` VARCHAR(50) DEFAULT NULL COMMENT 'Unit',
  `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty',
  `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)',
  `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty',
  `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)',
  `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty',
  `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)',
  `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty',
  `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)',
  `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)',
  `is_active` BOOLEAN DEFAULT TRUE COMMENT 'Whether the item is currently active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_product_code` (`product_code`),
  INDEX `idx_category` (`category`),
  INDEX `idx_items_name` (`items_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Table 3: CONSUMABLE
-- Column names matching Excel Monthly Closing Report
-- =====================================================
CREATE TABLE IF NOT EXISTS `consumable` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `sl_no` INT DEFAULT NULL COMMENT 'SL #',
  `product_code` VARCHAR(100) NOT NULL COMMENT 'Product Code',
  `category` VARCHAR(100) DEFAULT NULL COMMENT 'Category',
  `items_name` VARCHAR(255) NOT NULL COMMENT 'Items Name',
  `unit` VARCHAR(50) DEFAULT NULL COMMENT 'Unit',
  `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty',
  `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)',
  `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty',
  `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)',
  `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty',
  `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)',
  `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty',
  `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)',
  `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)',
  `is_active` BOOLEAN DEFAULT TRUE COMMENT 'Whether the item is currently active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_product_code` (`product_code`),
  INDEX `idx_category` (`category`),
  INDEX `idx_items_name` (`items_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Table 4: SPARE_PARTS
-- Column names matching Excel Monthly Closing Report
-- =====================================================
CREATE TABLE IF NOT EXISTS `spare_parts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `sl_no` INT DEFAULT NULL COMMENT 'SL #',
  `product_code` VARCHAR(100) NOT NULL COMMENT 'Product Code',
  `items_name` VARCHAR(255) NOT NULL COMMENT 'Items Name',
  `unit` VARCHAR(50) DEFAULT NULL COMMENT 'Unit',
  `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty',
  `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)',
  `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty',
  `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)',
  `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty',
  `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)',
  `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty',
  `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)',
  `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)',
  `is_active` BOOLEAN DEFAULT TRUE COMMENT 'Whether the item is currently active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_product_code` (`product_code`),
  INDEX `idx_items_name` (`items_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Table 5: REUSABLE
-- Column names matching Excel Monthly Closing Report
-- =====================================================
CREATE TABLE IF NOT EXISTS `reusable` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `sl_no` INT DEFAULT NULL COMMENT 'SL #',
  `product_code` VARCHAR(100) NOT NULL COMMENT 'Product Code',
  `items_name` VARCHAR(255) NOT NULL COMMENT 'Items Name',
  `unit` VARCHAR(50) DEFAULT NULL COMMENT 'Unit',
  `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty',
  `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)',
  `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty',
  `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)',
  `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty',
  `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)',
  `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty',
  `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)',
  `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)',
  `is_active` BOOLEAN DEFAULT TRUE COMMENT 'Whether the item is currently active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_product_code` (`product_code`),
  INDEX `idx_items_name` (`items_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Table 6: MONTHLY_CLOSING_REPORTS
-- Stores opening and closing balances from monthly Excel uploads
-- =====================================================
CREATE TABLE IF NOT EXISTS `monthly_closing_reports` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `report_month` VARCHAR(20) NOT NULL COMMENT 'Month-Year (e.g., Sep-2025)',
  `item_type` ENUM('rm', 'consumable', 'spare_parts', 'reusable') NOT NULL COMMENT 'Type of item',
  `item_code` VARCHAR(100) NOT NULL COMMENT 'Product code from the item table',
  `store_id` INT DEFAULT NULL COMMENT 'Reference to stores table (NULL for total/all stores)',
  `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening quantity',
  `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening value in Taka',
  `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received quantity during the month',
  `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received value in Taka',
  `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued quantity during the month',
  `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued value in Taka',
  `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing quantity',
  `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing value in Taka',
  `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate per unit in Taka',
  `challan_no` VARCHAR(100) DEFAULT NULL COMMENT 'Challan number if applicable',
  `indent_no` VARCHAR(100) DEFAULT NULL COMMENT 'Indent number if applicable',
  `invoice_no` VARCHAR(100) DEFAULT NULL COMMENT 'Invoice number if applicable',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`store_id`) REFERENCES `stores`(`id`) ON DELETE SET NULL,
  INDEX `idx_report_month` (`report_month`),
  INDEX `idx_item_type_code` (`item_type`, `item_code`),
  INDEX `idx_store_id` (`store_id`),
  UNIQUE KEY `unique_report_item_store` (`report_month`, `item_type`, `item_code`, `store_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Sample Data: Insert Stores from CEL T Stores.xlsx
-- =====================================================
INSERT INTO `stores` (`display_name`, `location_type`) VALUES
('CEL/Delivery', 'Delivery'),
('CEL/CCA-3/Store', 'Store'),
('CEL/CCA/Store', 'Store'),
('CEL/Common-3/Store', 'Store'),
('CEL/Copper Drawing-3/Store', 'Store'),
('CEL/Copper Drawing/Store', 'Store'),
('CEL/CRGO-3/Store', 'Store'),
('CEL/CRGO/Store', 'Store'),
('CEL/IT', 'IT'),
('CEL/Final Assembly-3/Store', 'Store'),
('CEL/Final Assembly/Store', 'Store'),
('CEL/Admin', 'Admin'),
('CEL/Powder Coating-3/Store', 'Store'),
('CEL/Powder Coating/Store', 'Store'),
('CEL/Repair', 'Repair'),
('CEL/Return', 'Return'),
('CEL/Reusable Product/Store', 'Store'),
('CEL/Maintenance', 'Maintenance'),
('CEL/Stock', 'Stock'),
('CEL/Stock/CEL/Stock', 'Stock'),
('CEL/Sub-Station', 'Sub-Station'),
('CEL/Supper Enamel-3/Store', 'Store'),
('CEL/Supper Enamel/Store', 'Store'),
('CEL/Tank-3/Store', 'Store'),
('CEL/Tank/Store', 'Store'),
('CEL/Winding-3/Store', 'Store'),
('CEL/Winding/Store', 'Store')
ON DUPLICATE KEY UPDATE `display_name` = VALUES(`display_name`);

-- =====================================================
-- Notes:
-- - The 4 main tables (rm, consumable, spare_parts, reusable) 
--   store product master data AND current inventory balances
-- - Each table has Opening, Received, Issued, and Closing Balance
--   with both Quantity and Value columns matching the Excel structure
-- - Monthly Excel uploads will update these balance columns directly
-- =====================================================

