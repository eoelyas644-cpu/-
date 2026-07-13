import React, { useState, useEffect } from 'react';
import { HelpCircle, Landmark, ShieldAlert, Send, Search, CheckCircle2, AlertTriangle, MessageSquare, Phone } from 'lucide-react';
import { ComplaintForm } from '../types';

export default function SupportPortal() {
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  
  // Submit Form States
  const [name, setName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState<'financial' | 'educational' | 'technical' | 'other'>('technical');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');

  // Lookup States
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState<ComplaintForm[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Persistence Cache
  const [complaints, setComplaints] = useState<ComplaintForm[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('egy_moe_complaints');
    if (saved) {
      setComplaints(JSON.parse(saved));
    } else {
      const initial: ComplaintForm[] = [
        {
          id: 'CMP-821903',
          name: 'محمد عبد الله يس',
          nationalId: '29004120104567',
          phone: '01012345678',
          type: 'financial',
          subject: 'طلب إعفاء مصروفات ابن شهيد',
          details: 'أرجو التكرم بالموافقة على إعفاء نجلي من كامل الرسوم الدراسية المدرسية بموجب مستندات التكريم الرسمية المرفقة بالإدارة التعليمية.',
          status: 'resolved',
          createdAt: '2026-06-15'
        },
        {
          id: 'CMP-512039',
          name: 'سميرة محمود فريد',
          nationalId: '29505230209876',
          phone: '01298765432',
          type: 'technical',
          subject: 'صعوبة استرجاع كود الطالب الإلكتروني',
          details: 'أواجه مشكلة متكررة عند الاستعلام عن كود الطالب بالرقم القومي على موقع الوزارة، يظهر رسالة خطأ بالبيانات.',
          status: 'in_progress',
          createdAt: '2026-07-01'
        }
      ];
      setComplaints(initial);
      localStorage.setItem('egy_moe_complaints', JSON.stringify(initial));
    }
  }, []);

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nationalId.length !== 14) {
      alert('الرجاء كتابة الرقم القومي لولي الأمر والمكون من ١٤ رقماً بدقة.');
      return;
    }
    if (phone.length < 11) {
      alert('الرجاء كتابة رقم الهاتف المحمول (١١ رقماً).');
      return;
    }

    const newTicketId = `CMP-${Math.floor(Math.random() * 900000) + 100000}`;
    const newComplaint: ComplaintForm = {
      id: newTicketId,
      name,
      nationalId,
      phone,
      type,
      subject,
      details,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };

    const updated = [newComplaint, ...complaints];
    setComplaints(updated);
    localStorage.setItem('egy_moe_complaints', JSON.stringify(updated));

    setTicketId(newTicketId);
    setSubmitted(true);
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    
    // Search complaints by National ID or ticket ID
    const results = complaints.filter(
      (c) => c.nationalId === searchId || c.id === searchId || c.id.includes(searchId)
    );
    setSearchResult(results);
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'resolved': return 'تم الحل والإفادة';
      case 'in_progress': return 'جاري المراجعة والبحث';
      default: return 'قيد الانتظار';
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'in_progress': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const resetSubmitForm = () => {
    setSubmitted(false);
    setName('');
    setNationalId('');
    setPhone('');
    setSubject('');
    setDetails('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" dir="rtl">
      
      {/* Title */}
      <div className="border-r-4 border-emerald-700 pr-3 mb-8 text-right">
        <h2 className="text-3xl font-bold text-emerald-950">منصة الشكاوى والاستفسارات الحكومية الموحدة</h2>
        <p className="text-sm text-gray-500">نستقبل مقترحاتكم وشكاواكم ونعمل على حلها مع الإدارات والمدارس المختصة لخدمة أفضل</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Register New Complaint Form (Col 7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xl text-right">
          {submitted ? (
            <div className="space-y-6 text-center py-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto flex items-center justify-center text-emerald-800">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-emerald-950">تم تقديم الشكوى بنجاح</h3>
                <p className="text-xs text-gray-500">تم تسجيل الشكوى في المنظومة وإسنادها لقسم المتابعة بالإدارة التعليمية المختصة.</p>
              </div>

              <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100 max-w-sm mx-auto space-y-1.5">
                <span className="text-[10px] text-gray-400 block">كود تتبع الشكوى المباشر</span>
                <strong className="text-2xl font-black font-mono text-emerald-950 tracking-wider select-all">{ticketId}</strong>
                <span className="block text-[9px] text-amber-700">يمكنك استخدام هذا الكود أو رقمك القومي للاستعلام عن الرد بالنموذج الجانبي</span>
              </div>

              <button
                onClick={resetSubmitForm}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-all shadow-sm"
              >
                تقديم شكوى أو مقترح إضافي
              </button>
            </div>
          ) : (
            <form onSubmit={handleComplaintSubmit} className="space-y-5">
              <div className="border-b pb-3 border-gray-100">
                <h3 className="text-lg font-bold text-emerald-950 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-amber-600" />
                  <span>نموذج إرسال شكوى أو مقترح جديد</span>
                </h3>
                <p className="text-xs text-gray-400">يرجى كتابة البيانات بدقة لسرعة الفحص وإشراك الجهات المعنية</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-700">اسم مقدم الطلب / الشاكي</label>
                  <input
                    type="text"
                    placeholder="الاسم الثلاثي أو الرباعي كما هو بالبطاقة"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:outline-none focus:bg-white focus:border-emerald-700"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-700">الرقم القومي لولي الأمر (14 رقماً)</label>
                  <input
                    type="text"
                    maxLength={14}
                    placeholder="290xxxxxxxxxxx"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs font-mono text-left focus:outline-none focus:bg-white focus:border-emerald-700"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-700">رقم الهاتف المحمول للتواصل</label>
                  <input
                    type="tel"
                    maxLength={11}
                    placeholder="01xxxxxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs font-mono text-left focus:outline-none focus:bg-white focus:border-emerald-700"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-700">تصنيف الشكوى</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:outline-none focus:bg-white focus:border-emerald-700"
                  >
                    <option value="technical">فنية (بوابة الخدمات / الدفع الإلكتروني)</option>
                    <option value="financial">مالية (رسوم ومصروفات مدرسية)</option>
                    <option value="educational">تعليمية (مدرسية / تعامل المعلمين والإدارات)</option>
                    <option value="other">أخرى (مقترحات وأفكار تطويرية)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-700">عنوان الموضوع / الشكوى</label>
                <input
                  type="text"
                  placeholder="اكتب عنواناً مختصراً يوضح جوهر الشكوى"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:outline-none focus:bg-white focus:border-emerald-700"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-700">تفاصيل الشكوى بالكامل</label>
                <textarea
                  placeholder="برجاء كتابة تفاصيل المشكلة بدقة مع تحديد اسم المدرسة والإدارة إن وجد، حتى يتسنى للمسؤولين اتخاذ الإجراءات اللازمة"
                  rows={5}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:outline-none focus:bg-white focus:border-emerald-700 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs"
              >
                <Send className="w-4 h-4 text-amber-400" />
                <span>إرسال الشكوى رسمياً</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Track Complaint Status (Col 5) */}
        <div className="lg:col-span-5 space-y-6 text-right">
          
          {/* Tracking Form */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl space-y-5">
            <div className="border-b pb-3 border-gray-100">
              <h3 className="font-bold text-gray-900 text-base">تتبع حالة شكوى سابقة</h3>
              <p className="text-xs text-gray-400">أدخل رقم التتبع أو الرقم القومي للاطلاع على الردود والقرارات</p>
            </div>

            {/* Quick Demo Assist */}
            <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-xs text-emerald-900">
              <span className="font-bold">💡 رقم تتبع تجريبي للردود المعتمدة:</span>
              <p className="font-mono mt-1">كود التتبع: <code className="bg-white px-1.5 py-0.5 rounded border border-emerald-200 select-all font-bold">CMP-821903</code></p>
            </div>

            <form onSubmit={handleLookup} className="space-y-3.5">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-700">كود الشكوى أو الرقم القومي لولي الأمر</label>
                <input
                  type="text"
                  placeholder="مثال: CMP-821903 أو 29004120104567"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs font-mono text-center focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold p-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Search className="w-4 h-4" />
                <span>تتبع حالة الطلب</span>
              </button>
            </form>

            {/* Tracking Results Output */}
            {hasSearched && (
              <div className="border-t border-gray-100 pt-4 space-y-4 animate-fade-in">
                {searchResult.length > 0 ? (
                  searchResult.map((comp) => (
                    <div key={comp.id} className="border border-gray-150 rounded-xl p-4 bg-gray-50/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] bg-emerald-950 text-white font-mono px-2 py-0.5 rounded font-bold">{comp.id}</span>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getStatusClass(comp.status)}`}>
                          {getStatusLabel(comp.status)}
                        </span>
                      </div>
                      
                      <div className="space-y-1 text-xs">
                        <strong className="block text-gray-800 font-bold">{comp.subject}</strong>
                        <span className="block text-[10px] text-gray-400">تاريخ التقديم: {comp.createdAt}</span>
                        <p className="text-gray-600 italic bg-white p-2 rounded-lg border leading-relaxed">{comp.details}</p>
                      </div>

                      {comp.status === 'resolved' && (
                        <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg p-3 text-[11px] leading-relaxed space-y-1">
                          <strong className="block text-emerald-950">💡 رد المتابعة الحكومية بالإدارة:</strong>
                          <p>بمراجعة الأوراق المقدمة بمكتب شؤون الطلاب بالإدارة التعليمية، تم تفعيل قرار الإعفاء بالكامل من الرسوم المدرسية بملف الطالب وتحديث سيستم الفواتير الموحد بنجاح. نشكركم على تواصلكم.</p>
                        </div>
                      )}

                      {comp.status === 'in_progress' && (
                        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-3 text-[11px] leading-relaxed">
                          <strong className="block text-amber-950">⏳ الإجراء الجاري:</strong>
                          <p>تم تحويل المشكلة لفريق الدعم الفني لمركز المعلومات لبحث الخلل في خادم استرجاع الأكواد وسيتم معالجة المشكلة والإفادة عبر رسالة نصية قصيرة على هاتفك المسجل خلال ٢٤ ساعة.</p>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-xs text-gray-400 italic">
                    ❌ عذراً، لم يتم العثور على شكاوى مسجلة بهذا الرقم القومي أو الكود في قاعدة البيانات.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* AI Chatbot Promotion Card */}
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-3xl p-6 shadow-md space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600 animate-pulse" />
              <h4 className="font-bold text-amber-950 text-sm">مساعد الذكاء الاصطناعي الفوري</h4>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              يمكنك الآن التحدث مع المساعد الذكي التفاعلي الجديد للبوابة للحصول على إجابات فورية لأسئلتك الشائعة حول التسجيل، التحويلات، بيان النجاح والمصروفات دون انتظار.
            </p>
            <button
              onClick={() => {
                const fab = document.getElementById('floating-chatbot-fab');
                if (fab) (fab as HTMLButtonElement).click();
              }}
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold p-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>ابدأ محادثة فورية الآن</span>
            </button>
          </div>

          {/* Quick FAQ / Contacts card */}
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-3xl p-6 shadow-md space-y-4">
            <h4 className="font-bold text-white text-base">منظومة الشكاوى الموحدة بمصر</h4>
            <p className="text-xs text-emerald-200 leading-relaxed text-justify">
              تلتزم وزارة التربية والتعليم بالربط مع "منظومة الشكاوى الحكومية الموحدة بمجلس الوزراء" لاستقبال الشكاوى وفحصها إلكترونياً لتبسيط الرد السريع للمواطن وتوطيد ركائز التحول الرقمي.
            </p>
            <div className="border-t border-emerald-800/80 pt-3 flex items-center justify-between text-xs font-semibold text-amber-400">
              <span>الخط الساخن لمنظومة الشكاوى بمصر</span>
              <strong className="font-mono text-white text-sm flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>16528</span>
              </strong>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
