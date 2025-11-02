-- =====================================================
-- ALTER Script: Add Balance Columns to Existing Tables
-- Run this if you already created the database without balance columns
-- =====================================================

USE `transformer_issue`;

-- =====================================================
-- ALTER RM Table
-- =====================================================
ALTER TABLE `rm`
ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening quantity' AFTER `unit`,
ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening value in Taka' AFTER `opening_qty`,
ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received quantity' AFTER `opening_value`,
ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received value in Taka' AFTER `received_qty`,
ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued quantity' AFTER `received_value`,
ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued value in Taka' AFTER `issued_qty`,
ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing balance quantity' AFTER `issued_value`,
ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing balance value in Taka' AFTER `closing_qty`,
ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate per unit in Taka' AFTER `closing_value`;

-- =====================================================
-- ALTER CONSUMABLE Table
-- =====================================================
ALTER TABLE `consumable`
ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening quantity' AFTER `unit`,
ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening value in Taka' AFTER `opening_qty`,
ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received quantity' AFTER `opening_value`,
ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received value in Taka' AFTER `received_qty`,
ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued quantity' AFTER `received_value`,
ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued value in Taka' AFTER `issued_qty`,
ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing balance quantity' AFTER `issued_value`,
ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing balance value in Taka' AFTER `closing_qty`,
ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate per unit in Taka' AFTER `closing_value`;

-- =====================================================
-- ALTER SPARE_PARTS Table
-- =====================================================
ALTER TABLE `spare_parts`
ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening quantity' AFTER `unit`,
ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening value in Taka' AFTER `opening_qty`,
ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received quantity' AFTER `opening_value`,
ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received value in Taka' AFTER `received_qty`,
ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued quantity' AFTER `received_value`,
ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued value in Taka' AFTER `issued_qty`,
ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing balance quantity' AFTER `issued_value`,
ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing balance value in Taka' AFTER `closing_qty`,
ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate per unit in Taka' AFTER `closing_value`;

-- =====================================================
-- ALTER REUSABLE Table
-- =====================================================
ALTER TABLE `reusable`
ADD COLUMN `opening_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Opening quantity' AFTER `unit`,
ADD COLUMN `opening_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Opening value in Taka' AFTER `opening_qty`,
ADD COLUMN `received_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Received quantity' AFTER `opening_value`,
ADD COLUMN `received_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Received value in Taka' AFTER `received_qty`,
ADD COLUMN `issued_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Issued quantity' AFTER `received_value`,
ADD COLUMN `issued_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Issued value in Taka' AFTER `issued_qty`,
ADD COLUMN `closing_qty` DECIMAL(15, 3) DEFAULT 0 COMMENT 'Closing balance quantity' AFTER `issued_value`,
ADD COLUMN `closing_value` DECIMAL(15, 2) DEFAULT 0 COMMENT 'Closing balance value in Taka' AFTER `closing_qty`,
ADD COLUMN `rate` DECIMAL(15, 2) DEFAULT NULL COMMENT 'Rate per unit in Taka' AFTER `closing_value`;

-- =====================================================
-- Verification Query (run this to check the columns were added)
-- =====================================================
-- SELECT COLUMN_NAME, DATA_TYPE, COLUMN_TYPE, COLUMN_COMMENT 
-- FROM INFORMATION_SCHEMA.COLUMNS 
-- WHERE TABLE_SCHEMA = 'transformer_issue' 
-- AND TABLE_NAME = 'rm' 
-- ORDER BY ORDINAL_POSITION;

