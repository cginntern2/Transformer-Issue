-- =====================================================
-- Migration Script: Add Missing Columns to Tables
-- This script safely adds columns only if they don't exist
-- Run this in MySQL to update your existing database
-- =====================================================

USE `transformer_issue`;

-- =====================================================
-- Helper: Check if column exists before adding
-- =====================================================

-- Add columns to RM table
SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'transformer_issue' 
  AND TABLE_NAME = 'rm' 
  AND COLUMN_NAME = 'sl_no'
);

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `rm` ADD COLUMN `sl_no` INT DEFAULT NULL COMMENT ''SL #'' AFTER `id`', 
  'SELECT "Column sl_no already exists in rm table" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'transformer_issue' 
  AND TABLE_NAME = 'rm' 
  AND COLUMN_NAME = 'product_code'
);

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `rm` ADD COLUMN `product_code` VARCHAR(100) NOT NULL COMMENT ''Product Code'' AFTER `sl_no`', 
  'SELECT "Column product_code already exists in rm table" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'transformer_issue' 
  AND TABLE_NAME = 'rm' 
  AND COLUMN_NAME = 'items_name'
);

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `rm` ADD COLUMN `items_name` VARCHAR(255) NOT NULL COMMENT ''Items Name'' AFTER `category`', 
  'SELECT "Column items_name already exists in rm table" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add balance columns to RM table if they don't exist
SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'transformer_issue' 
  AND TABLE_NAME = 'rm' 
  AND COLUMN_NAME = 'opening_qty'
);

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `rm` ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Opening Qty'' AFTER `unit`,
   ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Opening Value(Tk.)'' AFTER `opening_qty`,
   ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Received Qty'' AFTER `opening_value`,
   ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Received Value(Tk.)'' AFTER `received_qty`,
   ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Issued Qty'' AFTER `received_value`,
   ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Issued Value(Tk.)'' AFTER `issued_qty`,
   ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Closing Qty'' AFTER `issued_value`,
   ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Closing Value(Tk.)'' AFTER `closing_qty`,
   ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT ''Rate(Tk)'' AFTER `closing_value`', 
  'SELECT "Balance columns already exist in rm table" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- =====================================================
-- Add columns to CONSUMABLE table
-- =====================================================
SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'transformer_issue' 
  AND TABLE_NAME = 'consumable' 
  AND COLUMN_NAME = 'opening_qty'
);

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `consumable` ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Opening Qty'' AFTER `unit`,
   ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Opening Value(Tk.)'' AFTER `opening_qty`,
   ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Received Qty'' AFTER `opening_value`,
   ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Received Value(Tk.)'' AFTER `received_qty`,
   ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Issued Qty'' AFTER `received_value`,
   ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Issued Value(Tk.)'' AFTER `issued_qty`,
   ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Closing Qty'' AFTER `issued_value`,
   ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Closing Value(Tk.)'' AFTER `closing_qty`,
   ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT ''Rate(Tk)'' AFTER `closing_value`', 
  'SELECT "Balance columns already exist in consumable table" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- =====================================================
-- Add columns to SPARE_PARTS table
-- =====================================================
SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'transformer_issue' 
  AND TABLE_NAME = 'spare_parts' 
  AND COLUMN_NAME = 'opening_qty'
);

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `spare_parts` ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Opening Qty'' AFTER `unit`,
   ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Opening Value(Tk.)'' AFTER `opening_qty`,
   ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Received Qty'' AFTER `opening_value`,
   ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Received Value(Tk.)'' AFTER `received_qty`,
   ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Issued Qty'' AFTER `received_value`,
   ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Issued Value(Tk.)'' AFTER `issued_qty`,
   ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Closing Qty'' AFTER `issued_value`,
   ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Closing Value(Tk.)'' AFTER `closing_qty`,
   ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT ''Rate(Tk)'' AFTER `closing_value`', 
  'SELECT "Balance columns already exist in spare_parts table" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- =====================================================
-- Add columns to REUSABLE table
-- =====================================================
SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'transformer_issue' 
  AND TABLE_NAME = 'reusable' 
  AND COLUMN_NAME = 'opening_qty'
);

SET @sql = IF(@col_exists = 0, 
  'ALTER TABLE `reusable` ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Opening Qty'' AFTER `unit`,
   ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Opening Value(Tk.)'' AFTER `opening_qty`,
   ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Received Qty'' AFTER `opening_value`,
   ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Received Value(Tk.)'' AFTER `received_qty`,
   ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Issued Qty'' AFTER `received_value`,
   ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Issued Value(Tk.)'' AFTER `issued_qty`,
   ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT ''Closing Qty'' AFTER `issued_value`,
   ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT ''Closing Value(Tk.)'' AFTER `closing_qty`,
   ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT ''Rate(Tk)'' AFTER `closing_value`', 
  'SELECT "Balance columns already exist in reusable table" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- =====================================================
-- Verification: Check columns in RM table
-- =====================================================
SELECT 
  'RM Table Columns:' as info,
  COLUMN_NAME, 
  DATA_TYPE, 
  COLUMN_TYPE, 
  COLUMN_COMMENT 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'transformer_issue' 
AND TABLE_NAME = 'rm' 
ORDER BY ORDINAL_POSITION;

SELECT 'Migration completed! Check the output above to verify columns were added.' as status;

