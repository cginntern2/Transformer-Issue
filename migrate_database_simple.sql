-- =====================================================
-- Migration Script: Add Missing Columns to Tables
-- This script adds columns to the 4 main tables
-- If a column already exists, MySQL will show an error but continue
-- =====================================================

USE `transformer_issue`;

-- =====================================================
-- Add columns to RM table
-- =====================================================
ALTER TABLE `rm` 
ADD COLUMN `sl_no` INT DEFAULT NULL COMMENT 'SL #' AFTER `id`;

ALTER TABLE `rm` 
ADD COLUMN `product_code` VARCHAR(100) NULL COMMENT 'Product Code' AFTER `sl_no`;

ALTER TABLE `rm` 
ADD COLUMN `items_name` VARCHAR(255) NULL COMMENT 'Items Name' AFTER `category`;

ALTER TABLE `rm` 
ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty' AFTER `unit`;

ALTER TABLE `rm` 
ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)' AFTER `opening_qty`;

ALTER TABLE `rm` 
ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty' AFTER `opening_value`;

ALTER TABLE `rm` 
ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)' AFTER `received_qty`;

ALTER TABLE `rm` 
ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty' AFTER `received_value`;

ALTER TABLE `rm` 
ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)' AFTER `issued_qty`;

ALTER TABLE `rm` 
ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty' AFTER `issued_value`;

ALTER TABLE `rm` 
ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)' AFTER `closing_qty`;

ALTER TABLE `rm` 
ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)' AFTER `closing_value`;

-- =====================================================
-- Add columns to CONSUMABLE table
-- =====================================================
ALTER TABLE `consumable` 
ADD COLUMN `sl_no` INT DEFAULT NULL COMMENT 'SL #' AFTER `id`;

ALTER TABLE `consumable` 
ADD COLUMN `product_code` VARCHAR(100) NULL COMMENT 'Product Code' AFTER `sl_no`;

ALTER TABLE `consumable` 
ADD COLUMN `items_name` VARCHAR(255) NULL COMMENT 'Items Name' AFTER `category`;

ALTER TABLE `consumable` 
ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty' AFTER `unit`;

ALTER TABLE `consumable` 
ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)' AFTER `opening_qty`;

ALTER TABLE `consumable` 
ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty' AFTER `opening_value`;

ALTER TABLE `consumable` 
ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)' AFTER `received_qty`;

ALTER TABLE `consumable` 
ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty' AFTER `received_value`;

ALTER TABLE `consumable` 
ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)' AFTER `issued_qty`;

ALTER TABLE `consumable` 
ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty' AFTER `issued_value`;

ALTER TABLE `consumable` 
ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)' AFTER `closing_qty`;

ALTER TABLE `consumable` 
ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)' AFTER `closing_value`;

-- =====================================================
-- Add columns to SPARE_PARTS table
-- =====================================================
ALTER TABLE `spare_parts` 
ADD COLUMN `sl_no` INT DEFAULT NULL COMMENT 'SL #' AFTER `id`;

ALTER TABLE `spare_parts` 
ADD COLUMN `product_code` VARCHAR(100) NULL COMMENT 'Product Code' AFTER `sl_no`;

ALTER TABLE `spare_parts` 
ADD COLUMN `items_name` VARCHAR(255) NULL COMMENT 'Items Name' AFTER `product_code`;

ALTER TABLE `spare_parts` 
ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty' AFTER `unit`;

ALTER TABLE `spare_parts` 
ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)' AFTER `opening_qty`;

ALTER TABLE `spare_parts` 
ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty' AFTER `opening_value`;

ALTER TABLE `spare_parts` 
ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)' AFTER `received_qty`;

ALTER TABLE `spare_parts` 
ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty' AFTER `received_value`;

ALTER TABLE `spare_parts` 
ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)' AFTER `issued_qty`;

ALTER TABLE `spare_parts` 
ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty' AFTER `issued_value`;

ALTER TABLE `spare_parts` 
ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)' AFTER `closing_qty`;

ALTER TABLE `spare_parts` 
ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)' AFTER `closing_value`;

-- =====================================================
-- Add columns to REUSABLE table
-- =====================================================
ALTER TABLE `reusable` 
ADD COLUMN `sl_no` INT DEFAULT NULL COMMENT 'SL #' AFTER `id`;

ALTER TABLE `reusable` 
ADD COLUMN `product_code` VARCHAR(100) NULL COMMENT 'Product Code' AFTER `sl_no`;

ALTER TABLE `reusable` 
ADD COLUMN `items_name` VARCHAR(255) NULL COMMENT 'Items Name' AFTER `product_code`;

ALTER TABLE `reusable` 
ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty' AFTER `unit`;

ALTER TABLE `reusable` 
ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)' AFTER `opening_qty`;

ALTER TABLE `reusable` 
ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty' AFTER `opening_value`;

ALTER TABLE `reusable` 
ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)' AFTER `received_qty`;

ALTER TABLE `reusable` 
ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty' AFTER `received_value`;

ALTER TABLE `reusable` 
ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)' AFTER `issued_qty`;

ALTER TABLE `reusable` 
ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty' AFTER `issued_value`;

ALTER TABLE `reusable` 
ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)' AFTER `closing_qty`;

ALTER TABLE `reusable` 
ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)' AFTER `closing_value`;

-- Verification
SELECT 'Migration completed! Check your tables to verify columns were added.' as status;
DESCRIBE rm;

