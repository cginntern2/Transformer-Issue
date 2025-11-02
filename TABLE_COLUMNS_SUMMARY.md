# Database Table Column Structure Summary

## All 4 Product Tables Have the Same Column Structure

All tables (RM, Consumable, Spare Parts, Reusable) use these column names matching the Excel format:

### Column Names (Matching Excel Headers):

1. **SL #** → `sl_no` (INT)
2. **Product Code** → `product_code` (VARCHAR(100))
3. **Category** → `category` (VARCHAR(100)) - *Only for RM and Consumable*
4. **Items Name** → `items_name` (VARCHAR(255))
5. **Unit** → `unit` (VARCHAR(50))
6. **Opening Qty** → `opening_qty` (DECIMAL(15,3))
7. **Opening Value(Tk.)** → `opening_value` (DECIMAL(15,2))
8. **Received Qty** → `received_qty` (DECIMAL(15,3))
9. **Received Value(Tk.)** → `received_value` (DECIMAL(15,2))
10. **Issued Qty** → `issued_qty` (DECIMAL(15,3))
11. **Issued Value(Tk.)** → `issued_value` (DECIMAL(15,2))
12. **Closing Qty** → `closing_qty` (DECIMAL(15,3))
13. **Closing Value(Tk.)** → `closing_value` (DECIMAL(15,2))
14. **Rate(Tk)** → `rate` (DECIMAL(15,2))

### Table-Specific Differences:

- **RM (Raw Materials)**: Has `category` column
- **Consumable**: Has `category` column  
- **Spare Parts**: NO `category` column
- **Reusable**: NO `category` column

### All Tables Include (Standard Fields):

- `id` - Primary key (auto-increment)
- `is_active` - Boolean flag
- `created_at` - Timestamp
- `updated_at` - Timestamp

## Excel Column Mapping:

When uploading Excel files, map columns as follows:

| Excel Column | Database Column | Type |
|-------------|----------------|------|
| SL # | sl_no | INT |
| Product Code | product_code | VARCHAR |
| Category | category | VARCHAR (RM/Consumable only) |
| Items Name | items_name | VARCHAR |
| Unit | unit | VARCHAR |
| Opening Qty | opening_qty | DECIMAL |
| Opening Value(Tk.) | opening_value | DECIMAL |
| Received Qty | received_qty | DECIMAL |
| Received Value(Tk.) | received_value | DECIMAL |
| Issued Qty | issued_qty | DECIMAL |
| Issued Value(Tk.) | issued_value | DECIMAL |
| Closing Qty | closing_qty | DECIMAL |
| Closing Value(Tk.) | closing_value | DECIMAL |
| Rate(Tk) | rate | DECIMAL |

## Database Schema Files:

- `database.sql` - Complete schema with all 4 tables
- `alter_tables_add_balances.sql` - Use if tables already exist without balance columns

