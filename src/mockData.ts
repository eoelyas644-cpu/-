import { Student, ExamResult, ExpenseInvoice } from './types';

export const GOVERNORATES = [
  'القاهرة', 'الجيزة', 'الإسكندرية', 'الدقهلية', 'البحر الأحمر', 
  'البحيرة', 'الفيوم', 'الغربية', 'المنوفية', 'المنيا', 
  'القليوبية', 'الوادي الجديد', 'السويس', 'اسوان', 'اسيوط', 
  'بني سويف', 'بورسعيد', 'دمياط', 'الشرقية', 'جنوب سيناء', 
  'كفر الشيخ', 'مطروح', 'الأقصر', 'قنا', 'شمال سيناء', 'سوهاج', 'الإسماعيلية'
];

export const MOCK_STUDENTS: Student[] = [
  {
    id: 'st-01',
    nationalId: '31205120101234',
    name: 'أحمد محمد عبد الرحمن الشافعي',
    code: '10928374',
    school: 'مدرسة الأورمان الثانوية بنين',
    governorate: 'الجيزة',
    educationalLevel: 'secondary',
    grade: 'الصف الثالث الثانوي (علمي علوم)'
  },
  {
    id: 'st-02',
    nationalId: '31508240205678',
    name: 'سارة طارق أحمد حسن',
    code: '15482930',
    school: 'مدرسة القناة الإعدادية بنات',
    governorate: 'القاهرة',
    educationalLevel: 'preparatory',
    grade: 'الصف الثالث الإعدادي'
  },
  {
    id: 'st-03',
    nationalId: '31710110309876',
    name: 'يوسف مصطفى كمال الدين',
    code: '23984715',
    school: 'مدرسة السلام الابتدائية المشتركة',
    governorate: 'الإسكندرية',
    educationalLevel: 'primary',
    grade: 'الصف السادس الابتدائي'
  }
];

export const MOCK_RESULTS: Record<string, ExamResult> = {
  // Keyed by student code or nationalId
  '10928374': {
    studentName: 'أحمد محمد عبد الرحمن الشافعي',
    seatNumber: '543210',
    nationalId: '31205120101234',
    schoolName: 'مدرسة الأورمان الثانوية بنين',
    levelName: 'شهادة الثانوية العامة - شعبة علمي علوم',
    academicYear: '2025 / 2026',
    subjects: [
      { name: 'اللغة العربية', maxMark: 80, minMark: 40, score: 76, status: 'excellent' },
      { name: 'اللغة الأجنبية الأولى (الإنجليزية)', maxMark: 50, minMark: 25, score: 47, status: 'excellent' },
      { name: 'اللغة الأجنبية الثانية (الفرنسية)', maxMark: 40, minMark: 20, score: 38, status: 'excellent' },
      { name: 'الكيمياء', maxMark: 60, minMark: 30, score: 55, status: 'very_good' },
      { name: 'الفيزياء', maxMark: 60, minMark: 30, score: 52, status: 'very_good' },
      { name: 'الأحياء', maxMark: 60, minMark: 30, score: 58, status: 'excellent' },
      { name: 'الجيولوجيا والعلوم البيئية', maxMark: 60, minMark: 30, score: 57, status: 'excellent' },
    ],
    totalScore: 383,
    maxTotal: 410,
    percentage: 93.41,
    status: 'passed',
    rankSchool: 3,
    rankGovernorate: 45
  },
  '15482930': {
    studentName: 'سارة طارق أحمد حسن',
    seatNumber: '284712',
    nationalId: '31508240205678',
    schoolName: 'مدرسة القناة الإعدادية بنات',
    levelName: 'شهادة إتمام الدراسة بمرحلة التعليم الأساسي (الشهادة الإعدادية)',
    academicYear: '2025 / 2026',
    subjects: [
      { name: 'اللغة العربية', maxMark: 40, minMark: 20, score: 38, status: 'excellent' },
      { name: 'اللغة الإنجليزية', maxMark: 30, minMark: 15, score: 29, status: 'excellent' },
      { name: 'الدراسات الاجتماعية', maxMark: 20, minMark: 10, score: 19, status: 'excellent' },
      { name: 'الرياضيات', maxMark: 30, minMark: 15, score: 27, status: 'very_good' },
      { name: 'العلوم', maxMark: 20, minMark: 10, score: 18.5, status: 'excellent' },
    ],
    totalScore: 131.5,
    maxTotal: 140,
    percentage: 93.93,
    status: 'passed',
    rankSchool: 5,
    rankGovernorate: 120
  },
  '23984715': {
    studentName: 'يوسف مصطفى كمال الدين',
    seatNumber: '89104',
    nationalId: '31710110309876',
    schoolName: 'مدرسة السلام الابتدائية المشتركة',
    levelName: 'الصف السادس الابتدائي',
    academicYear: '2025 / 2026',
    subjects: [
      { name: 'اللغة العربية', maxMark: 100, minMark: 50, score: 85, status: 'very_good' },
      { name: 'اللغة الإنجليزية', maxMark: 100, minMark: 50, score: 92, status: 'excellent' },
      { name: 'الرياضيات', maxMark: 100, minMark: 50, score: 74, status: 'good' },
      { name: 'العلوم', maxMark: 100, minMark: 50, score: 88, status: 'very_good' },
      { name: 'الدراسات الاجتماعية', maxMark: 100, minMark: 50, score: 90, status: 'excellent' },
      { name: 'تكنولوجيا المعلومات والاتصالات', maxMark: 100, minMark: 50, score: 95, status: 'excellent' },
    ],
    totalScore: 524,
    maxTotal: 600,
    percentage: 87.33,
    status: 'passed',
    rankSchool: 12
  }
};

