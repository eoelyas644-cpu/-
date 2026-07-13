export interface Student {
  id: string;
  nationalId: string;
  name: string;
  code: string;
  school: string;
  governorate: string; // المحافظة
  educationalLevel: 'primary' | 'preparatory' | 'secondary'; // ابتدائي - إعدادي - ثانوي
  grade: string; // الصف الدراسي (مثلا: الصف السادس الابتدائي)
}

export interface SubjectResult {
  name: string;
  maxMark: number;
  minMark: number;
  score: number;
  status: 'excellent' | 'very_good' | 'good' | 'pass' | 'fail';
}

export interface ExamResult {
  studentName: string;
  seatNumber: string;
  nationalId: string;
  schoolName: string;
  levelName: string;
  academicYear: string;
  subjects: SubjectResult[];
  totalScore: number;
  maxTotal: number;
  percentage: number;
  status: 'passed' | 'has_re_exam' | 'failed';
  rankSchool?: number;
  rankGovernorate?: number;
}

export interface ExpenseInvoice {
  invoiceId: string;
  studentId: string;
  studentName: string;
  studentCode: string;
  nationalId: string;
  schoolName: string;
  gradeName: string;
  year: string;
  items: {
    description: string;
    amount: number;
  }[];
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  paymentStatus: 'paid' | 'unpaid' | 'partial';
  paymentDate?: string;
  transactionId?: string;
  paymentMethod?: string;
}

export interface KGRegistrationForm {
  childName: string;
  childNationalId: string;
  birthDate: string;
  gender: 'male' | 'female';
  governorate: string;
  address: string;
  parentName: string;
  parentNationalId: string;
  parentPhone: string;
  parentEmail: string;
  schoolPreferences: string[];
}

export interface SchoolTransferForm {
  studentName: string;
  studentNationalId: string;
  currentLevel: string;
  currentSchool: string;
  currentGovernorate: string;
  targetSchool: string;
  targetGovernorate: string;
  reason: string;
}

export interface ComplaintForm {
  id: string;
  name: string;
  nationalId: string;
  phone: string;
  type: 'financial' | 'educational' | 'technical' | 'other';
  subject: string;
  details: string;
  status: 'pending' | 'in_progress' | 'resolved';
  createdAt: string;
}
