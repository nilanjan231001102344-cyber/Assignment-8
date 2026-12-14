function escapeCsvField(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportTransactionsToCsv(transactions, filename = 'expense-tracker-export.csv') {
  const headers = ['ID', 'Date', 'Type', 'Category', 'Title', 'Amount', 'Notes'];
  const rows = transactions.map((tx) =>
    [
      escapeCsvField(tx.id),
      escapeCsvField(tx.date),
      escapeCsvField(tx.type),
      escapeCsvField(tx.category),
      escapeCsvField(tx.title),
      escapeCsvField(Number(tx.amount).toFixed(2)),
      escapeCsvField(tx.notes || ''),
    ].join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
