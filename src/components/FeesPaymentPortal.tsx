import React, { useState, useEffect } from 'react';
import { Search, CreditCard, ShieldCheck, Printer, RefreshCw, AlertTriangle, CheckCircle2, QrCode, BookmarkCheck, Landmark } from 'lucide-react';
import { MOCK_STUDENTS, MOCK_INVOICES, generateDynamicInvoice } from '../mockData';
import { ExpenseInvoice } from '../types';

export default function FeesPaymentPortal() {
  const [nationalId, setNationalId] = useState('');
  const [level, setLevel] = useState('secondary');
  const [invoice, setInvoice] = useState<ExpenseInvoice | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Payment Form States
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'fawry'>('card');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paying, setPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [generatedFawryCode, setGeneratedFawryCode] = useState('');

  // Local storage cache to persist payment status during the session
  const [persistedInvoices, setPersistedInvoices] = useState<ExpenseInvoice[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('egy_moe_invoices');
    if (saved) {
      setPersistedInvoices(JSON.parse(saved));
    } else {
      setPersistedInvoices(MOCK_INVOICES);
      localStorage.setItem('egy_moe_invoices', JSON.stringify(MOCK_INVOICES));
    }
  }, []);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInvoice(null);
    setPaymentSuccess(false);
    setGeneratedFawryCode('');

    if (!nationalId || nationalId.length !== 14 || !/^\d+$/.test(nationalId)) {
      setError('يرجى إدخال الرقم القومي المكون من 14 رقماً للاستعلام.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Search in persisted cache
      let found = persistedInvoices.find(inv => inv.nationalId === nationalId);
      
      if (!found) {
        // Find if student details exist, otherwise generate dynamically
        const stud = MOCK_STUDENTS.find(s => s.nationalId === nationalId && s.educationalLevel === level);
        if (stud) {
          // If student exists but no invoice in cache, generate one
          found = generateDynamicInvoice(nationalId, level);
          found.studentName = stud.name;
          found.studentCode = stud.code;
          found.schoolName = stud.school;
          found.gradeName = stud.grade;
        } else {
          // Dynamic generation
          found = generateDynamicInvoice(nationalId, level);
        }
        
        // Add to cached invoices
        const updated = [...persistedInvoices, found];
        setPersistedInvoices(updated);
        localStorage.setItem('egy_moe_invoices', JSON.stringify(updated));
      }

      setInvoice(found);
      setLoading(false);
    }, 1000);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoice) return;

    if (paymentMethod === 'card') {
      if (!cardName || cardNumber.length < 16 || cardExpiry.length < 5 || cardCvv.length < 3) {
        alert('برجاء استكمال كافة بيانات بطاقة الدفع بشكل صحيح.');
        return;
      }
    }

    setPaying(true);

    setTimeout(() => {
      const transactionId = `FWR-${Math.floor(Math.random() * 900000000) + 100000000}`;
      const updatedInvoice: ExpenseInvoice = {
        ...invoice,
        paidAmount: invoice.totalAmount,
        remainingAmount: 0,
        paymentStatus: 'paid',
        paymentDate: new Date().toISOString().split('T')[0],
        transactionId,
        paymentMethod: paymentMethod === 'card' ? 'بطاقة ميزة / ائتمان مصرفي' : 'كود دفع فوري الموحد'
      };

      // Save in cache
      const updatedList = persistedInvoices.map(inv => 
        inv.invoiceId === invoice.invoiceId ? updatedInvoice : inv
      );
      setPersistedInvoices(updatedList);
      localStorage.setItem('egy_moe_invoices', JSON.stringify(updatedList));

      setInvoice(updatedInvoice);
      setPaying(false);
      setPaymentSuccess(true);
    }, 1500);
  };

  const generateFawryNumber = () => {
    const code = Math.floor(Math.random() * 9000000000) + 1000000000;
    setGeneratedFawryCode(code.toString());
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const resetForm = () => {
    setInvoice(null);
    setNationalId('');
    setPaymentSuccess(false);
    setCardName('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setError('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" dir="rtl">
      
      {/* Title */}
      <div className="border-r-4 border-amber-500 pr-3 mb-8 text-right">
        <h2 className="text-3xl font-bold text-emerald-950">نظام سداد الرسوم والمصروفات المدرسية</h2>
        <p className="text-sm text-gray-500">سدد الرسوم الدراسية واشتراكات التابلت والأنشطة إلكترونياً وبطريقة آمنة تماماً</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Step 1: Lookup Form Column */}
        {!invoice && (
          <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-gray-100 shadow-md space-y-6 text-right">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-700">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">البحث عن مستحقات طالب</h3>
                <p className="text-xs text-gray-400">أدخل الرقم القومي للاطلاع على الفواتير</p>
              </div>
            </div>

            {/* Demo Helper */}
            <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl text-xs text-emerald-900 leading-relaxed space-y-1.5">
              <p className="font-bold text-emerald-950">📌 أرقام قومية سريعة للتجربة:</p>
              <ul className="space-y-1 list-disc list-inside font-mono">
                <li><code className="bg-white px-1 py-0.5 rounded border border-emerald-200">31205120101234</code> (غير مدفوعة)</li>
                <li><code className="bg-white px-1 py-0.5 rounded border border-emerald-200">31508240205678</code> (مدفوعة مسبقاً)</li>
              </ul>
              <p className="text-[11px] text-emerald-700">أو أدخل رقمك القومي لتوليد فاتورة خاصة بك فورا!</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-3 rounded-lg flex items-start gap-2">
                <AlertTriangle className="w-4.5 h-4.5 text-red-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLookup} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-700">المرحلة الدراسية</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 focus:border-emerald-700 focus:bg-white rounded-xl p-3 text-sm focus:outline-none text-right transition-all"
                >
                  <option value="secondary">المرحلة الثانوية</option>
                  <option value="preparatory">المرحلة الإعدادية</option>
                  <option value="primary">المرحلة الابتدائية</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-700">الرقم القومي للطالب (14 رقماً)</label>
                <input
                  type="text"
                  maxLength={14}
                  placeholder="مثال: 31205120101234"
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 focus:border-emerald-700 focus:bg-white rounded-xl p-3 text-sm font-mono focus:outline-none text-right transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold p-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>جاري جلب الفاتورة...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    <span>الاستعلام وعرض الرسوم</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Invoice and Payment Form Display */}
        {invoice && (
          <div className="lg:col-span-12 w-full space-y-6 text-right animate-fade-in">
            
            {/* Top Toolbar */}
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <button
                onClick={resetForm}
                className="bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 font-bold px-4 py-2 rounded-xl text-xs transition-all flex items-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4" />
                <span>بحث عن طالب آخر</span>
              </button>
              <div className="text-xs text-gray-500 font-bold">
                كود الفاتورة: <code className="font-mono bg-white px-2 py-1 rounded border">{invoice.invoiceId}</code>
              </div>
            </div>

            {/* Split screen: Invoice card vs payment card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Invoice breakdown - Col 7 */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden" id="invoice-details">
                
                {/* Visual Status Banner */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                  <div>
                    <span className="text-xs text-gray-400">إيصال الاستحقاقات السنوية للعام</span>
                    <h3 className="text-lg font-extrabold text-emerald-950 font-sans">{invoice.year}</h3>
                  </div>
                  
                  {invoice.paymentStatus === 'paid' ? (
                    <span className="bg-emerald-100 text-emerald-800 font-bold text-xs px-3.5 py-1.5 rounded-full border border-emerald-200 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>مسددة بالكامل</span>
                    </span>
                  ) : invoice.paymentStatus === 'partial' ? (
                    <span className="bg-amber-100 text-amber-800 font-bold text-xs px-3.5 py-1.5 rounded-full border border-amber-200 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" />
                      <span>مسددة جزئياً</span>
                    </span>
                  ) : (
                    <span className="bg-red-100 text-red-800 font-bold text-xs px-3.5 py-1.5 rounded-full border border-red-200 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" />
                      <span>غير مسددة</span>
                    </span>
                  )}
                </div>

                {/* Student Mini ID block */}
                <div className="bg-gray-50 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-gray-400 block mb-0.5">اسم الطالب:</span>
                    <strong className="text-gray-800 font-bold text-sm">{invoice.studentName}</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">كود الطالب التعليمي:</span>
                    <strong className="text-gray-800 font-mono text-sm">{invoice.studentCode}</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">المدرسة الحالية:</span>
                    <strong className="text-gray-800">{invoice.schoolName}</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">الصف والمرحلة:</span>
                    <strong className="text-gray-800">{invoice.gradeName}</strong>
                  </div>
                </div>

                {/* Items list */}
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-emerald-950">تفاصيل بنود الرسوم والمستحقات:</h4>
                  <div className="border border-gray-100 rounded-xl divide-y divide-gray-100 overflow-hidden text-xs">
                    {invoice.items.map((item, index) => (
                      <div key={index} className="flex justify-between p-3.5 bg-white hover:bg-gray-50/50 transition-colors">
                        <span className="text-gray-700 font-medium">{item.description}</span>
                        <strong className="font-mono text-emerald-900 text-sm">{item.amount.toFixed(2)} ج.م</strong>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total box */}
                <div className="bg-emerald-950 text-white rounded-2xl p-5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-emerald-300 block">الإجمالي المستحق المطلوب سداده</span>
                    <strong className="text-2xl font-black font-mono">{invoice.totalAmount.toFixed(2)} <span className="text-sm font-sans">جنيه مصري</span></strong>
                  </div>
                  {invoice.paymentStatus !== 'paid' && (
                    <div className="text-left">
                      <span className="text-[10px] text-amber-400 block">المبلغ المتبقي</span>
                      <strong className="text-lg font-bold font-mono text-amber-300">{invoice.remainingAmount.toFixed(2)} ج.م</strong>
                    </div>
                  )}
                </div>

                {/* Safe digital stamps watermark */}
                <div className="flex items-center justify-between pt-6 border-t border-dashed border-gray-100">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>نظام تحصيل وزارة المالية الموحد</span>
                  </div>
                  <div className="text-[10px] text-gray-300">
                    بتاريخ الاستعلام: {new Date().toLocaleDateString('ar-EG')}
                  </div>
                </div>

              </div>

              {/* Payment Section - Col 5 */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* If invoice is unpaid, show Payment Gateway UI */}
                {invoice.paymentStatus !== 'paid' && !paymentSuccess ? (
                  <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl space-y-6">
                    <div className="border-b pb-3 border-gray-100">
                      <h3 className="font-bold text-gray-900 text-base">بوابة الدفع الإلكتروني الآمنة</h3>
                      <p className="text-xs text-gray-400">اختر وسيلة الدفع المناسبة لإتمام المعاملة فورا</p>
                    </div>

                    {/* Method Tabs */}
                    <div className="grid grid-cols-2 gap-2 bg-gray-50 p-1.5 rounded-xl border">
                      <button
                        onClick={() => { setPaymentMethod('card'); setGeneratedFawryCode(''); }}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${
                          paymentMethod === 'card'
                            ? 'bg-emerald-800 text-white shadow-sm'
                            : 'text-gray-500 hover:text-gray-800'
                        }`}
                      >
                        بطاقة دفع (ميزة / فيزا)
                      </button>
                      <button
                        onClick={() => { setPaymentMethod('fawry'); generateFawryNumber(); }}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${
                          paymentMethod === 'fawry'
                            ? 'bg-emerald-800 text-white shadow-sm'
                            : 'text-gray-500 hover:text-gray-800'
                        }`}
                      >
                        سداد بكود فوري (Fawry)
                      </button>
                    </div>

                    {/* Visa / Master / Meeza form */}
                    {paymentMethod === 'card' ? (
                      <form onSubmit={handlePaymentSubmit} className="space-y-4 text-right">
                        
                        <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-[11px] text-amber-800 leading-normal">
                          ⚠️ <strong>تنويه محاكاة آمنة:</strong> هذه البوابة عبارة عن نموذج محاكاة رسمي تفاعلي. لا تقم بإدخال تفاصيل بطاقاتك المصرفية الحقيقية؛ يمكنك إدخال أي أرقام عشوائية لاختبار دورة السداد وتوليد الإيصال بنجاح.
                        </div>

                        {/* Name on Card */}
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-gray-700">اسم صاحب البطاقة</label>
                          <input
                            type="text"
                            placeholder="الاسم كما هو مكتوب على البطاقة"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:outline-none focus:bg-white focus:border-emerald-700"
                            required
                          />
                        </div>

                        {/* Card Number */}
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-gray-700">رقم البطاقة (16 رقماً)</label>
                          <input
                            type="text"
                            maxLength={16}
                            placeholder="4000 1234 5678 9010"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-left font-mono focus:outline-none focus:bg-white focus:border-emerald-700"
                            required
                          />
                        </div>

                        {/* Expiry and CVV */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="block text-xs font-bold text-gray-700">تاريخ الانتهاء</label>
                            <input
                              type="text"
                              maxLength={5}
                              placeholder="MM/YY"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-center font-mono focus:outline-none focus:bg-white focus:border-emerald-700"
                              required
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-xs font-bold text-gray-700">الرمز السري (CVV)</label>
                            <input
                              type="password"
                              maxLength={3}
                              placeholder="123"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-center font-mono focus:outline-none focus:bg-white focus:border-emerald-700"
                              required
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={paying}
                          className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold p-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs"
                        >
                          {paying ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              <span>جاري معالجة وتأمين الدفع المصرفي...</span>
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="w-4.5 h-4.5 text-amber-400" />
                              <span>سداد الرسوم الآن ({invoice.remainingAmount.toFixed(2)} ج.م)</span>
                            </>
                          )}
                        </button>
                      </form>
                    ) : (
                      // Fawry payment method UI
                      <div className="space-y-4 text-right">
                        <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl text-xs text-amber-900 space-y-2.5">
                          <p className="font-bold text-amber-950">📟 كود التحصيل الموحد لخدمات فوري:</p>
                          <p className="text-gray-600 leading-relaxed">
                            توجه لأي منفذ تاجر فوري أو استخدم تطبيق Fawry Pay واستخدم كود الخدمة الموحد للتعليم الحكومي <code className="font-mono bg-white px-1.5 py-0.5 rounded font-bold border border-amber-300">666</code> ثم أدخل كود الدفع التالي الخاص بالطالب:
                          </p>
                          
                          <div className="bg-white rounded-xl p-4 border text-center space-y-1">
                            <span className="text-[10px] text-gray-400 block">كود سداد الطالب المباشر</span>
                            <strong className="text-2xl font-black font-mono text-emerald-950 tracking-wider select-all">{generatedFawryCode}</strong>
                          </div>

                          <p className="text-[10px] text-amber-700">تنبيه: الكود صالح لمدة ٢٤ ساعة للتجربة. يمكنك النقر على زر السداد بالأسفل لمشابهة الدفع التلقائي عبر ماكينة التاجر فورا!</p>
                        </div>

                        <button
                          onClick={handlePaymentSubmit}
                          disabled={paying}
                          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold p-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs"
                        >
                          {paying ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              <span>جاري محاكاة سداد ماكينة التاجر...</span>
                            </>
                          ) : (
                            <>
                              <BookmarkCheck className="w-4.5 h-4.5" />
                              <span>محاكاة دفع كود فوري بنجاح</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    <div className="border-t border-gray-100 pt-4 text-center">
                      <span className="text-[10px] text-gray-400 block">جميع العمليات تخضع لبوابة الدفع السيادية التابعة لوزارة المالية المصرية</span>
                    </div>

                  </div>
                ) : (
                  // Paid State: Show the majestic printable invoice receipt!
                  <div className="bg-white rounded-3xl border-4 border-double border-emerald-600/35 p-6 shadow-xl space-y-6 text-right animate-fade-in" id="receipt">
                    
                    <div className="text-center space-y-1.5">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full mx-auto flex items-center justify-center text-emerald-800">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h3 className="font-extrabold text-emerald-950 text-base">إيصال سداد رسوم دراسية إلكتروني</h3>
                      <span className="text-[11px] bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-full font-bold border border-emerald-200 inline-block">عملية ناجحة وموثقة</span>
                    </div>

                    <div className="border-y border-dashed border-gray-200 py-4 space-y-2.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-400">اسم الطالب:</span>
                        <strong className="text-gray-800 font-bold">{invoice.studentName}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">الرقم القومي:</span>
                        <strong className="text-gray-800 font-mono">{invoice.nationalId}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">وسيلة السداد:</span>
                        <strong className="text-gray-800">{invoice.paymentMethod || 'بطاقة دفع ميزة'}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">رقم مرجع المعاملة:</span>
                        <strong className="text-emerald-800 font-mono font-bold select-all">{invoice.transactionId || 'FWR-982173091'}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">تاريخ المعاملة:</span>
                        <strong className="text-gray-800 font-mono">{invoice.paymentDate || new Date().toISOString().split('T')[0]}</strong>
                      </div>
                    </div>

                    {/* Paid breakdown total */}
                    <div className="bg-emerald-50 rounded-xl p-4 text-center">
                      <span className="text-[10px] text-emerald-700 block mb-0.5">المبلغ الذي تم سداده وتأكيده</span>
                      <strong className="text-2xl font-black font-mono text-emerald-950">{invoice.totalAmount.toFixed(2)} ج.م</strong>
                    </div>

                    {/* Barcode and QR code display representing real administration receipt */}
                    <div className="flex items-center justify-between gap-4 pt-2">
                      <div className="space-y-1">
                        <span className="block text-[9px] text-gray-400">باركود التحقق الرقمي</span>
                        <div className="bg-gray-900 text-white font-mono h-8 px-2 rounded flex items-center justify-center tracking-widest text-[9px] select-none">
                          |||||||||||||||| {invoice.studentCode} |||||||
                        </div>
                      </div>
                      
                      <div className="space-y-1 flex flex-col items-end">
                        <span className="text-[9px] text-gray-400">رمز الاستجابة السريع QR</span>
                        <div className="p-1.5 bg-gray-50 border border-gray-200 rounded-lg">
                          <QrCode className="w-10 h-10 text-gray-800" />
                        </div>
                      </div>
                    </div>

                    {/* Print receipt CTA */}
                    <div className="pt-2">
                      <button
                        onClick={handlePrintReceipt}
                        className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold p-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm"
                      >
                        <Printer className="w-4 h-4" />
                        <span>طباعة إيصال السداد المالي</span>
                      </button>
                    </div>

                  </div>
                )}

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
