import React, { useState } from 'react';
import { 
  FileText, School, User, Award, CheckCircle2, ArrowLeft, 
  Plus, Trash2, Send, HelpCircle, PhoneCall, RefreshCw, 
  Search, ShieldAlert, Edit2, MessageSquare, ClipboardList, Info
} from 'lucide-react';
import { GOVERNORATES } from '../mockData';

export default function ServicesPortal() {
  const [activeSubTab, setActiveSubTab] = useState<'kg' | 'transfer' | 'certificate' | 'update_student' | 'complaint' | 'tracker'>('kg');
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // 1. KG Registration Form States
  const [childName, setChildName] = useState('');
  const [childNationalId, setChildNationalId] = useState('');
  const [childBirthdate, setChildBirthdate] = useState('');
  const [childGender, setChildGender] = useState('male');
  const [kgGovernorate, setKgGovernorate] = useState('القاهرة');
  const [parentName, setParentName] = useState('');
  const [parentNationalId, setParentNationalId] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [schoolPref, setSchoolPref] = useState('');
  const [schoolPrefs, setSchoolPrefs] = useState<string[]>([]);

  // 2. Transfer Form States
  const [studentName, setStudentName] = useState('');
  const [studentNationalId, setStudentNationalId] = useState('');
  const [currentSchool, setCurrentSchool] = useState('');
  const [targetSchool, setTargetSchool] = useState('');
  const [transferGovernorate, setTransferGovernorate] = useState('القاهرة');
  const [transferReason, setTransferReason] = useState('');

  // 3. Certificate Form States
  const [certStudentName, setCertStudentName] = useState('');
  const [certSeatNo, setCertSeatNo] = useState('');
  const [certYear, setCertYear] = useState('2025 / 2026');
  const [certStage, setCertStage] = useState('preparatory');

  // 4. Update Student Data States
  const [updateStudentCode, setUpdateStudentCode] = useState('');
  const [updateNationalId, setUpdateNationalId] = useState('');
  const [updateField, setUpdateField] = useState<'phone' | 'address' | 'email' | 'all'>('phone');
  const [newValue, setNewValue] = useState('');
  const [newValue2, setNewValue2] = useState('');

  // 5. Complaint / Suggestions States
  const [compName, setCompName] = useState('');
  const [compNationalId, setCompNationalId] = useState('');
  const [compPhone, setCompPhone] = useState('');
  const [compType, setCompType] = useState<'complaint' | 'suggestion'>('complaint');
  const [compCategory, setCompCategory] = useState<'financial' | 'educational' | 'technical' | 'curriculum' | 'other'>('educational');
  const [compSubject, setCompSubject] = useState('');
  const [compDetails, setCompDetails] = useState('');

  // 6. Request Tracker States
  const [searchTicketId, setSearchTicketId] = useState('');
  const [searchedTicket, setSearchedTicket] = useState<{
    id: string;
    type: string;
    status: 'pending' | 'in_progress' | 'approved' | 'rejected' | 'resolved';
    date: string;
    description: string;
    department: string;
    timeline: { title: string; date: string; desc: string; done: boolean }[];
  } | null>(null);
  const [trackerError, setTrackerError] = useState('');

  const addSchoolPreference = () => {
    if (schoolPref.trim() && !schoolPrefs.includes(schoolPref.trim())) {
      if (schoolPrefs.length >= 3) {
        alert('يمكنك إضافة ٣ رغبات كحد أقصى.');
        return;
      }
      setSchoolPrefs([...schoolPrefs, schoolPref.trim()]);
      setSchoolPref('');
    }
  };

  const removeSchoolPreference = (index: number) => {
    setSchoolPrefs(schoolPrefs.filter((_, i) => i !== index));
  };

  const handleKgSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (childNationalId.length !== 14 || parentNationalId.length !== 14) {
      alert('يرجى التأكد من كتابة الرقم القومي المكون من ١٤ رقماً بشكل صحيح.');
      return;
    }
    if (schoolPrefs.length === 0) {
      alert('يرجى إضافة رغبة مدرسية واحدة على الأقل.');
      return;
    }

    const tCode = `REG-KG-${Math.floor(Math.random() * 900000) + 100000}`;
    setTicketId(tCode);
    setSuccessMessage('تم تسجيل رغبات التقديم لرياض الأطفال والصف الأول الابتدائي بنجاح للعام الدراسي الجديد.');
    setSubmitted(true);
    saveSimulatedTicket(tCode, 'تقديم رياض الأطفال', 'طلب تسجيل رغبات القبول المدرسي', 'الإدارة العامة للتعليم الأساسي');
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentNationalId.length !== 14) {
      alert('يرجى إدخال الرقم القومي المكون من ١٤ رقماً بشكل صحيح.');
      return;
    }

    const tCode = `TRN-SCH-${Math.floor(Math.random() * 900000) + 100000}`;
    setTicketId(tCode);
    setSuccessMessage('تم استقبال طلب التحويل الإلكتروني بنجاح وجاري إرسال الإشعار للمدرسة المحول منها وإدارة التعليم المستهدفة.');
    setSubmitted(true);
    saveSimulatedTicket(tCode, 'تحويل طالب بين المدارس', `طلب تحويل من مدرسة ${currentSchool} إلى مدرسة ${targetSchool}`, 'إدارة الشؤون الطلابية والامتحانات');
  };

  const handleCertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tCode = `CRT-SUC-${Math.floor(Math.random() * 900000) + 100000}`;
    setTicketId(tCode);
    setSuccessMessage('تم تقديم طلب استخراج بيان النجاح بنجاح. يرجى التوجه للإدارة التعليمية لاستلام النسخة المعتمدة فور تغير الحالة.');
    setSubmitted(true);
    saveSimulatedTicket(tCode, 'استخراج بيان نجاح', 'استخراج شهادة بيان نجاح رسمية معتمدة', 'قطاع الامتحانات وشؤون الطلاب');
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (updateNationalId.length !== 14) {
      alert('يرجى التأكد من الرقم القومي المكون من ١٤ رقماً.');
      return;
    }
    const tCode = `UPD-STU-${Math.floor(Math.random() * 900000) + 100000}`;
    setTicketId(tCode);
    setSuccessMessage('تم استلام طلب تحديث البيانات الأساسية لملف الطالب الموحد بالمنظومة المركزية.');
    setSubmitted(true);
    saveSimulatedTicket(tCode, 'تحديث بيانات طالب', 'تعديل بيانات الاتصال والعنوان ببطاقة معلومات الطالب الموحد', 'الإدارة العامة لنظم المعلومات والتحول الرقمي');
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (compNationalId.length !== 14) {
      alert('يرجى إدخال رقم قومي مكون من ١٤ رقماً.');
      return;
    }
    const label = compType === 'complaint' ? 'شكوى إلكترونية' : 'مقترح تطوير';
    const tCode = `CMP-${Math.floor(Math.random() * 900000) + 100000}`;
    setTicketId(tCode);
    setSuccessMessage(`تم تسجيل الـ ${label} الخاص بكم بالرقم الموحد وجاري توجيهها للإدارة المعنية للتحقيق والرد.`);
    setSubmitted(true);
    saveSimulatedTicket(tCode, label, `الموضوع: ${compSubject}`, 'الإدارة العامة لخدمة المواطنين والشكاوى');
  };

  // Safe save to mock database in localStorage for Tracking
  const saveSimulatedTicket = (id: string, type: string, description: string, department: string) => {
    const saved = localStorage.getItem('egy_moe_simulated_tickets') || '{}';
    const db = JSON.parse(saved);
    db[id] = {
      id,
      type,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      description,
      department,
      timeline: [
        { title: 'تقديم الطلب', date: new Date().toISOString().split('T')[0], desc: 'تم تسجيل الطلب واستلامه عبر بوابة الخدمات الإلكترونية الموحدة.', done: true },
        { title: 'المراجعة الإدارية والفرز', date: 'قيد المراجعة الفورية', desc: 'جاري فحص المستندات والبيانات من قبل موظفي القسم المختص.', done: false },
        { title: 'التوجيه والإجراء النهائي', date: 'غير محدد بعد', desc: 'اعتماد الطلب رسمياً أو توجيه الرد المناسب والإفادة.', done: false }
      ]
    };
    localStorage.setItem('egy_moe_simulated_tickets', JSON.stringify(db));
  };

  // Handle Search in tracker
  const handleTrackerSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackerError('');
    setSearchedTicket(null);

    if (!searchTicketId.trim()) {
      setTrackerError('يرجى إدخال كود المعاملة أو طلب الخدمة.');
      return;
    }

    const saved = localStorage.getItem('egy_moe_simulated_tickets') || '{}';
    const db = JSON.parse(saved);

    // Default static entries in case of empty local storage
    const staticTickets: Record<string, any> = {
      'REG-KG-777210': {
        id: 'REG-KG-777210',
        type: 'تقديم رياض الأطفال',
        status: 'approved',
        date: '2026-07-01',
        description: 'رغبات: مدرسة الجيل الجديد الرسمية للغات (رغبة أولى)',
        department: 'إدارة التعليم الأساسي بالوزارة',
        timeline: [
          { title: 'تقديم الطلب', date: '2026-07-01', desc: 'تم تسجيل الطلب والمستندات بنجاح.', done: true },
          { title: 'المراجعة السنية والسكنية', date: '2026-07-05', desc: 'تم التأكد من مطابقة شروط السن والمربع السكني للمدرسة المقترحة.', done: true },
          { title: 'تخصيص المقعد المدرسي والموافقة', date: '2026-07-10', desc: 'تم قبول الطفل نهائياً وتخصيص مقعد له برغبة رقم (١). يرجى تقديم الملف الورقي للمدرسة.', done: true }
        ]
      },
      'CMP-333102': {
        id: 'CMP-333102',
        type: 'شكوى إلكترونية',
        status: 'in_progress',
        date: '2026-07-08',
        description: 'شكوى بخصوص تأخر استلام تابلت المرحلة الثانوية لطالب منقول',
        department: 'الإدارة العامة للتطوير التكنولوجي',
        timeline: [
          { title: 'تسجيل الشكوى', date: '2026-07-08', desc: 'تم استلام الشكوى وإحالتها لفرع التطوير التكنولوجي بالمديرية.', done: true },
          { title: 'الفحص الميداني والمطابقة', date: '2026-07-12', desc: 'تم التحقق من كشوف تسليم أجهزة التابلت وتوجيه الإدارة بتسليم الطالب من المخزون الاحتياطي.', done: true },
          { title: 'التسليم الفعلي والحل', date: 'قيد التنفيذ خلال ٤٨ ساعة', desc: 'سيتم استدعاء ولي الأمر لاستلام الجهاز المخصص للملف.', done: false }
        ]
      }
    };

    const combined = { ...staticTickets, ...db };
    const found = combined[searchTicketId.trim().toUpperCase()];

    if (found) {
      setSearchedTicket(found);
    } else {
      setTrackerError('عذراً، لم نتمكن من العثور على طلب مسجل بهذا الكود. تأكد من إدخال الرمز بشكل صحيح (مثال: REG-KG-777210 أو الرموز التي تم تسليمها لك عند إتمام التقديم).');
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'approved': return 'تمت الموافقة والاعتماد';
      case 'rejected': return 'مرفوض وموضح الأسباب';
      case 'resolved': return 'تم حل الشكوى والإفادة';
      case 'in_progress': return 'جاري الفحص والمراجعة';
      default: return 'قيد الانتظار والفرز';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
      case 'resolved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'in_progress':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const resetAllForms = () => {
    setSubmitted(false);
    setTicketId('');
    setSuccessMessage('');
    // Clear forms
    setChildName('');
    setChildNationalId('');
    setChildBirthdate('');
    setParentName('');
    setParentNationalId('');
    setParentPhone('');
    setSchoolPrefs([]);
    setStudentName('');
    setStudentNationalId('');
    setCurrentSchool('');
    setTargetSchool('');
    setTransferReason('');
    setCertStudentName('');
    setCertSeatNo('');
    setUpdateStudentCode('');
    setUpdateNationalId('');
    setNewValue('');
    setNewValue2('');
    setCompName('');
    setCompNationalId('');
    setCompPhone('');
    setCompSubject('');
    setCompDetails('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" dir="rtl">
      
      {/* Header and description (Bento Style) */}
      <div className="border-r-4 border-emerald-700 pr-3 mb-8 text-right">
        <h2 className="text-3xl font-bold text-emerald-950">بوابة الخدمات الإلكترونية والشكاوى الموحدة</h2>
        <p className="text-sm text-gray-500">منظومة رقمية متكاملة لتقديم طلبات المدارس، استخراج المستندات، تحديث البيانات، وتقديم الشكاوى مع التتبع المباشر</p>
      </div>

      {submitted ? (
        // Registration success visual card
        <div className="bg-white rounded-3xl border border-emerald-100 p-8 sm:p-12 shadow-xl text-center space-y-6 max-w-2xl mx-auto animate-fade-in text-right">
          <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto flex items-center justify-center text-emerald-800">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-extrabold text-emerald-950">تم تسجيل طلبك بنجاح بالمنظومة الموحدة</h3>
            <p className="text-sm text-gray-500">{successMessage}</p>
          </div>

          <div className="bg-emerald-950/5 rounded-2xl p-5 border text-center space-y-1.5">
            <span className="text-xs text-gray-400 block">رقم كود تتبع المعاملة الفريد (Ticket Code)</span>
            <strong className="text-2xl font-black font-mono text-emerald-950 tracking-wider select-all">{ticketId}</strong>
            <span className="block text-[10px] text-emerald-700">الرجاء نسخ هذا الكود لتتبع حالة المعالجة عبر تبويب (متابعة حالة الطلبات) لاحقاً</span>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={resetAllForms}
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-6 py-3.5 rounded-xl text-xs transition-all shadow-sm"
            >
              تقديم معاملة جديدة أو العودة للرئيسية
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sub Tab Navigation - Col 4 (Bento sidebar list) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-emerald-100 shadow-sm space-y-2">
            <span className="block text-[10px] text-gray-400 font-bold mb-2 px-3">الخدمات التعليمية ورياض الأطفال</span>
            
            <button
              onClick={() => setActiveSubTab('kg')}
              className={`w-full text-right px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${
                activeSubTab === 'kg' ? 'bg-emerald-800 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <School className="w-4.5 h-4.5 shrink-0" />
              <span>تقديم رياض الأطفال وأولى ابتدائي</span>
            </button>

            <button
              onClick={() => setActiveSubTab('transfer')}
              className={`w-full text-right px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${
                activeSubTab === 'transfer' ? 'bg-emerald-800 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <User className="w-4.5 h-4.5 shrink-0" />
              <span>طلب التحويل الإلكتروني بين المدارس</span>
            </button>

            <span className="block text-[10px] text-gray-400 font-bold mt-4 mb-2 px-3">المستندات والمعلومات الشخصية</span>

            <button
              onClick={() => setActiveSubTab('certificate')}
              className={`w-full text-right px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${
                activeSubTab === 'certificate' ? 'bg-emerald-800 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Award className="w-4.5 h-4.5 shrink-0" />
              <span>طلب استخراج بيان نجاح رسمي</span>
            </button>

            <button
              onClick={() => setActiveSubTab('update_student')}
              className={`w-full text-right px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${
                activeSubTab === 'update_student' ? 'bg-emerald-800 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Edit2 className="w-4.5 h-4.5 shrink-0" />
              <span>تحديث بيانات ملف الطالب الموحد</span>
            </button>

            <span className="block text-[10px] text-gray-400 font-bold mt-4 mb-2 px-3">منصة التواصل والتتبع</span>

            <button
              onClick={() => setActiveSubTab('complaint')}
              className={`w-full text-right px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${
                activeSubTab === 'complaint' ? 'bg-emerald-800 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <MessageSquare className="w-4.5 h-4.5 shrink-0" />
              <span>تقديم الشكاوى والمقترحات الموحدة</span>
            </button>

            <button
              onClick={() => {
                setActiveSubTab('tracker');
                setTrackerError('');
                setSearchedTicket(null);
              }}
              className={`w-full text-right px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${
                activeSubTab === 'tracker' ? 'bg-amber-600 text-white shadow-md' : 'text-emerald-800 bg-amber-50/40 border border-amber-200/40 hover:bg-amber-50'
              }`}
            >
              <ClipboardList className="w-4.5 h-4.5 shrink-0 text-amber-700" />
              <span>متابعة حالة المعاملات والشكاوى</span>
            </button>

            <div className="mt-4 pt-4 border-t border-gray-100 px-3 space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-bold">
                <HelpCircle className="w-4 h-4 text-emerald-700" />
                <span>الخط الساخن للخدمات:</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal">لأي تعثر تقني أو للاستعلام الصوتي، يرجى التواصل برقم خدمة المواطنين.</p>
              <div className="flex items-center gap-1 text-[11px] font-bold text-amber-700">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>19368</span>
              </div>
            </div>
          </div>

          {/* Core dynamic form - Col 8 */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xl text-right">
            
            {/* 1. KG Registration Form */}
            {activeSubTab === 'kg' && (
              <form onSubmit={handleKgSubmit} className="space-y-6">
                <div className="border-b pb-4 border-gray-100">
                  <h3 className="text-xl font-bold text-emerald-950 flex items-center gap-2">
                    <School className="w-5.5 h-5.5 text-amber-600" />
                    <span>تقديم رياض الأطفال والصف الأول الابتدائي</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">سجل رغبات طفلك الأساسية مع التوزيع التلقائي حسب شروط السن والمربع السكني</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Child's Info */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-amber-700 border-r-2 border-amber-500 pr-1.5">بيانات الطفل الأساسية</h4>
                    
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">اسم الطفل بالكامل (من واقع شهادة الميلاد)</label>
                      <input
                        type="text"
                        placeholder="الاسم رباعي أو خماسي"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">الرقم القومي للطفل (14 رقماً بـشهادة الميلاد)</label>
                      <input
                        type="text"
                        maxLength={14}
                        placeholder="29901010123456"
                        value={childNationalId}
                        onChange={(e) => setChildNationalId(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">تاريخ الميلاد</label>
                        <input
                          type="date"
                          value={childBirthdate}
                          onChange={(e) => setChildBirthdate(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">النوع / الجنس</label>
                        <select
                          value={childGender}
                          onChange={(e) => setChildGender(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        >
                          <option value="male">ذكر</option>
                          <option value="female">أنثى</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">المحافظة السكنية</label>
                      <select
                        value={kgGovernorate}
                        onChange={(e) => setKgGovernorate(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                      >
                        {GOVERNORATES.map((g, idx) => (
                          <option key={idx} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Parent's Info */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-amber-700 border-r-2 border-amber-500 pr-1.5">بيانات ولي الأمر والتواصل</h4>
                    
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">اسم ولي الأمر بالكامل</label>
                      <input
                        type="text"
                        placeholder="الأب أو الوصي القانوني"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">الرقم القومي لولي الأمر (14 رقماً)</label>
                      <input
                        type="text"
                        maxLength={14}
                        placeholder="أدخل رقمك القومي"
                        value={parentNationalId}
                        onChange={(e) => setParentNationalId(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">رقم الهاتف المحمول (لتلقي رسائل التحديث والقبول)</label>
                      <input
                        type="tel"
                        maxLength={11}
                        placeholder="01xxxxxxxxx"
                        value={parentPhone}
                        onChange={(e) => setParentPhone(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>

                    {/* Preferences */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">تحديد المدارس المرغوبة (أضف رغبة أو أكثر)</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="مثال: مدرسة بورسعيد الرسمية لغات"
                          value={schoolPref}
                          onChange={(e) => setSchoolPref(e.target.value)}
                          className="flex-1 bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={addSchoolPreference}
                          className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-4 rounded-xl flex items-center justify-center transition-all shrink-0"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Display Selected Preferences */}
                      <div className="space-y-1.5 mt-2">
                        {schoolPrefs.map((pref, idx) => (
                          <div key={idx} className="flex items-center justify-between bg-emerald-50 text-emerald-950 px-3 py-2 rounded-lg border border-emerald-100 text-xs">
                            <span>الرغبة ({idx + 1}): {pref}</span>
                            <button
                              type="button"
                              onClick={() => removeSchoolPreference(idx)}
                              className="text-red-600 hover:text-red-800 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        {schoolPrefs.length === 0 && (
                          <span className="block text-[11px] text-gray-400 italic">اكتب اسم المدرسة واضغط زر (+) لإضافتها لبطاقة الرغبات المدرسية.</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>تأكيد البيانات وإرسال طلب تسجيل الرغبات</span>
                  </button>
                </div>
              </form>
            )}

            {/* 2. School Transfer Form */}
            {activeSubTab === 'transfer' && (
              <form onSubmit={handleTransferSubmit} className="space-y-6">
                <div className="border-b pb-4 border-gray-100">
                  <h3 className="text-xl font-bold text-emerald-950 flex items-center gap-2">
                    <User className="w-5.5 h-5.5 text-amber-600" />
                    <span>التحويل الإلكتروني للطلاب بين المدارس والإدارات</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">تتيح نقل قيد الطالب لمدارس أخرى بالتنسيق الرقمي مع الحفاظ على كشوف المقاعد المخصصة</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-amber-700 border-r-2 border-amber-500 pr-1.5">بيانات الطالب والمرحلة الحالية</h4>
                    
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">اسم الطالب رباعياً بالكامل</label>
                      <input
                        type="text"
                        placeholder="أدخل اسم الطالب رباعياً"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">الرقم القومي للطالب (14 رقماً)</label>
                      <input
                        type="text"
                        maxLength={14}
                        placeholder="أدخل رقم الهوية ببطاقة الميلاد الطالب"
                        value={studentNationalId}
                        onChange={(e) => setStudentNationalId(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">المحافظة التعليمية المستهدفة</label>
                      <select
                        value={transferGovernorate}
                        onChange={(e) => setTransferGovernorate(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                      >
                        {GOVERNORATES.map((g, idx) => (
                          <option key={idx} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-amber-700 border-r-2 border-amber-500 pr-1.5">مدرستي (المحّول منها والمنقول إليها)</h4>
                    
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">اسم المدرسة والصف الحالي المقيد به الطالب</label>
                      <input
                        type="text"
                        placeholder="مثال: مدرسة السعيدية الإعدادية - الصف الأول"
                        value={currentSchool}
                        onChange={(e) => setCurrentSchool(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">اسم المدرسة المطلوب التحويل ونقل القيد إليها</label>
                      <input
                        type="text"
                        placeholder="مثال: مدرسة الحرية الثانوية بنين"
                        value={targetSchool}
                        onChange={(e) => setTargetSchool(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">مبررات طلب النقل أو التحويل</label>
                      <textarea
                        placeholder="اكتب أسباب طلب التحويل باختصار (مثال: لم شمل الأسرة أو الانتقال السكني لمديرية أخرى)"
                        rows={3}
                        value={transferReason}
                        onChange={(e) => setTransferReason(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none resize-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>تأكيد وإرسال طلب التحويل المدرسي</span>
                  </button>
                </div>
              </form>
            )}

            {/* 3. Success Certificate Form */}
            {activeSubTab === 'certificate' && (
              <form onSubmit={handleCertSubmit} className="space-y-6">
                <div className="border-b pb-4 border-gray-100">
                  <h3 className="text-xl font-bold text-emerald-950 flex items-center gap-2">
                    <Award className="w-5.5 h-5.5 text-amber-600" />
                    <span>طلب استخراج بيان نجاح رسمي معتمد</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">طلب استخراج وتوثيق بيان نجاح رسمي لتقديمه للجامعات أو الجهات الحكومية لجميع الشهادات</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">اسم الطالب كاملاً كما ورد بالشهادة</label>
                      <input
                        type="text"
                        placeholder="أدخل الاسم رباعياً بالشهادة"
                        value={certStudentName}
                        onChange={(e) => setCertStudentName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">رقم جلوس الطالب أثناء الامتحان</label>
                      <input
                        type="text"
                        placeholder="أدخل رقم جلوس الطالب بدقة"
                        value={certSeatNo}
                        onChange={(e) => setCertSeatNo(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">المرحلة الدراسية / الشهادة المستهدفة</label>
                      <select
                        value={certStage}
                        onChange={(e) => setCertStage(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                      >
                        <option value="primary">شهادة إتمام المرحلة الابتدائية</option>
                        <option value="preparatory">شهادة إتمام الدراسة بالمرحلة الإعدادية</option>
                        <option value="secondary">شهادة إتمام الثانوية العامة والمشتقات</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">العام الدراسي للامتحان المنعقد</label>
                      <select
                        value={certYear}
                        onChange={(e) => setCertYear(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                      >
                        <option value="2025 / 2026">2025 / 2026</option>
                        <option value="2024 / 2025">2024 / 2025</option>
                        <option value="2023 / 2024">2023 / 2024</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-xs text-emerald-950 space-y-1">
                  <p className="font-bold">📄 مستندات الاستلام الورقي:</p>
                  <p className="text-gray-600 leading-normal">
                    عند معالجة بيان النجاح بنجاح وتغير حالة الطلب إلى (مقبول)، يرجى الذهاب مباشرة لشؤون الطلاب بالإدارة التعليمية التابع لها لاستلام النسخة المختومة بختم النسر مع إثبات الشخصية ودفع الرسوم المقررة.
                  </p>
                </div>

                <div className="border-t pt-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>تقديم طلب استخراج بيان النجاح المعتمد</span>
                  </button>
                </div>
              </form>
            )}

            {/* 4. Update Student Data Form */}
            {activeSubTab === 'update_student' && (
              <form onSubmit={handleUpdateSubmit} className="space-y-6">
                <div className="border-b pb-4 border-gray-100">
                  <h3 className="text-xl font-bold text-emerald-950 flex items-center gap-2">
                    <Edit2 className="w-5.5 h-5.5 text-amber-600" />
                    <span>تحديث وتدقيق بيانات ملف الطالب الموحد</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">تسمح لأولياء الأمور بتحديث بيانات الاتصال وأرقام الطوارئ والعنوان السكني للطالب بقاعدة المعلومات المركزية</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-amber-700 border-r-2 border-amber-500 pr-1.5">بيانات التحقق والتعريف بالطالب</h4>
                    
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">كود الطالب الموحد بالوزارة (8 أرقام)</label>
                      <input
                        type="text"
                        maxLength={8}
                        placeholder="مثال: 10928374"
                        value={updateStudentCode}
                        onChange={(e) => setUpdateStudentCode(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">الرقم القومي الكامل للطالب (14 رقماً)</label>
                      <input
                        type="text"
                        maxLength={14}
                        placeholder="أدخل الرقم القومي للطالب"
                        value={updateNationalId}
                        onChange={(e) => setUpdateNationalId(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-amber-700 border-r-2 border-amber-500 pr-1.5">البيانات المطلوب تصحيحها وتحديثها</h4>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">نوع البيان المراد تحديثه</label>
                      <select
                        value={updateField}
                        onChange={(e) => {
                          setUpdateField(e.target.value as any);
                          setNewValue('');
                          setNewValue2('');
                        }}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                      >
                        <option value="phone">رقم هاتف الاتصال لولي الأمر</option>
                        <option value="address">العنوان السكني والمربع السكني</option>
                        <option value="email">البريد الإلكتروني الأساسي للمراسلات</option>
                        <option value="all">كل ما سبق</option>
                      </select>
                    </div>

                    {updateField === 'phone' && (
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">رقم الهاتف المحمول الجديد لولي الأمر</label>
                        <input
                          type="tel"
                          maxLength={11}
                          placeholder="مثال: 01023456789"
                          value={newValue}
                          onChange={(e) => setNewValue(e.target.value.replace(/\D/g, ''))}
                          className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                          required
                        />
                      </div>
                    )}

                    {updateField === 'address' && (
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">العنوان التفصيلي الجديد</label>
                        <input
                          type="text"
                          placeholder="الشارع، رقم المبنى، الحي والمحافظة"
                          value={newValue}
                          onChange={(e) => setNewValue(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                          required
                        />
                      </div>
                    )}

                    {updateField === 'email' && (
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">البريد الإلكتروني الجديد لولي الأمر</label>
                        <input
                          type="email"
                          placeholder="example@domain.com"
                          value={newValue}
                          onChange={(e) => setNewValue(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono focus:outline-none text-left"
                          required
                        />
                      </div>
                    )}

                    {updateField === 'all' && (
                      <div className="space-y-3">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700">رقم الهاتف الجديد لولي الأمر</label>
                          <input
                            type="tel"
                            maxLength={11}
                            placeholder="01xxxxxxxxx"
                            value={newValue}
                            onChange={(e) => setNewValue(e.target.value.replace(/\D/g, ''))}
                            className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700">العنوان التفصيلي الجديد</label>
                          <input
                            type="text"
                            placeholder="المحافظة، الحي، الشارع تفصيلياً"
                            value={newValue2}
                            onChange={(e) => setNewValue2(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                            required
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>تقديم طلب تحديث بيانات الطالب</span>
                  </button>
                </div>
              </form>
            )}

            {/* 5. Complaints and Suggestions Form */}
            {activeSubTab === 'complaint' && (
              <form onSubmit={handleComplaintSubmit} className="space-y-6">
                <div className="border-b pb-4 border-gray-100">
                  <h3 className="text-xl font-bold text-emerald-950 flex items-center gap-2">
                    <MessageSquare className="w-5.5 h-5.5 text-amber-600" />
                    <span>تقديم الشكاوى والمقترحات الموحدة</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">نسعد باستقبال مقترحاتكم التطويرية أو الشكاوى بخصوص العملية التعليمية ومعالجتها وفق حوكمة صارمة</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-amber-700 border-r-2 border-amber-500 pr-1.5">بيانات مقدم الطلب / الشكوى</h4>
                    
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">الاسم الكامل لمقدم الطلب</label>
                      <input
                        type="text"
                        placeholder="أدخل اسمك رباعياً"
                        value={compName}
                        onChange={(e) => setCompName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">رقم الهاتف المحمول للتواصل الفوري</label>
                      <input
                        type="tel"
                        maxLength={11}
                        placeholder="01xxxxxxxxx"
                        value={compPhone}
                        onChange={(e) => setCompPhone(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">الرقم القومي لمقدم الطلب (14 رقماً)</label>
                      <input
                        type="text"
                        maxLength={14}
                        placeholder="الرقم القومي لولي الأمر أو الطالب"
                        value={compNationalId}
                        onChange={(e) => setCompNationalId(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-amber-700 border-r-2 border-amber-500 pr-1.5">تفاصيل وموضوع المعاملة</h4>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">نوع الطلب</label>
                        <select
                          value={compType}
                          onChange={(e) => setCompType(e.target.value as any)}
                          className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        >
                          <option value="complaint">شكوى رسمية</option>
                          <option value="suggestion">مقترح بناء وتطوير</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">التصنيف الموضوعي</label>
                        <select
                          value={compCategory}
                          onChange={(e) => setCompCategory(e.target.value as any)}
                          className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        >
                          <option value="educational">تعليمي وبيداغوجي</option>
                          <option value="financial">مصاريف ورسوم مدرسية</option>
                          <option value="technical">مشاكل تقنية وتكنولوجية</option>
                          <option value="curriculum">تطوير المناهج والكتب</option>
                          <option value="other">أخرى</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">موضوع الطلب بايجاز</label>
                      <input
                        type="text"
                        placeholder="مثال: صعوبة بالاتصال بالانترنت داخل الفصول"
                        value={compSubject}
                        onChange={(e) => setCompSubject(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-gray-700">تفاصيل وحيثيات الشكوى أو المقترح</label>
                      <textarea
                        placeholder="الرجاء تدوين الشكوى أو المقترح بالتفصيل لمساعدتنا في فرزها وإجراء التفتيش الفني المناسب."
                        rows={4}
                        value={compDetails}
                        onChange={(e) => setCompDetails(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none resize-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>إرسال الشكوى أو المقترح الموحد</span>
                  </button>
                </div>
              </form>
            )}

            {/* 6. Advanced Request Tracker (Unified tracking system) */}
            {activeSubTab === 'tracker' && (
              <div className="space-y-6">
                <div className="border-b pb-4 border-gray-100">
                  <h3 className="text-xl font-bold text-emerald-950 flex items-center gap-2">
                    <ClipboardList className="w-5.5 h-5.5 text-amber-600" />
                    <span>متابعة حالة الطلبات والشكاوى (تتبع المعاملات)</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">أدخل كود المعاملة الذي استلمته عند تقديم أي طلب (رياض أطفال، تحويل، شكاوى، إلخ) لمعرفة الحالة والرد الفعلي والجهة المختصة</p>
                </div>

                <form onSubmit={handleTrackerSearch} className="bg-gray-50 p-5 rounded-2xl border border-gray-200/60 flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 space-y-1">
                    <label className="block text-[10px] font-bold text-gray-500">كود طلب الخدمة أو الشكوى</label>
                    <input
                      type="text"
                      placeholder="مثال: REG-KG-777210 أو CMP-333102"
                      value={searchTicketId}
                      onChange={(e) => setSearchTicketId(e.target.value)}
                      className="w-full bg-white border border-gray-200 focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-left focus:outline-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-emerald-850 hover:bg-emerald-900 text-white font-bold px-6 py-3.5 rounded-xl text-xs flex items-center justify-center gap-1.5 self-end transition-all shadow-sm"
                  >
                    <Search className="w-4 h-4" />
                    <span>استعلام عن طلب</span>
                  </button>
                </form>

                {trackerError && (
                  <div className="bg-amber-50 text-amber-950 p-4 rounded-xl text-xs border border-amber-200 flex items-start gap-2 animate-fade-in text-justify">
                    <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <span>{trackerError}</span>
                  </div>
                )}

                {searchedTicket && (
                  <div className="space-y-6 animate-fade-in bg-white border border-emerald-100/60 p-6 rounded-2xl shadow-inner">
                    
                    {/* Header profile of searched ticket */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-mono">رقم تتبع المعاملة: {searchedTicket.id}</span>
                        <strong className="text-lg font-black text-emerald-950">{searchedTicket.type}</strong>
                        <span className="block text-xs text-gray-500 mt-1">{searchedTicket.description}</span>
                      </div>
                      <div className="text-left">
                        <span className="text-[10px] text-gray-400 block">تاريخ التسجيل: {searchedTicket.date}</span>
                        <strong className={`inline-block border text-[11px] font-extrabold px-3.5 py-1.5 rounded-full mt-1.5 ${getStatusColor(searchedTicket.status)}`}>
                          {getStatusLabel(searchedTicket.status)}
                        </strong>
                      </div>
                    </div>

                    {/* Department */}
                    <div className="p-3.5 bg-emerald-950/5 border rounded-xl text-xs flex items-center justify-between">
                      <span className="text-gray-500">القسم / الإدارة المعنية بالدراسة والبت:</span>
                      <strong className="text-emerald-950 font-bold">{searchedTicket.department}</strong>
                    </div>

                    {/* Visual Vertical Timeline of status */}
                    <div className="space-y-6 relative pr-6 border-r-2 border-emerald-100 mr-2">
                      <h4 className="text-xs font-black text-emerald-900 pr-2 pb-2">خط زمني لمعالجة الطلب بوزارة التربية والتعليم:</h4>
                      
                      {searchedTicket.timeline.map((step, idx) => (
                        <div key={idx} className="relative pr-4 space-y-1">
                          {/* Dot marker */}
                          <div className={`absolute right-[-29px] top-1 w-4 h-4 rounded-full border-2 flex items-center justify-center text-[10px] ${
                            step.done 
                              ? 'bg-emerald-600 border-emerald-600 text-white' 
                              : 'bg-white border-emerald-300 text-emerald-300'
                          }`}>
                            {step.done ? '✓' : idx + 1}
                          </div>

                          <div className="flex items-center justify-between">
                            <h5 className={`text-xs font-bold ${step.done ? 'text-emerald-950' : 'text-gray-400'}`}>{step.title}</h5>
                            <span className="text-[10px] font-mono text-gray-400 bg-gray-50 px-2 py-0.5 rounded border">{step.date}</span>
                          </div>
                          <p className="text-[11px] text-gray-500 leading-normal text-justify">{step.desc}</p>
                        </div>
                      ))}
                    </div>

                  </div>
                )}

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
