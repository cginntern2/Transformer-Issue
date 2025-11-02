import openpyxl
import sys

try:
    wb = openpyxl.load_workbook('Month closing report Sep-25.xlsx')
    print('All sheets:', wb.sheetnames)
    print('=' * 50)
    
    for sheet_name in wb.sheetnames:
        sheet = wb[sheet_name]
        print(f'\n=== Sheet: {sheet_name} ===')
        if sheet.max_row > 0:
            headers = [cell.value for cell in sheet[1]]
            print(f'Total columns: {len(headers)}')
            for i, header in enumerate(headers, 1):
                print(f'{i}. {header}')
            print(f'\nSample data (first 3 rows after header):')
            for row_idx, row in enumerate(sheet.iter_rows(min_row=2, max_row=4, values_only=True), 2):
                print(f'Row {row_idx}: {row[:5]}...')
        print('-' * 50)
except Exception as e:
    print(f'Error: {e}')
    import traceback
    traceback.print_exc()

