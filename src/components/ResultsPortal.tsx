import React, { useState } from 'react';
import { Search, GraduationCap, Printer, Award, User, RefreshCw, Landmark, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MOCK_STUDENTS, MOCK_RESULTS, GOVERNORATES, generateDynamicResult } from '../mockData';
import { ExamResult } from '../types';

export default function ResultsPortal() {
  const [nationalId, setNationalId] = useState('');
  const [seatNumber, setSeatNumber] = useState('');
  const [level, setLevel] = useState('secondary');
  const [governorate, setGovernorate] = useState('الجيزة');
  const [error, setError] = useState('');
  const [result, setResult] = useState<ExamResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);

    // Basic Validation
    if (!nationalId || nationalId.length !== 14 || !/^\d+$/.test(nationalId)) {
      setError('يرجى إدخال الرقم القومي المكون من 14 رقماً بشكل صحيح.');
      return;
    }

    if (!seatNumber || !/^\d+$/.test(seatNumber)) {
      setError('يرجى إدخال رقم جلوس صالح (أرقام فقط).');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // 1. Search in pre-defined mock students
      const matchedStudent = MOCK_STUDENTS.find(
        (s) => s.nationalId === nationalId && s.educationalLevel === level
      );

      let finalResult: ExamResult;

      if (matchedStudent && MOCK_RESULTS[matchedStudent.code]) {
        // Use defined mock result
        finalResult = MOCK_RESULTS[matchedStudent.code];
      } else {
        // Dynamically generate a consistent and authentic result based on their ID
        finalResult = generateDynamicResult(nationalId, seatNumber, level);
      }

      setResult(finalResult);
      setLoading(false);
    }, 1200);
  };

  const resetSearch = () => {
    setResult(null);
    setNationalId('');
    setSeatNumber('');
    setError('');
  };

  const handlePrint = () => {
    window.print();
  };

  // Helper to get status color classes
  const getSubjectStatusClass = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-emerald-50 text-emerald-800 border-emerald-100';
      case 'very_good': return 'bg-blue-50 text-blue-800 border-blue-100';
      case 'good': return 'bg-indigo-50 text-indigo-800 border-indigo-100';
      case 'pass': return 'bg-amber-50 text-amber-800 border-amber-100';
      default: return 'bg-red-50 text-red-800 border-red-100';
    }
  };

  const getSubjectStatusName = (status: string) => {
    switch (status) {
      case 'excellent': return 'ممتاز (أ)';
      case 'very_good': return 'جيد جداً (ب)';
      case 'good': return 'جيد (ج)';
      case 'pass': return 'مقبول (د)';
      default: return 'دون المستوى (هـ)';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" dir="rtl">
      
      {/* Title */}
      <div className="border-r-4 border-emerald-700 pr-3 mb-8 text-right">
        <h2 className="text-3xl font-bold text-emerald-950">بوابة الاستعلام عن النتائج الفورية</h2>
        <p className="text-sm text-gray-500">استعلم عن نتائج امتحانات الشهادات وصفوف النقل فور اعتمادها رسمياً</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form (only show if result is null) */}
        {!result && (
          <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-gray-100 shadow-md space-y-6 text-right">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-800">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">بيانات الاستعلام</h3>
                <p className="text-xs text-gray-400">أدخل البيانات بدقة للحصول على نتيجتك</p>
              </div>
            </div>

            {/* Quick Demo Assist */}
            <div className="bg-amber-50 border border-amber-100 p-3.5 rounded-xl text-xs text-amber-900 leading-relaxed space-y-2">
              <p className="font-bold">💡 تجربة سريعة للنتائج المخزنة:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>الشهادة الثانوية: الرقم القومي <code className="font-mono bg-white px-1 py-0.5 rounded border border-amber-200">31205120101234</code> وجلوس <code className="font-mono bg-white px-1 py-0.5 rounded border border-amber-200">543210</code></li>
                <li>الشهادة الإعدادية: الرقم القومي <code className="font-mono bg-white px-1 py-0.5 rounded border border-amber-200">31508240205678</code> وجلوس <code className="font-mono bg-white px-1 py-0.5 rounded border border-amber-200">284712</code></li>
              </ul>
              <p className="text-[11px] text-amber-700">يمكنك أيضاً إدخال أي رقم قومي وجلوس آخرين لتوليد شهادة حية متكاملة لعام ٢٠٢٦!</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-3 rounded-lg flex items-start gap-2">
                <AlertTriangle className="w-4.5 h-4.5 text-red-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSearch} className="space-y-4">
              {/* Stage Selection */}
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

              {/* Governorate Selection */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-700">المحافظة التابع لها</label>
                <select
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 focus:border-emerald-700 focus:bg-white rounded-xl p-3 text-sm focus:outline-none text-right transition-all"
                >
                  {GOVERNORATES.map((g, idx) => (
                    <option key={idx} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              {/* National ID Input */}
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

              {/* Seat Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-700">رقم الجلوس</label>
                <input
                  type="text"
                  placeholder="مثال: 543210"
                  value={seatNumber}
                  onChange={(e) => setSeatNumber(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 focus:border-emerald-700 focus:bg-white rounded-xl p-3 text-sm font-mono focus:outline-none text-right transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold p-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm disabled:opacity-75"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>جاري البحث واسترجاع النتيجة...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    <span>عرض النتيجة الآن</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Right Column / Result Display Section */}
        <div className={result ? 'lg:col-span-12 w-full' : 'lg:col-span-8 w-full'}>
          {result ? (
            <div className="space-y-6 text-right animate-fade-in">
              
              {/* Back Button and Print Options */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <button
                  onClick={resetSearch}
                  className="bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 font-bold px-4 py-2 rounded-xl text-xs transition-all flex items-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>استعلام جديد</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <Printer className="w-4 h-4" />
                    <span>طباعة بيان الدرجات</span>
                  </button>
                </div>
              </div>

              {/* The Official Certificate Paper */}
              <div className="bg-white rounded-3xl border-4 border-double border-amber-600/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden print:border-none print:shadow-none" id="certificate">
                
                {/* Diagonal Egyptian Flag Ribbon in Background */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-amber-500/10 via-transparent to-transparent -z-10"></div>
                
                {/* Official Crest Header inside certificate */}
                <div className="flex flex-col sm:flex-row items-center justify-between border-b-2 border-gray-200 pb-6 gap-4">
                  <div className="text-center sm:text-right">
                    <p className="text-sm font-bold text-gray-800">جمهورية مصر العربية</p>
                    <p className="text-xs text-gray-500">وزارة التربية والتعليم والتعليم الفني</p>
                    <p className="text-[10px] text-gray-400">قطاع التعليم العام - إدارة الامتحانات</p>
                  </div>
                  
                  {/* Central Certificate Badge Emblem */}
                  <div className="w-20 h-20 bg-amber-50 rounded-full border border-amber-200 p-2 flex items-center justify-center">
                    <svg className="w-14 h-14 text-amber-600" viewBox="0 0 64 64" fill="currentColor">
                      <path d="M32 4C30 8 28 12 25 15C22 18 18 20 15 22C19 23 23 23 27 21C28 25 28 29 27 33C29 32 31 30 32 28C33 30 35 32 37 33C36 29 36 25 37 21C41 23 45 23 49 22C46 20 42 18 39 15C36 12 34 8 32 4Z" />
                    </svg>
                  </div>

                  <div className="text-center sm:text-left font-mono text-xs text-gray-500">
                    <p>رقم المسلسل: <strong className="text-gray-800">CERT-2026-{(Math.floor(Math.random() * 90000) + 10000)}</strong></p>
                    <p>تاريخ الاعتماد: <strong>١٣ يوليو ٢٠٢٦</strong></p>
                    <span className="inline-block mt-1.5 bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded font-bold">مستند رسمي معتمد</span>
                  </div>
                </div>

                {/* Verification Statement */}
                <div className="my-8 text-center space-y-2">
                  <h3 className="text-2xl font-extrabold text-emerald-950 font-sans tracking-tight">إخطار درجات الطالب بالامتحانات</h3>
                  <p className="text-sm text-gray-500 font-medium">العام الدراسي: {result.academicYear}</p>
                </div>

                {/* Student Info Card */}
                <div className="bg-emerald-950/5 rounded-2xl p-6 border border-emerald-950/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm mb-8">
                  <div className="space-y-1">
                    <span className="block text-xs text-gray-400">اسم الطالب رباعياً:</span>
                    <strong className="block text-gray-900 font-bold">{result.studentName}</strong>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-xs text-gray-400">رقم الجلوس:</span>
                    <strong className="block text-gray-900 font-mono text-base font-bold">{result.seatNumber}</strong>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-xs text-gray-400">المؤسسة / المدرسة:</span>
                    <strong className="block text-gray-900">{result.schoolName}</strong>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-xs text-gray-400">الشهادة / الصف:</span>
                    <strong className="block text-emerald-800 font-bold">{result.levelName}</strong>
                  </div>
                </div>

                {/* Subjects Marks Table */}
                <div className="overflow-x-auto border border-gray-100 rounded-xl">
                  <table className="w-full text-right border-collapse text-sm">
                    <thead>
                      <tr className="bg-emerald-950 text-white font-sans text-xs">
                        <th className="p-3.5 rounded-rt-xl">المادة الدراسية</th>
                        <th className="p-3.5">الدرجة العظمى</th>
                        <th className="p-3.5">درجة النجاح (الصغرى)</th>
                        <th className="p-3.5 text-center">الدرجة التي حصل عليها</th>
                        <th className="p-3.5 text-center rounded-lt-xl">التقدير والتقييم</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {result.subjects.map((sub, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/60 transition-colors">
                          <td className="p-3.5 font-bold text-gray-800">{sub.name}</td>
                          <td className="p-3.5 font-mono text-gray-500">{sub.maxMark}</td>
                          <td className="p-3.5 font-mono text-gray-500">{sub.minMark}</td>
                          <td className="p-3.5 text-center font-mono">
                            <strong className={`text-base font-extrabold ${sub.score < sub.minMark ? 'text-red-600' : 'text-gray-900'}`}>
                              {sub.score}
                            </strong>
                          </td>
                          <td className="p-3.5 text-center">
                            <span className={`inline-block text-xs px-3 py-1 rounded-full border ${getSubjectStatusClass(sub.status)} font-semibold`}>
                              {getSubjectStatusName(sub.status)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Final Total Summary Card */}
                <div className="mt-8 border-t border-gray-200 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  
                  {/* Status Indicator Badge */}
                  <div className="text-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="block text-xs text-gray-400 mb-1">حالة الطالب النهائية</span>
                    {result.status === 'passed' ? (
                      <div className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 font-bold px-4 py-2 rounded-xl text-sm border border-emerald-200">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>ناجح ومنتقل للصف الأعلى</span>
                      </div>
                    ) : result.status === 'has_re_exam' ? (
                      <div className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 font-bold px-4 py-2 rounded-xl text-sm border border-amber-200">
                        <AlertTriangle className="w-4 h-4" />
                        <span>له دور ثان (تظلمات)</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1 bg-red-100 text-red-800 font-bold px-4 py-2 rounded-xl text-sm border border-red-200">
                        <AlertTriangle className="w-4 h-4" />
                        <span>راسب وباق للإعادة</span>
                      </div>
                    )}
                  </div>

                  {/* Marks Total Percent Block */}
                  <div className="text-center p-6 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-2xl shadow-md border-r-4 border-amber-500">
                    <span className="block text-xs text-emerald-300 mb-1">المجموع الكلي والنسبة المئوية</span>
                    <strong className="block text-2xl font-black mb-1">{result.totalScore} / {result.maxTotal}</strong>
                    <span className="inline-block bg-amber-500 text-emerald-950 font-extrabold px-3 py-1 rounded-lg text-sm font-mono tracking-wider">
                      {result.percentage}%
                    </span>
                  </div>

                  {/* Standing / Rankings block */}
                  <div className="text-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="block text-xs text-gray-400 mb-1">الترتيب التقديري</span>
                    <div className="space-y-1">
                      {result.rankSchool && (
                        <p className="text-xs text-gray-700">ترتيب الطالب على المدرسة: <strong className="text-emerald-800 font-mono text-sm">مكرر {result.rankSchool}</strong></p>
                      )}
                      {result.rankGovernorate && (
                        <p className="text-xs text-gray-700">ترتيب الإدارة التعليمية: <strong className="text-amber-800 font-mono text-sm">مكرر {result.rankGovernorate}</strong></p>
                      )}
                    </div>
                  </div>

                </div>

                {/* Stamped Seals & Signatures block for authenticity */}
                <div className="mt-12 pt-8 border-t border-dashed border-gray-200 flex items-center justify-between">
                  <div className="text-center space-y-1">
                    <p className="text-xs text-gray-400">توقيع رئيس الكنترول</p>
                    <div className="w-24 h-8 bg-gray-100 border border-gray-200 rounded mx-auto border-dashed flex items-center justify-center text-[10px] text-gray-400 select-none">
                      سلسلة مائية مؤمنة
                    </div>
                  </div>
                  
                  {/* Digital Stamp Vector */}
                  <div className="relative flex items-center justify-center w-20 h-20 opacity-70">
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-700 animate-spin-slow"></div>
                    <div className="absolute inset-1.5 rounded-full border border-emerald-600 flex flex-col items-center justify-center text-[8px] text-emerald-700 font-bold leading-none text-center">
                      <span>كنترول وزارة</span>
                      <span>التربية والتعليم</span>
                      <span className="text-[6px] font-mono mt-1">APPROVED</span>
                    </div>
                  </div>

                  <div className="text-center space-y-1">
                    <p className="text-xs text-gray-400">خاتم شعار الجمهورية</p>
                    <div className="w-24 h-8 bg-gray-100 border border-gray-200 rounded mx-auto border-dashed flex items-center justify-center text-[10px] text-gray-400 select-none">
                      بوابة رقمية موحدة
                    </div>
                  </div>
                </div>

              </div>

              {/* Disclaimer */}
              <p className="text-center text-xs text-gray-400 leading-relaxed max-w-2xl mx-auto">
                ملاحظة هامة: هذا البيان يعبر عن إخطار درجات استرشادي رقمي مسترجع من قاعدة بيانات مركز المعلومات القومي ولا يعد وثيقة نجاح نهائية مالم يتم استخراج الشهادة المؤمنة الرسمية بباركود مشفر من الإدارة التعليمية التابع لها الطالب.
              </p>

            </div>
          ) : (
            // If result is null, show a beautiful visual placeholder advising them to search
            <div className="bg-white rounded-2xl p-10 border border-gray-100 shadow-sm text-center space-y-4">
              <div className="w-20 h-20 bg-emerald-50 rounded-full mx-auto flex items-center justify-center text-emerald-800">
                <GraduationCap className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950">أهلاً بك في بوابة النتائج الموحدة</h3>
              <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
                قم بإدخال بيانات الطالب في لوحة البحث الجانبية (الرقم القومي للطالب، ورقم الجلوس مع تحديد المرحلة التعليمية) للحصول على بيان درجات فوري وموثق للعام الدراسي الحالي ٢٠٢٥ / ٢٠٢٦.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs text-gray-400 max-w-md mx-auto">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <span className="block font-bold text-gray-700 mb-1">الشهادة الثانوية</span>
                  <span>معتمدة بالكامل</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <span className="block font-bold text-gray-700 mb-1">الشهادة الإعدادية</span>
                  <span>معتمدة بكافة المحافظات</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <span className="block font-bold text-gray-700 mb-1">صفوف النقل</span>
                  <span>متاحة بالرقم القومي</span>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
