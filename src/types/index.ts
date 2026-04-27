export enum Role {
  ADMIN = 'ADMIN',
  PATHOLOGIST = 'PATHOLOGIST',
  TECHNICIAN = 'TECHNICIAN',
  RECEPTIONIST = 'RECEPTIONIST',
  PHLEBOTOMIST = 'PHLEBOTOMIST',
  DOCTOR = 'DOCTOR',
}

export enum Department {
  HAEMATOLOGY = 'HAEMATOLOGY',
  BIOCHEMISTRY = 'BIOCHEMISTRY',
  SEROLOGY = 'SEROLOGY',
  MICROBIOLOGY = 'MICROBIOLOGY',
  ENDOCRINOLOGY = 'ENDOCRINOLOGY',
  CLINICAL_PATHOLOGY = 'CLINICAL_PATHOLOGY',
  HISTOPATHOLOGY = 'HISTOPATHOLOGY',
  RADIOLOGY = 'RADIOLOGY',
}

export enum AgeUnit {
  YEARS = 'YEARS',
  MONTHS = 'MONTHS',
  DAYS = 'DAYS',
}

export enum PaymentMode {
  CASH = 'CASH',
  CARD = 'CARD',
  UPI = 'UPI',
  TPA = 'TPA',
  CREDIT = 'CREDIT',
}

export enum BillStatus {
  PENDING = 'PENDING',
  PARTIAL = 'PARTIAL',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED',
}

export enum TestStatus {
  PENDING = 'PENDING',
  SAMPLE_COLLECTED = 'SAMPLE_COLLECTED',
  IN_PROGRESS = 'IN_PROGRESS',
  DRAFT = 'DRAFT',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  DELIVERED = 'DELIVERED',
  OUTSOURCED = 'OUTSOURCED',
}

export enum ReportStatus {
  DRAFT = 'DRAFT',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  DELIVERED = 'DELIVERED',
}

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

export interface Lab {
  id: string;
  name: string;
  address: string;
  phone: string;
  logo?: string | null;
}

export interface User {
  id: string;
  labId: string;
  name: string;
  email: string;
  role: Role;
  signature?: string;
  isActive: boolean;
}

export interface Patient {
  id: string;
  labId: string;
  uhid: string;
  name: string;
  age: number;
  ageUnit: AgeUnit;
  gender: Gender;
  phone: string;
  email?: string;
  address?: string;
  referringDoctorId?: string;
}

export interface Doctor {
  id: string;
  labId: string;
  name: string;
  phone: string;
  email?: string;
  commission?: number;
}

export interface TestParameter {
  id: string;
  name: string;
  unit: string;
  normalRangeMin?: number;
  normalRangeMax?: number;
  normalRangeText?: string;
  calculatedFrom?: string;
}

export interface Test {
  id: string;
  labId: string;
  name: string;
  shortName: string;
  department: Department;
  price: number;
  tatHours: number;
  parameters: TestParameter[];
  genderRestriction?: Gender;
  ageMin?: number;
  ageMax?: number;
  isPanel: boolean;
  panelTestIds?: string[];
}

export interface Package {
  id: string;
  labId: string;
  name: string;
  testIds: string[];
  price: number;
}

export interface VisitTest {
  id: string;
  visitId: string;
  testId: string;
  price: number;
  status: TestStatus;
  outsourceLabName?: string;
}

export interface Bill {
  id: string;
  labId: string;
  billNumber: string;
  patientId: string;
  visitTests: VisitTest[];
  totalAmount: number;
  paidAmount: number;
  discountAmount: number;
  paymentMode: PaymentMode;
  status: BillStatus;
  billQrToken: string;
  referringDoctorId?: string;
  sampleCollectedAt?: string;
  createdAt: string;
  createdBy: string;
}

export interface Report {
  id: string;
  labId: string;
  visitTestId: string;
  patientId: string;
  results: Record<string, string | number>;
  interpretation?: string;
  status: ReportStatus;
  approvedBy?: string;
  approvedAt?: string;
  pdfUrl?: string;
  reportQrToken: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  labId: string;
  userId: string;
  userName: string;
  action: string;
  entityType: string;
  entityId: string;
  beforeState?: string;
  afterState?: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  labId: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  createdBy: string;
}
