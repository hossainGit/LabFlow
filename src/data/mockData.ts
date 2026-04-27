import {
  Role, Department, AgeUnit, PaymentMode, BillStatus, TestStatus, ReportStatus, Gender,
  Lab, User, Patient, Doctor, Test, Package, Bill, Report, ActivityLog, Expense
} from '../types';

export const mockLabs: Lab[] = [
  { id: 'lab-1', name: 'CarePoint Diagnostics', address: '12 Medical Lane, Dhaka', phone: '+880-1700-000000', logo: null }
];

export const mockUsers: User[] = [
  { id: 'u1', labId: 'lab-1', name: 'Admin User', email: 'admin@lab.com', role: Role.ADMIN, isActive: true },
  { id: 'u2', labId: 'lab-1', name: 'Dr. Pathologist', email: 'pathologist@lab.com', role: Role.PATHOLOGIST, isActive: true, signature: 'Dr. P' },
  { id: 'u3', labId: 'lab-1', name: 'Tech Master', email: 'tech@lab.com', role: Role.TECHNICIAN, isActive: true },
  { id: 'u4', labId: 'lab-1', name: 'Front Desk', email: 'reception@lab.com', role: Role.RECEPTIONIST, isActive: true },
  { id: 'u5', labId: 'lab-1', name: 'Blood Collector', email: 'phlebo@lab.com', role: Role.PHLEBOTOMIST, isActive: true },
  { id: 'u6', labId: 'lab-1', name: 'Dr. Ref', email: 'doctor@lab.com', role: Role.DOCTOR, isActive: true }
];

