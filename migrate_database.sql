-- =====================================================
-- Migration Script: Add Missing Columns to Tables
-- Run this in MySQL to add the quantity and value columns
-- =====================================================

USE `transformer_issue`;

-- =====================================================
-- Add columns to RM table
-- =====================================================
ALTER TABLE `rm` 
ADD COLUMN IF NOT EXISTS `sl_no` INT DEFAULT NULL COMMENT 'SL #' AFTER `id`,
ADD COLUMN IF NOT EXISTS `product_code` VARCHAR(100) NULL COMMENT 'Product Code' AFTER `sl_no`,
ADD COLUMN IF NOT EXISTS `items_name` VARCHAR(255) NULL COMMENT 'Items Name' AFTER `category`,
ADD COLUMN IF NOT EXISTS `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty' AFTER `unit`,
ADD COLUMN IF NOT EXISTS `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)' AFTER `opening_qty`,
ADD COLUMN IF NOT EXISTS `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty' AFTER `opening_value`,
ADD COLUMN IF NOT EXISTS `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)' AFTER `received_qty`,
ADD COLUMN IF NOT EXISTS `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty' AFTER `received_value`,
ADD COLUMN IF NOT EXISTS `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)' AFTER `issued_qty`,
ADD COLUMN IF NOT EXISTS `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty' AFTER `issued_value`,
ADD COLUMN IF NOT EXISTS `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)' AFTER `closing_qty`,
ADD COLUMN IF NOT EXISTS `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)' AFTER `closing_value`;

-- =====================================================
-- Add columns to CONSUMABLE table
-- =====================================================
ALTER TABLE `consumable` 
ADD COLUMN IF NOT EXISTS `sl_no` INT DEFAULT NULL COMMENT 'SL #' AFTER `id`,
ADD COLUMN IF NOT EXISTS `product_code` VARCHAR(100) NULL COMMENT 'Product Code' AFTER `sl_no`,
ADD COLUMN IF NOT EXISTS `items_name` VARCHAR(255) NULL COMMENT 'Items Name' AFTER `category`,
ADD COLUMN IF NOT EXISTS `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty' AFTER `unit`,
ADD COLUMN IF NOT EXISTS `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)' AFTER `opening_qty`,
ADD COLUMN IF NOT EXISTS `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty' AFTER `opening_value`,
ADD COLUMN IF NOT EXISTS `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)' AFTER `received_qty`,
ADD COLUMN IF NOT EXISTS `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty' AFTER `received_value`,
ADD COLUMN IF NOT EXISTS `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)' AFTER `issued_qty`,
ADD COLUMN IF NOT EXISTS `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty' AFTER `issued_value`,
ADD COLUMN IF NOT EXISTS `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)' AFTER `closing_qty`,
ADD COLUMN IF NOT EXISTS `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)' AFTER `closing_value`;

-- =====================================================
-- Add columns to SPARE_PARTS table
-- =====================================================
ALTER TABLE `spare_parts` 
ADD COLUMN IF NOT EXISTS `sl_no` INT DEFAULT NULL COMMENT 'SL #' AFTER `id`,
ADD COLUMN IF NOT EXISTS `product_code` VARCHAR(100) NULL COMMENT 'Product Code' AFTER `sl_no`,
ADD COLUMN IF NOT EXISTS `items_name` VARCHAR(255) NULL COMMENT 'Items Name' AFTER `product_code`,
ADD COLUMN IF NOT EXISTS `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty' AFTER `unit`,
ADD COLUMN IF NOT EXISTS `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)' AFTER `opening_qty`,
ADD COLUMN IF NOT EXISTS `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty' AFTER `opening_value`,
ADD COLUMN IF NOT EXISTS `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)' AFTER `received_qty`,
ADD COLUMN IF NOT EXISTS `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty' AFTER `received_value`,
ADD COLUMN IF NOT EXISTS `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)' AFTER `issued_qty`,
ADD COLUMN IF NOT EXISTS `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty' AFTER `issued_value`,
ADD COLUMN IF NOT EXISTS `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)' AFTER `closing_qty`,
ADD COLUMN IF NOT EXISTS `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)' AFTER `closing_value`;

-- =====================================================
-- Add columns to REUSABLE table
-- =====================================================
ALTER TABLE `reusable` 
ADD COLUMN IF NOT EXISTS `sl_no` INT DEFAULT NULL COMMENT 'SL #' AFTER `id`,
ADD COLUMN IF NOT EXISTS `product_code` VARCHAR(100) NULL COMMENT 'Product Code' AFTER `sl_no`,
ADD COLUMN IF NOT EXISTS `items_name` VARCHAR(255) NULL COMMENT 'Items Name' AFTER `product_code`,
ADD COLUMN IF NOT EXISTS `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening Qty' AFTER `unit`,
ADD COLUMN IF NOT EXISTS `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening Value(Tk.)' AFTER `opening_qty`,
ADD COLUMN IF NOT EXISTS `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received Qty' AFTER `opening_value`,
ADD COLUMN IF NOT EXISTS `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received Value(Tk.)' AFTER `received_qty`,
ADD COLUMN IF NOT EXISTS `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued Qty' AFTER `received_value`,
ADD COLUMN IF NOT EXISTS `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued Value(Tk.)' AFTER `issued_qty`,
ADD COLUMN IF NOT EXISTS `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing Qty' AFTER `issued_value`,
ADD COLUMN IF NOT EXISTS `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing Value(Tk.)' AFTER `closing_qty`,
ADD COLUMN IF NOT EXISTS `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate(Tk)' AFTER `closing_value`;

-- Show success message
SELECT 'Migration completed successfully! All columns have been added.' as status;

