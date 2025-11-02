import openpyxl

wb = openpyxl.load_workbook('Month closing report Sep-25.xlsx')

# Look for sheets that might contain the 4 categories
target_keywords = ['raw', 'consumable', 'asset', 'spare', 'reusable', 'reuse']

for sheet_name in wb.sheetnames:
    if any(keyword in sheet_name.lower() for keyword in target_keywords):
        sheet = wb[sheet_name]
        print(f'\n{"="*80}')
        print(f'SHEET: {sheet_name}')
        print(f'{"="*80}')
        
        # Look for opening and closing balance
        for row_idx in range(1, min(10, sheet.max_row + 1)):
            row_values = [str(cell.value) if cell.value else '' for cell in sheet[row_idx]]
            row_str = ' '.join(row_values[:30]).lower()
            if 'opening' in row_str or 'closing' in row_str or 'balance' in row_str:
                print(f'\nRow {row_idx}:')
                headers = [(i+1, str(cell.value)) for i, cell in enumerate(sheet[row_idx]) if cell.value]
                for idx, header in headers[:40]:
                    print(f'{idx}. {header}')
                
                # Check next row too
                if row_idx + 1 <= sheet.max_row:
                    next_row = [str(cell.value) if cell.value else '' for cell in sheet[row_idx + 1]]
                    print(f'\nRow {row_idx + 1}:')
                    next_headers = [(i+1, str(cell.value)) for i, cell in enumerate(sheet[row_idx + 1]) if cell.value]
                    for idx, header in next_headers[:40]:
                        print(f'{idx}. {header}')
                break