export const mockTests: Test[] = [
  {
    id: 't1', labId: 'lab-1', name: 'Complete Blood Count', shortName: 'CBC', department: Department.HAEMATOLOGY, price: 400, tatHours: 4, isPanel: true,
    parameters: [
      { id: 'p1', name: 'Hemoglobin', unit: 'g/dL', normalRangeMin: 13.0, normalRangeMax: 17.0 },
      { id: 'p2', name: 'Total WBC', unit: 'cells/cumm', normalRangeMin: 4000, normalRangeMax: 11000 },
      { id: 'p3', name: 'RBC', unit: 'millions/cumm', normalRangeMin: 4.5, normalRangeMax: 5.5 },
      { id: 'p4', name: 'Platelets', unit: 'lakhs/cumm', normalRangeMin: 1.5, normalRangeMax: 4.0 },
      { id: 'p5', name: 'Neutrophils', unit: '%', normalRangeMin: 40, normalRangeMax: 70 },
      { id: 'p6', name: 'Lymphocytes', unit: '%', normalRangeMin: 20, normalRangeMax: 40 },
      { id: 'p7', name: 'Monocytes', unit: '%', normalRangeMin: 2, normalRangeMax: 10 },
      { id: 'p8', name: 'Eosinophils', unit: '%', normalRangeMin: 1, normalRangeMax: 6 },
      { id: 'p9', name: 'Basophils', unit: '%', normalRangeMin: 0, normalRangeMax: 1 },
      { id: 'p10', name: 'PCV', unit: '%', normalRangeMin: 40, normalRangeMax: 50 },
    ]
  },
  {
    id: 't2', labId: 'lab-1', name: 'Liver Function Test', shortName: 'LFT', department: Department.BIOCHEMISTRY, price: 800, tatHours: 6, isPanel: true,
    parameters: [
      { id: 'p11', name: 'Total Bilirubin', unit: 'mg/dL', normalRangeMin: 0.1, normalRangeMax: 1.2 },
      { id: 'p12', name: 'Direct Bilirubin', unit: 'mg/dL', normalRangeMin: 0.0, normalRangeMax: 0.3 },
      { id: 'p13', name: 'SGPT (ALT)', unit: 'U/L', normalRangeMin: 7, normalRangeMax: 56 },
      { id: 'p14', name: 'SGOT (AST)', unit: 'U/L', normalRangeMin: 8, normalRangeMax: 40 },
      { id: 'p15', name: 'Alkaline Phosphatase', unit: 'U/L', normalRangeMin: 44, normalRangeMax: 147 },
    ]
  },
  {
    id: 't3', labId: 'lab-1', name: 'HBsAg (Hepatitis B)', shortName: 'HBsAg', department: Department.SEROLOGY, price: 300, tatHours: 4, isPanel: false,
    parameters: [
      { id: 'p16', name: 'HBsAg', unit: 'Index', normalRangeText: 'Non-Reactive (<1.0)' }
    ]
  },
  {
    id: 't4', labId: 'lab-1', name: 'Thyroid Stimulating Hormone', shortName: 'TSH', department: Department.ENDOCRINOLOGY, price: 500, tatHours: 4, isPanel: false,
    parameters: [
      { id: 'p17', name: 'TSH', unit: 'uIU/mL', normalRangeMin: 0.4, normalRangeMax: 4.0 }
    ]
  },
  {
    id: 't5', labId: 'lab-1', name: 'Urine Routine Examination', shortName: 'Urine RE', department: Department.CLINICAL_PATHOLOGY, price: 150, tatHours: 2, isPanel: true,
    parameters: [
      { id: 'p18', name: 'Color', unit: '', normalRangeText: 'Pale Yellow' },
      { id: 'p19', name: 'Appearance', unit: '', normalRangeText: 'Clear' },
      { id: 'p20', name: 'Specific Gravity', unit: '', normalRangeMin: 1.005, normalRangeMax: 1.030 },
      { id: 'p21', name: 'pH', unit: '', normalRangeMin: 4.5, normalRangeMax: 8.0 },
      { id: 'p22', name: 'Protein', unit: '', normalRangeText: 'Absent' },
    ]
  },
  { id: 't6', labId: 'lab-1', name: 'Blood Glucose Fasting', shortName: 'FBS', department: Department.BIOCHEMISTRY, price: 100, tatHours: 2, isPanel: false, parameters: [{ id: 'p23', name: 'Glucose Fasting', unit: 'mg/dL', normalRangeMin: 70, normalRangeMax: 100 }] },
  { id: 't7', labId: 'lab-1', name: 'HbA1c', shortName: 'HbA1c', department: Department.BIOCHEMISTRY, price: 500, tatHours: 4, isPanel: false, parameters: [{ id: 'p24', name: 'HbA1c', unit: '%', normalRangeMin: 4.0, normalRangeMax: 5.6 }] },
  { id: 't8', labId: 'lab-1', name: 'Lipid Profile', shortName: 'Lipid', department: Department.BIOCHEMISTRY, price: 700, tatHours: 4, isPanel: true, parameters: [{ id: 'p25', name: 'Total Cholesterol', unit: 'mg/dL', normalRangeMin: 0, normalRangeMax: 200 }, { id: 'p26', name: 'Triglycerides', unit: 'mg/dL', normalRangeMin: 0, normalRangeMax: 150 }, { id: 'p27', name: 'HDL', unit: 'mg/dL', normalRangeMin: 40, normalRangeMax: 60 }] },
  { id: 't9', labId: 'lab-1', name: 'Dengue NS1 Antigen', shortName: 'Dengue NS1', department: Department.SEROLOGY, price: 600, tatHours: 4, isPanel: false, parameters: [{ id: 'p28', name: 'Dengue NS1 Ag', unit: 'Index', normalRangeText: 'Negative' }] },
  { id: 't10', labId: 'lab-1', name: 'Widal Test', shortName: 'Widal', department: Department.SEROLOGY, price: 250, tatHours: 4, isPanel: true, parameters: [{ id: 'p29', name: 'Salmonella Typhi O', unit: 'Titer', normalRangeText: '< 1:80' }, { id: 'p30', name: 'Salmonella Typhi H', unit: 'Titer', normalRangeText: '< 1:80' }] },
  { id: 't11', labId: 'lab-1', name: 'Blood Urea', shortName: 'Urea', department: Department.BIOCHEMISTRY, price: 150, tatHours: 2, isPanel: false, parameters: [{ id: 'p31', name: 'Blood Urea', unit: 'mg/dL', normalRangeMin: 15, normalRangeMax: 40 }] },
  { id: 't12', labId: 'lab-1', name: 'Serum Creatinine', shortName: 'Creatinine', department: Department.BIOCHEMISTRY, price: 200, tatHours: 2, isPanel: false, parameters: [{ id: 'p32', name: 'Serum Creatinine', unit: 'mg/dL', normalRangeMin: 0.6, normalRangeMax: 1.2 }] },
  { id: 't13', labId: 'lab-1', name: 'Serum Electrolytes', shortName: 'Na/K/Cl', department: Department.BIOCHEMISTRY, price: 450, tatHours: 2, isPanel: true, parameters: [{ id: 'p33', name: 'Sodium', unit: 'mEq/L', normalRangeMin: 135, normalRangeMax: 145 }, { id: 'p34', name: 'Potassium', unit: 'mEq/L', normalRangeMin: 3.5, normalRangeMax: 5.0 }] },
  { id: 't14', labId: 'lab-1', name: 'Prothrombin Time', shortName: 'PT/INR', department: Department.HAEMATOLOGY, price: 350, tatHours: 4, isPanel: true, parameters: [{ id: 'p35', name: 'PT', unit: 'sec', normalRangeMin: 11, normalRangeMax: 13.5 }, { id: 'p36', name: 'INR', unit: '', normalRangeMin: 0.8, normalRangeMax: 1.1 }] },
  { id: 't15', labId: 'lab-1', name: 'Vitamin D', shortName: 'Vit D', department: Department.ENDOCRINOLOGY, price: 1200, tatHours: 8, isPanel: false, parameters: [{ id: 'p37', name: 'Vitamin D (25 OH)', unit: 'ng/mL', normalRangeMin: 30, normalRangeMax: 100 }] },
  { id: 't16', labId: 'lab-1', name: 'Vitamin B12', shortName: 'Vit B12', department: Department.ENDOCRINOLOGY, price: 1000, tatHours: 8, isPanel: false, parameters: [{ id: 'p38', name: 'Vitamin B12', unit: 'pg/mL', normalRangeMin: 200, normalRangeMax: 900 }] },
  { id: 't17', labId: 'lab-1', name: 'Semen Analysis', shortName: 'SA', department: Department.CLINICAL_PATHOLOGY, price: 600, tatHours: 4, isPanel: true, parameters: [{ id: 'p39', name: 'Volume', unit: 'mL', normalRangeMin: 1.5, normalRangeMax: 5.0 }, { id: 'p40', name: 'Sperm Count', unit: 'millions/mL', normalRangeMin: 15, normalRangeMax: 200 }] },
  { id: 't18', labId: 'lab-1', name: 'CRP', shortName: 'CRP', department: Department.SEROLOGY, price: 350, tatHours: 4, isPanel: false, parameters: [{ id: 'p41', name: 'C-Reactive Protein', unit: 'mg/L', normalRangeMin: 0, normalRangeMax: 5 }] },
  { id: 't19', labId: 'lab-1', name: 'Uric Acid', shortName: 'Uric Acid', department: Department.BIOCHEMISTRY, price: 200, tatHours: 2, isPanel: false, parameters: [{ id: 'p42', name: 'Uric Acid', unit: 'mg/dL', normalRangeMin: 3.5, normalRangeMax: 7.2 }] },
  { id: 't20', labId: 'lab-1', name: 'Histopathology Biopsy', shortName: 'Biopsy', department: Department.HISTOPATHOLOGY, price: 2500, tatHours: 72, isPanel: false, parameters: [{ id: 'p43', name: 'Gross & Microscopic Examination', unit: '', normalRangeText: 'Refer to Report' }] },
];

