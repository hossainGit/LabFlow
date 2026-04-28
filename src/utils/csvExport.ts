import { Patient, Bill, Report, ActivityLog, Expense, Test } from '../types';

function escapeCsvCell(cell: any): string {
  if (cell === null || cell === undefined) return '';
  const cellStr = String(cell);
  if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
    return `"${cellStr.replace(/"/g, '""')}"`;
  }
  return cellStr;
}

function downloadCsv(csvString: string, filename: string) {
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportPatients(patients: Patient[]) {
  const headers = ['UHID', 'Name', 'Age', 'Age Unit', 'Gender', 'Phone', 'Email', 'Address'];
  const rows = patients.map(p => [
    p.uhid, p.name, p.age, p.ageUnit, p.gender, p.phone, p.email || '', p.address || ''
  ]);
  
  const csvStr = [headers, ...rows].map(row => row.map(escapeCsvCell).join(',')).join('\n');
  downloadCsv(csvStr, `labflow-patients-${new Date().toISOString().split('T')[0]}.csv`);
}

export function exportBills(bills: Bill[], tests: Test[]) {
  const headers = ['Bill Number', 'Patient ID', 'Total Amount', 'Paid Amount', 'Discount', 'Status', 'Payment Mode', 'Tests', 'Date'];
  const rows = bills.map(b => {
    const testNames = b.visitTests.map(vt => tests.find(t => t.id === vt.testId)?.name || 'Unknown').join('; ');
    return [
      b.billNumber, b.patientId, b.totalAmount, b.paidAmount, b.discountAmount, b.status, b.paymentMode, testNames, b.createdAt
    ];
  });
  
  const csvStr = [headers, ...rows].map(row => row.map(escapeCsvCell).join(',')).join('\n');
  downloadCsv(csvStr, `labflow-bills-${new Date().toISOString().split('T')[0]}.csv`);
}

export function exportReports(reports: Report[]) {
  const headers = ['Report ID', 'Visit Test ID', 'Patient ID', 'Status', 'Approved By', 'Created At'];
  const rows = reports.map(r => [
    r.id, r.visitTestId, r.patientId, r.status, r.approvedBy || '', r.createdAt
  ]);
  
  const csvStr = [headers, ...rows].map(row => row.map(escapeCsvCell).join(',')).join('\n');
  downloadCsv(csvStr, `labflow-reports-${new Date().toISOString().split('T')[0]}.csv`);
}

export function exportActivityLog(logs: ActivityLog[]) {
  const headers = ['Timestamp', 'User', 'Action', 'Entity Type', 'Entity ID', 'Summary'];
  const rows = logs.map(l => [
    l.createdAt, l.userName, l.action, l.entityType, l.entityId, `${l.action} ${l.entityType}`
  ]);
  
  const csvStr = [headers, ...rows].map(row => row.map(escapeCsvCell).join(',')).join('\n');
  downloadCsv(csvStr, `labflow-activity-${new Date().toISOString().split('T')[0]}.csv`);
}

export function exportExpenses(expenses: Expense[]) {
  const headers = ['Date', 'Category', 'Description', 'Amount', 'Created By'];
  const rows = expenses.map(e => [
    e.date, e.category, e.description, e.amount, e.createdBy
  ]);
  
  const csvStr = [headers, ...rows].map(row => row.map(escapeCsvCell).join(',')).join('\n');
  downloadCsv(csvStr, `labflow-expenses-${new Date().toISOString().split('T')[0]}.csv`);
}