export const MOCK_INVOICES: ExpenseInvoice[] = [
  {
    invoiceId: 'INV-2026-001',
    studentId: 'st-01',
    studentName: 'أحمد محمد عبد الرحمن الشافعي',
    studentCode: '10928374',
    nationalId: '31205120101234',
    schoolName: 'مدرسة الأورمان الثانوية بنين',
    gradeName: 'الصف الثالث الثانوي',
    year: '2025 / 2026',
    items: [
      { description: 'المصروفات الدراسية السنوية', amount: 512.90 },
      { description: 'تأمين الحوادث والخدمات الطلابية', amount: 50.00 },
      { description: 'اشتراك التطوير التكنولوجي والتابلت', amount: 105.00 },
      { description: 'رسم صندوق تكريم الشهداء ورعاية الموهوبين', amount: 12.10 }
    ],
    totalAmount: 680.00,
    paidAmount: 0,
    remainingAmount: 680.00,
    paymentStatus: 'unpaid'
  },
  {
    invoiceId: 'INV-2026-002',
    studentId: 'st-02',
    studentName: 'سارة طارق أحمد حسن',
    studentCode: '15482930',
    nationalId: '31508240205678',
    schoolName: 'مدرسة القناة الإعدادية بنات',
    gradeName: 'الصف الثالث الإعدادي',
    year: '2025 / 2026',
    items: [
      { description: 'المصروفات الدراسية السنوية', amount: 312.90 },
      { description: 'تأمين الحوادث والخدمات الطلابية', amount: 40.00 },
      { description: 'رسم صندوق تكريم الشهداء ورعاية الموهوبين', amount: 12.10 }
    ],
    totalAmount: 365.00,
    paidAmount: 365.00,
    remainingAmount: 0,
    paymentStatus: 'paid',
    paymentDate: '2026-03-12',
    transactionId: 'FWR-982173091',
    paymentMethod: 'فوري (Fawry)'
  },
  {
    invoiceId: 'INV-2026-003',
    studentId: 'st-03',
    studentName: 'يوسف مصطفى كمال الدين',
    studentCode: '23984715',
    nationalId: '31710110309876',
    schoolName: 'مدرسة السلام الابتدائية المشتركة',
    gradeName: 'الصف السادس الابتدائي',
    year: '2025 / 2026',
    items: [
      { description: 'المصروفات الدراسية السنوية', amount: 312.90 },
      { description: 'تأمين الحوادث والخدمات الطلابية', amount: 40.00 },
      { description: 'رسم صندوق تكريم الشهداء ورعاية الموهوبين', amount: 12.10 }
    ],
    totalAmount: 365.00,
    paidAmount: 165.00,
    remainingAmount: 200.00,
    paymentStatus: 'partial'
  }
];

