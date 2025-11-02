# Database Column Structure Based on Monthly Closing Report

## Overview
The database is structured to match the Excel monthly closing report format. The 4 main product tables (RM, Consumable, Spare Parts, Reusable) store both product master data AND inventory balances (Opening, Received, Issued, Closing Balance) with both Quantity and Value columns, matching the Excel structure exactly.

## Table Structures

### 1. STORES Table
**Purpose:** Store locations from CEL T Stores.xlsx
**Columns:**
- `id` - Primary key
- `display_name` - Store name (e.g., "CEL/CCA-3/Store")
- `location_type` - Type of location
- `description` - Additional info
- `store_type` - starting/intermediate/final
- `is_active` - Boolean flag
- `created_at`, `updated_at` - Timestamps

### 2. RM (Raw Materials) Table
**Purpose:** Product data and inventory balances for Raw Materials
**Excel Columns Mapped:**
- `sl_no` ← "SL #"
- `product_code` ← "Product Code"
- `category` ← "Category"
- `items_name` ← "Items Name"
- `unit` ← "Unit"
- `opening_qty` ← "Opening Qty"
- `opening_value` ← "Opening Value(Tk.)"
- `received_qty` ← "Received Qty"
- `received_value` ← "Received Value(Tk.)"
- `issued_qty` ← "Issued Qty"
- `issued_value` ← "Issued Value(Tk.)"
- `closing_qty` ← "Closing Balance Qty"
- `closing_value` ← "Closing Balance Value(Tk.)"
- `rate` ← "Rate(Tk)"

**Note:** This table stores both product master data AND current inventory balances.

### 3. CONSUMABLE Table
**Purpose:** Product data and inventory balances for Consumable items
**Excel Columns Mapped:**
- `sl_no` ← "SL #"
- `product_code` ← "Product Code"
- `category` ← "Category"
- `items_name` ← "Items Name"
- `unit` ← "Unit"
- `opening_qty` ← "Opening Qty"
- `opening_value` ← "Opening Value(Tk.)"
- `received_qty` ← "Received Qty"
- `received_value` ← "Received Value(Tk.)"
- `issued_qty` ← "Issued Qty"
- `issued_value` ← "Issued Value(Tk.)"
- `closing_qty` ← "Closing Balance Qty"
- `closing_value` ← "Closing Balance Value(Tk.)"
- `rate` ← "Rate(Tk)"

**Note:** This table stores both product master data AND current inventory balances.

### 4. SPARE_PARTS Table
**Purpose:** Product data and inventory balances for Spare Parts
**Excel Columns Mapped:**
- `sl_no` ← "SL #"
- `product_code` ← "Product Code"
- `items_name` ← "Items Name"
- `unit` ← "Unit"
- `opening_qty` ← "Opening Qty"
- `opening_value` ← "Opening Value(Tk.)"
- `received_qty` ← "Received Qty"
- `received_value` ← "Received Value(Tk.)"
- `issued_qty` ← "Issued Qty"
- `issued_value` ← "Issued Value(Tk.)"
- `closing_qty` ← "Closing Balance Qty"
- `closing_value` ← "Closing Balance Value(Tk.)"
- `rate` ← "Rate(Tk)"

**Note:** This table stores both product master data AND current inventory balances.

### 5. REUSABLE Table
**Purpose:** Product data and inventory balances for Reusable items
**Excel Columns Mapped:**
- `sl_no` ← "SL #"
- `product_code` ← "Product Code"
- `items_name` ← "Items Name"
- `unit` ← "Unit"
- `opening_qty` ← "Opening Qty"
- `opening_value` ← "Opening Value(Tk.)"
- `received_qty` ← "Received Qty"
- `received_value` ← "Received Value(Tk.)"
- `issued_qty` ← "Issued Qty"
- `issued_value` ← "Issued Value(Tk.)"
- `closing_qty` ← "Closing Balance Qty"
- `closing_value` ← "Closing Balance Value(Tk.)"
- `rate` ← "Rate(Tk)"

**Note:** This table stores both product master data AND current inventory balances.

### 6. MONTHLY_CLOSING_REPORTS Table
**Purpose:** Stores all opening/closing balances and transactions from monthly Excel uploads

**Excel Columns Mapped:**
- `report_month` - Month-Year from report (e.g., "Sep-2025")
- `item_type` - Type: 'rm', 'consumable', 'spare_parts', 'reusable'
- `item_code` - Product code from respective table
- `store_id` - Store ID (NULL for total/all stores)
- `opening_qty` ← "Opening Qty"
- `opening_value` ← "Opening Value(Tk.)"
- `received_qty` ← "Received Qty" (aggregated from all Received columns)
- `received_value` ← "Received Value(Tk.)" (aggregated from all Received columns)
- `issued_qty` ← "Issued Qty" (aggregated from all Issued columns)
- `issued_value` ← "Issued Value(Tk.)" (aggregated from all Issued columns)
- `closing_qty` ← "Closing Balance Qty"
- `closing_value` ← "Closing Balance Value(Tk.)"
- `rate` ← "Rate(Tk)"
- `challan_no` - Challan number if applicable
- `indent_no` - Indent number if applicable
- `invoice_no` - Invoice number if applicable (for Reusable items)

## Excel Sheet Structure

### Raw Materials (RM) Sheet:
- Row 4: Header row with "Opening", "Received", "Issued", "Closing Balance"
- Row 5: Column headers: "SL #", "Product Code", "Category", "Items Name", "Unit", then pairs of "Qty" and "Value(Tk.)" for Opening, Received, Issued, Closing Balance

### Consumable Sheet:
- Same structure as RM with Category column

### Spare Parts Sheet:
- Row 4: Header row with "Opening", "Received", "Issued", "Closing Balance"
- Row 5: Column headers: "SL #", "Product Code", "Items Name", "Unit", then pairs of "Qty" and "Value(Tk.)"

### Re-usable Sheet:
- Same structure as Spare Parts
- May include "Invoice no" instead of "Challan no" / "Indent no"

## Important Notes:

1. **Product Tables Store Balances:** The 4 product tables (rm, consumable, spare_parts, reusable) store both master product data AND current inventory balances directly in the same table.

2. **Balance Columns:** Each product table contains:
   - Opening Qty & Value
   - Received Qty & Value  
   - Issued Qty & Value
   - Closing Balance Qty & Value
   - Rate (per unit)

3. **Monthly Upload:** Each month, upload the Excel file and update the product tables with:
   - Product codes and names (if new products, insert new rows)
   - Opening/Closing balances (update existing rows)

4. **Data Structure:** The Excel structure matches exactly:
   - Opening: Qty + Value(Tk.)
   - Received: Qty + Value(Tk.)
   - Issued: Qty + Value(Tk.)
   - Closing Balance: Qty + Value(Tk.)

5. **Monthly Reports Table:** The `monthly_closing_reports` table can be used optionally to maintain historical records if needed.

