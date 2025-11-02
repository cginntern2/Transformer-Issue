import openpyxl

wb = openpyxl.load_workbook('Month closing report Sep-25.xlsx')

# Focus on the 4 main sheets: Raw materials, Consumable, Asset (Reusable), Spare parts
target_sheets = ['Raw materials', 'Consumable', 'Asset']

for sheet_name in target_sheets:
    if sheet_name in wb.sheetnames:
        sheet = wb[sheet_name]
        print(f'\n{"="*80}')
        print(f'SHEET: {sheet_name}')
        print(f'{"="*80}')
        
        # Find the header row (look for "Materials description" or similar)
        header_row = None
        for row_idx in range(1, min(20, sheet.max_row + 1)):
            row_values = [cell.value for cell in sheet[row_idx]]
            if any(val and ('description' in str(val).lower() or 'name' in str(val).lower() or 'code' in str(val).lower()) for val in row_values):
                header_row = row_idx
                break
        
        if header_row:
            # Print header row and next few rows
            print(f'\nHeader row: {header_row}')
            headers = [str(cell.value) if cell.value else '' for cell in sheet[header_row]]
            non_empty_headers = [(i, h) for i, h in enumerate(headers, 1) if h and h.strip() and h.lower() not in ['none', '']]
            print(f'\nColumn Headers (first 30 non-empty):')
            for idx, header in non_empty_headers[:30]:
                print(f'{idx}. {header}')
            
            # Print sample data rows
            print(f'\nSample data rows (rows {header_row+1} to {header_row+4}):')
            for row_idx in range(header_row + 1, min(header_row + 5, sheet.max_row + 1)):
                row_data = []
                for col_idx in range(1, min(21, len(headers) + 1)):
                    cell = sheet.cell(row_idx, col_idx)
                    val = cell.value
                    if val:
                        row_data.append(str(val)[:30])
                    else:
                        row_data.append('')
                print(f'Row {row_idx}: {" | ".join(row_data[:5])}...')
        else:
            print(f'Could not find clear header row')
        print()