export const mockPackages: Package[] = [
  { id: 'pkg-1', labId: 'lab-1', name: 'Full Body Checkup', testIds: ['t1', 't2', 't6', 't8', 't11', 't12', 't13'], price: 2500 },
  { id: 'pkg-2', labId: 'lab-1', name: 'Liver Panel', testIds: ['t2', 't3', 't14'], price: 1200 },
  { id: 'pkg-3', labId: 'lab-1', name: 'Thyroid Panel', testIds: ['t4'], price: 500 }
];

export const mockPatients: Patient[] = [
  { id: 'pat-1', labId: 'lab-1', uhid: 'UHID-001', name: 'John Doe', age: 35, ageUnit: AgeUnit.YEARS, gender: Gender.MALE, phone: '01711111111' },
  { id: 'pat-2', labId: 'lab-1', uhid: 'UHID-002', name: 'Jane Smith', age: 28, ageUnit: AgeUnit.YEARS, gender: Gender.FEMALE, phone: '01722222222' },
  { id: 'pat-3', labId: 'lab-1', uhid: 'UHID-003', name: 'Ahmed Ali', age: 45, ageUnit: AgeUnit.YEARS, gender: Gender.MALE, phone: '01733333333' },
  { id: 'pat-4', labId: 'lab-1', uhid: 'UHID-004', name: 'Sara Rahman', age: 12, ageUnit: AgeUnit.YEARS, gender: Gender.FEMALE, phone: '01744444444' },
  { id: 'pat-5', labId: 'lab-1', uhid: 'UHID-005', name: 'Kamal Hossain', age: 60, ageUnit: AgeUnit.YEARS, gender: Gender.MALE, phone: '01755555555' },
  { id: 'pat-6', labId: 'lab-1', uhid: 'UHID-006', name: 'Baby of Sara', age: 2, ageUnit: AgeUnit.MONTHS, gender: Gender.MALE, phone: '01744444444' },
  { id: 'pat-7', labId: 'lab-1', uhid: 'UHID-007', name: 'Rahim Uddin', age: 50, ageUnit: AgeUnit.YEARS, gender: Gender.MALE, phone: '01766666666' },
  { id: 'pat-8', labId: 'lab-1', uhid: 'UHID-008', name: 'Ayesha Begum', age: 70, ageUnit: AgeUnit.YEARS, gender: Gender.FEMALE, phone: '01777777777' },
  { id: 'pat-9', labId: 'lab-1', uhid: 'UHID-009', name: 'Rafiqul Islam', age: 40, ageUnit: AgeUnit.YEARS, gender: Gender.MALE, phone: '01788888888' },
  { id: 'pat-10', labId: 'lab-1', uhid: 'UHID-010', name: 'Nasrin Sultana', age: 30, ageUnit: AgeUnit.YEARS, gender: Gender.FEMALE, phone: '01799999999' },
];