// Helper to generate dynamic result if national id is not pre-defined
export function generateDynamicResult(nationalId: string, seatNumber: string, level: string): ExamResult {
  // Seed hash based on national ID to keep results consistent for same ID
  let hash = 0;
  for (let i = 0; i < nationalId.length; i++) {
    hash = (hash << 5) - hash + nationalId.charCodeAt(i);
    hash |= 0;
  }
  const random = (max: number, min = 0) => {
    const x = Math.sin(hash++) * 10000;
    return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
  };

  const names = ['عمر الخولى', 'هدير مصطفى الجمال', 'كريم طارق سليم', 'مريم محمود البغدادى', 'على أحمد حسنين', 'فاطمة جلال بدير', 'إبراهيم سمير عيسى'];
  const schools = ['مدرسة السعيدية الثانوية العسكرية', 'مدرسة النصر الرسمية للغات', 'مدرسة العباسية الثانوية بنات', 'مدرسة جمال عبد الناصر التجريبية', 'مدرسة النيل الحديثة'];
  
  const studentName = names[Math.abs(hash) % names.length] + ' ' + (Math.abs(hash >> 2) % 2 === 0 ? 'عبد الحميد' : 'محمود سليمان');
  const schoolName = schools[Math.abs(hash >> 3) % schools.length];
  
  let subjects = [];
  let maxTotal = 0;
  let levelName = '';

  if (level === 'secondary') {
    levelName = 'شهادة الثانوية العامة - شعبة علمي علوم';
    subjects = [
      { name: 'اللغة العربية', maxMark: 80, minMark: 40, score: random(80, 50), status: 'good' },
      { name: 'اللغة الأجنبية الأولى (الإنجليزية)', maxMark: 50, minMark: 25, score: random(50, 30), status: 'very_good' },
      { name: 'اللغة الأجنبية الثانية', maxMark: 40, minMark: 20, score: random(40, 24), status: 'excellent' },
      { name: 'الكيمياء', maxMark: 60, minMark: 30, score: random(60, 32), status: 'very_good' },
      { name: 'الفيزياء', maxMark: 60, minMark: 30, score: random(60, 30), status: 'good' },
      { name: 'الأحياء', maxMark: 60, minMark: 30, score: random(60, 35), status: 'excellent' },
      { name: 'الجيولوجيا والعلوم البيئية', maxMark: 60, minMark: 30, score: random(60, 34), status: 'excellent' },
    ];
  } else if (level === 'preparatory') {
    levelName = 'الشهادة الإعدادية العامة';
    subjects = [
      { name: 'اللغة العربية', maxMark: 40, minMark: 20, score: random(40, 22), status: 'good' },
      { name: 'اللغة الإنجليزية', maxMark: 30, minMark: 15, score: random(30, 16), status: 'very_good' },
      { name: 'الدراسات الاجتماعية', maxMark: 20, minMark: 10, score: random(20, 11), status: 'excellent' },
      { name: 'الرياضيات', maxMark: 30, minMark: 15, score: random(30, 15), status: 'good' },
      { name: 'العلوم', maxMark: 20, minMark: 10, score: random(20, 12), status: 'very_good' },
    ];
  } else {
    levelName = 'الصف السادس الابتدائي';
    subjects = [
      { name: 'اللغة العربية', maxMark: 100, minMark: 50, score: random(100, 60), status: 'very_good' },
      { name: 'اللغة الإنجليزية', maxMark: 100, minMark: 50, score: random(100, 55), status: 'good' },
      { name: 'الرياضيات', maxMark: 100, minMark: 50, score: random(100, 50), status: 'pass' },
      { name: 'العلوم', maxMark: 100, minMark: 50, score: random(100, 65), status: 'very_good' },
      { name: 'الدراسات الاجتماعية', maxMark: 100, minMark: 50, score: random(100, 70), status: 'excellent' },
    ];
  }

  // Calculate scores
  let totalScore = 0;
  subjects.forEach(sub => {
    totalScore += sub.score;
    maxTotal += sub.maxMark;
    // status mapping
    const pct = (sub.score / sub.maxMark) * 100;
    if (pct >= 85) sub.status = 'excellent';
    else if (pct >= 75) sub.status = 'very_good';
    else if (pct >= 65) sub.status = 'good';
    else if (pct >= 50) sub.status = 'pass';
    else sub.status = 'fail';
  });

  const percentage = Number(((totalScore / maxTotal) * 100).toFixed(2));
  const hasFail = subjects.some(sub => sub.status === 'fail');
  const status = hasFail ? (percentage < 50 ? 'failed' : 'has_re_exam') : 'passed';

  return {
    studentName,
    seatNumber: seatNumber || '342918',
    nationalId,
    schoolName,
    levelName,
    academicYear: '2025 / 2026',
    subjects,
    totalScore,
    maxTotal,
    percentage,
    status,
    rankSchool: random(40, 4)
  };
}

