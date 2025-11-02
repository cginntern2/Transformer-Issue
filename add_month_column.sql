-- =====================================================
-- Add month column to RM, Consumable, Spare Parts, and Reusable tables
-- =====================================================

USE `transformer_issue`;

-- Add month column to rm table
ALTER TABLE `rm` 
ADD COLUMN `month` VARCHAR(20) NULL COMMENT 'Month-Year (e.g., Sep-2025)' AFTER `id`;

-- Add month column to consumable table
ALTER TABLE `consumable` 
ADD COLUMN `month` VARCHAR(20) NULL COMMENT 'Month-Year (e.g., Sep-2025)' AFTER `id`;

-- Add month column to spare_parts table
ALTER TABLE `spare_parts` 
ADD COLUMN `month` VARCHAR(20) NULL COMMENT 'Month-Year (e.g., Sep-2025)' AFTER `id`;

-- Add month column to reusable table
ALTER TABLE `reusable` 
ADD COLUMN `month` VARCHAR(20) NULL COMMENT 'Month-Year (e.g., Sep-2025)' AFTER `id`;

-- Add index for better query performance
ALTER TABLE `rm` ADD INDEX `idx_month` (`month`);
ALTER TABLE `consumable` ADD INDEX `idx_month` (`month`);
ALTER TABLE `spare_parts` ADD INDEX `idx_month` (`month`);
ALTER TABLE `reusable` ADD INDEX `idx_month` (`month`);

SELECT 'Month column added successfully!' as status;