export const mockDoctors: Doctor[] = [
  { id: 'doc-1', labId: 'lab-1', name: 'Dr. Shah Alam', phone: '01811111111', commission: 20 },
  { id: 'doc-2', labId: 'lab-1', name: 'Dr. Rina Pervin', phone: '01822222222', commission: 15 },
  { id: 'doc-3', labId: 'lab-1', name: 'Dr. Hasan Mahmud', phone: '01833333333', commission: 25 },
  { id: 'doc-4', labId: 'lab-1', name: 'Dr. Anisur Rahman', phone: '01844444444', commission: 10 },
  { id: 'doc-5', labId: 'lab-1', name: 'Dr. Farhana Islam', phone: '01855555555', commission: 20 },
];

export const mockBills: Bill[] = [
  {
    id: 'b1', labId: 'lab-1', billNumber: 'BILL-001', patientId: 'pat-1', totalAmount: 400, paidAmount: 400, discountAmount: 0, paymentMode: PaymentMode.CASH, status: BillStatus.PAID, billQrToken: 'qr-b1', createdAt: '2026-04-27T10:00:00Z', createdBy: 'u4',
    visitTests: [ { id: 'vt1', visitId: 'b1', testId: 't1', price: 400, status: TestStatus.APPROVED } ]
  },
  {
    id: 'b2', labId: 'lab-1', billNumber: 'BILL-002', patientId: 'pat-2', totalAmount: 800, paidAmount: 400, discountAmount: 0, paymentMode: PaymentMode.CASH, status: BillStatus.PARTIAL, billQrToken: 'qr-b2', createdAt: '2026-04-27T10:30:00Z', createdBy: 'u4',
    visitTests: [ { id: 'vt2', visitId: 'b2', testId: 't2', price: 800, status: TestStatus.UNDER_REVIEW } ]
  },
  {
    id: 'b3', labId: 'lab-1', billNumber: 'BILL-003', patientId: 'pat-3', totalAmount: 2500, paidAmount: 2500, discountAmount: 0, paymentMode: PaymentMode.CARD, status: BillStatus.PAID, billQrToken: 'qr-b3', createdAt: '2026-04-27T11:00:00Z', createdBy: 'u4',
    visitTests: [ 
      { id: 'vt3', visitId: 'b3', testId: 't1', price: 400, status: TestStatus.IN_PROGRESS },
      { id: 'vt4', visitId: 'b3', testId: 't2', price: 800, status: TestStatus.SAMPLE_COLLECTED }
    ]
  },
  {
    id: 'b4', labId: 'lab-1', billNumber: 'BILL-004', patientId: 'pat-4', totalAmount: 500, paidAmount: 0, discountAmount: 0, paymentMode: PaymentMode.CASH, status: BillStatus.PENDING, billQrToken: 'qr-b4', createdAt: '2026-04-27T11:30:00Z', createdBy: 'u4',
    visitTests: [ { id: 'vt5', visitId: 'b4', testId: 't4', price: 500, status: TestStatus.PENDING } ]
  },
  {
    id: 'b5', labId: 'lab-1', billNumber: 'BILL-005', patientId: 'pat-5', totalAmount: 150, paidAmount: 150, discountAmount: 0, paymentMode: PaymentMode.CASH, status: BillStatus.PAID, billQrToken: 'qr-b5', createdAt: '2026-04-27T12:00:00Z', createdBy: 'u4',
    visitTests: [ { id: 'vt6', visitId: 'b5', testId: 't5', price: 150, status: TestStatus.DELIVERED } ]
  },
];