// Helper to generate dynamic invoice if national id is not pre-defined
export function generateDynamicInvoice(nationalId: string, level: string): ExpenseInvoice {
  let hash = 0;
  for (let i = 0; i < nationalId.length; i++) {
    hash = (hash << 5) - hash + nationalId.charCodeAt(i);
    hash |= 0;
  }
  const random = (max: number, min = 0) => {
    const x = Math.sin(hash++) * 10000;
    return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
  };

  const names = ['سيف الدين يحيى كامل', 'منى أحمد أبو النجا', 'بلال حازم الشناوى', 'ملك علاء مرسي', 'مصطفى تامر الجزار'];
  const schools = ['مدرسة الجيزة التجريبية لغات', 'مدرسة الخلفاء الراشدين الابتدائية', 'مدرسة النصر الاعدادية بالمعادى', 'مدرسة الأهرام الثانوية بنات'];
  
  const studentName = names[Math.abs(hash) % names.length] + ' ' + (Math.abs(hash >> 2) % 2 === 0 ? 'سالم' : 'عبد العزيز البهى');
  const schoolName = schools[Math.abs(hash >> 3) % schools.length];
  const studentCode = random(99999999, 10000000).toString();

  let gradeName = 'الصف الأول الثانوي';
  let tuitionFee = 512.90;
  if (level === 'secondary') {
    gradeName = 'الصف الثاني الثانوي العام';
    tuitionFee = 512.90;
  } else if (level === 'preparatory') {
    gradeName = 'الصف الثاني الإعدادي';
    tuitionFee = 312.90;
  } else {
    gradeName = 'الصف الرابع الابتدائي';
    tuitionFee = 312.90;
  }

  const items = [
    { description: 'المصروفات الدراسية السنوية', amount: tuitionFee },
    { description: 'اشتراك الأنشطة الطلابية والرياضية', amount: 40.00 },
    { description: 'تأمين صحي مدرسي ورسوم فنية', amount: 25.00 },
    { description: 'صندوق دعم المشروعات التعليمية', amount: 12.10 }
  ];

  const totalAmount = Number((tuitionFee + 40 + 25 + 12.10).toFixed(2));
  
  return {
    invoiceId: `INV-2026-${random(999, 100)}`,
    studentId: `st-${random(9999, 1000)}`,
    studentName,
    studentCode,
    nationalId,
    schoolName,
    gradeName,
    year: '2025 / 2026',
    items,
    totalAmount,
    paidAmount: 0,
    remainingAmount: totalAmount,
    paymentStatus: 'unpaid'
  };
}