export const mockReports: Report[] = [
  { id: 'r1', labId: 'lab-1', visitTestId: 'vt1', patientId: 'pat-1', results: { 'p1': 14.5, 'p2': 8500, 'p3': 5.0, 'p4': 2.5, 'p5': 60, 'p6': 30, 'p7': 5, 'p8': 4, 'p9': 1, 'p10': 45 }, status: ReportStatus.APPROVED, approvedBy: 'u2', approvedAt: '2026-04-27T11:00:00Z', reportQrToken: 'qr-r1', createdAt: '2026-04-27T10:30:00Z', updatedAt: '2026-04-27T11:00:00Z' },
  { id: 'r2', labId: 'lab-1', visitTestId: 'vt2', patientId: 'pat-2', results: { 'p11': 0.8, 'p12': 0.2, 'p13': 30, 'p14': 25, 'p15': 100 }, status: ReportStatus.UNDER_REVIEW, reportQrToken: 'qr-r2', createdAt: '2026-04-27T11:30:00Z', updatedAt: '2026-04-27T11:30:00Z' },
  { id: 'r3', labId: 'lab-1', visitTestId: 'vt6', patientId: 'pat-5', results: { 'p18': 'Pale Yellow', 'p19': 'Clear', 'p20': 1.015, 'p21': 6.0, 'p22': 'Absent' }, status: ReportStatus.DELIVERED, approvedBy: 'u2', approvedAt: '2026-04-27T13:00:00Z', reportQrToken: 'qr-r3', createdAt: '2026-04-27T12:30:00Z', updatedAt: '2026-04-27T13:30:00Z' }
];

export const mockActivityLogs: ActivityLog[] = [
  { id: 'al1', labId: 'lab-1', userId: 'u4', userName: 'Front Desk', action: 'Created Bill', entityType: 'Bill', entityId: 'b1', createdAt: '2026-04-27T10:00:00Z' },
  { id: 'al2', labId: 'lab-1', userId: 'u5', userName: 'Blood Collector', action: 'Collected Sample', entityType: 'VisitTest', entityId: 'vt1', createdAt: '2026-04-27T10:15:00Z' },
  { id: 'al3', labId: 'lab-1', userId: 'u3', userName: 'Tech Master', action: 'Entered Results', entityType: 'Report', entityId: 'r1', createdAt: '2026-04-27T10:30:00Z' },
  { id: 'al4', labId: 'lab-1', userId: 'u2', userName: 'Dr. Pathologist', action: 'Approved Report', entityType: 'Report', entityId: 'r1', createdAt: '2026-04-27T11:00:00Z' }
];

export const mockExpenses: Expense[] = [
  { id: 'e1', labId: 'lab-1', category: 'Reagents', description: 'Glucose Kit', amount: 5000, date: '2026-04-26', createdBy: 'u1' },
  { id: 'e2', labId: 'lab-1', category: 'Utilities', description: 'Electricity Bill', amount: 3000, date: '2026-04-25', createdBy: 'u1' }
];
