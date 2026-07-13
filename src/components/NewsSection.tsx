import React, { useState } from 'react';
import { Calendar, FileText, Share2, Award, ArrowUpRight, Flame, CheckCircle2 } from 'lucide-react';

export default function NewsSection() {
  const [pollVoted, setPollVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const newsItems = [
    {
      id: 1,
      title: 'وزير التربية والتعليم يعتمد الجدول الرسمي لامتحانات الثانوية العامة الدور الأول ٢٠٢٦',
      desc: 'اعتمد معالي الوزير اليوم الجدول التفصيلي لامتحانات شهادة إتمام الدراسة الثانوية العامة، مؤكداً توفير اللجان وتجهيزها بالكامل لمنع الغش الإلكتروني وراحة الطلاب.',
      date: '١٣ يوليو ٢٠٢٦',
      category: 'قرارات وزارية',
      isHot: true,
    },
    {
      id: 2,
      title: 'بدء المرحلة الثانية لتسجيل الرغبات للمدارس الرسمية المتميزة للغات (تجريبي)',
      desc: 'أعلنت الإدارة العامة للتجريبيات عن فتح باب تعديل الرغبات وتسجيل البيانات لأولياء الأمور المتقدمين لمرحلة رياض الأطفال، وذلك عبر البوابة الإلكترونية الموحدة.',
      date: '١٠ يوليو ٢٠٢٦',
      category: 'خدمات التقديم',
      isHot: false,
    },
    {
      id: 3,
      title: 'تنبيه هام بشأن سداد أقساط تأمين أجهزة الحاسب اللوحي (التابلت) لطلاب الأول الثانوي',
      desc: 'تهيب الوزارة بأولياء أمور طلاب الصف الأول الثانوي سرعة سداد القسط السنوي للتأمين بقيمة ١٠٥ جنيهات بمكاتب البريد أو منافذ فوري لتفعيل الضمان المعتمد للأجهزة.',
      date: '٠٨ يوليو ٢٠٢٦',
      category: 'سداد مصروفات',
      isHot: false,
    },
  ];

  const circularDecrees = [
    { number: 'كتاب دوري رقم ٤ لسنة ٢٠٢٦', title: 'بشأن ضوابط انتقال الطلاب بين المدارس في العام الدراسي الجديد.', date: '٠٥ يوليو ٢٠٢٦' },
    { number: 'قرار وزاري رقم ١٩٢', title: 'بشأن تحديد الرسوم والغرامات والاشتراكات ومقابل الخدمات المدرسية.', date: '٢٨ يونيو ٢٠٢٦' },
    { number: 'منشور عام رقم ١٢', title: 'بشأن خطة تدريب معلمي الصفوف العليا على الاستراتيجيات الحديثة.', date: '١٥ يونيو ٢٠٢٦' },
  ];

  const pollOptions = [
    { text: 'ممتازة ويسرت الإجراءات كثيراً', votes: '٦٢٪' },
    { text: 'جيدة جداً ولكن نطمح للمزيد', votes: '٢٤٪' },
    { text: 'مقبولة وتحتاج لبعض التسهيلات', votes: '١٠٪' },
    { text: 'صعبة الاستخدام وأفضل الذهاب للإدارة', votes: '٤٪' }
  ];

  const handleVote = (idx: number) => {
    setSelectedOption(idx);
    setPollVoted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans" dir="rtl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Main News Area - Col 8 (Bento block) */}
        <div className="lg:col-span-8 space-y-6 text-right flex flex-col">
          <div className="border-r-4 border-emerald-700 pr-3 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-emerald-950">المركز الإعلامي والقرارات</h2>
              <p className="text-xs text-gray-500">آخر الأخبار والإعلانات الرسمية الصادرة عن الوزارة</p>
            </div>
            <span className="hidden sm:inline-block text-[10px] bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full font-bold">
              محدث دورياً
            </span>
          </div>
 
          <div className="space-y-6 flex-1">
            {newsItems.map((news) => (
              <div
                key={news.id}
                className="bg-white rounded-3xl p-6 border border-emerald-100/60 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group"
              >
                {news.isHot && (
                  <div className="absolute top-0 right-0 bg-[#C11B17] text-white text-[10px] font-bold px-4 py-1.5 flex items-center gap-1 rounded-bl-2xl">
                    <Flame className="w-3.5 h-3.5 fill-white animate-pulse" />
                    <span>هام جداً</span>
                  </div>
                )}
 
                <div className="flex items-center gap-2 text-xs text-emerald-800 mb-3">
                  <span className="bg-emerald-50 px-2.5 py-1 rounded-lg font-bold text-[10px]">{news.category}</span>
                  <span className="text-gray-300">•</span>
                  <span className="flex items-center gap-1 text-gray-400 font-mono text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    {news.date}
                  </span>
                </div>
 
                <h3 className="text-lg font-bold text-emerald-950 group-hover:text-emerald-800 transition-colors leading-snug mb-2">
                  {news.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed text-justify mb-4">
                  {news.desc}
                </p>
 
                <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-xs">
                  <button className="text-emerald-800 font-bold hover:text-emerald-950 flex items-center gap-1 group-hover:underline">
                    <span>قراءة البيان الكامل</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <button className="text-gray-400 hover:text-emerald-800 transition-colors flex items-center gap-1">
                    <Share2 className="w-4 h-4" />
                    <span>مشاركة الخبر</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
 
        {/* Sidebar Announcements and Poll - Col 4 (Bento block) */}
        <div className="lg:col-span-4 space-y-6 text-right flex flex-col justify-start">
          
          {/* Books and Circulars Panel */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4 flex flex-col">
            <h3 className="text-lg font-bold text-emerald-950 border-b pb-3 border-gray-100 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-500" />
              <span>الكتب الدورية والمنشورات</span>
            </h3>
 
            <div className="space-y-4 flex-1">
              {circularDecrees.map((dec, idx) => (
                <div key={idx} className="group p-3 hover:bg-emerald-50/20 rounded-2xl transition-all border border-transparent hover:border-emerald-100/50">
                  <span className="block text-xs font-bold text-amber-700 font-mono mb-1">{dec.number}</span>
                  <h4 className="text-sm font-semibold text-gray-800 group-hover:text-emerald-950 transition-colors mb-2 leading-snug">
                    {dec.title}
                  </h4>
                  <div className="flex items-center justify-between text-[11px] text-gray-400">
                    <span>تاريخ النشر: {dec.date}</span>
                    <span className="text-emerald-800 font-bold group-hover:underline cursor-pointer">تحميل PDF</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
 
          {/* Interactive Citizen Poll */}
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-3xl p-6 shadow-md space-y-4 relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <h3 className="text-lg font-bold text-white flex items-center gap-2 relative z-10">
              <Award className="w-5 h-5 text-amber-400" />
              <span>استطلاع رأي المواطنين</span>
            </h3>
            
            <p className="text-xs text-emerald-200 leading-relaxed relative z-10">
              رأيك يهمنا في تحسين وتطوير الخدمات الرقمية وتيسير المعاملات الحكومية لأولياء الأمور.
            </p>
 
            <div className="border-t border-emerald-800/60 my-2 pt-2 relative z-10">
              <p className="text-sm font-bold mb-3">ما هو تقييمك لمنصة سداد المصروفات والنتائج الجديدة؟</p>
              
              {!pollVoted ? (
                <div className="space-y-2">
                  {pollOptions.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleVote(idx)}
                      className="w-full text-right bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400 text-xs text-emerald-50 p-2.5 rounded-xl transition-all font-medium"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 animate-fade-in">
                  <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold mb-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    <span>نشكرك على مشاركتك الفعالة!</span>
                  </div>
                  {pollOptions.map((opt, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>{opt.text}</span>
                        <span className="text-amber-400 font-mono">{opt.votes}</span>
                      </div>
                      <div className="w-full bg-emerald-950/60 h-2 rounded-full overflow-hidden border border-white/5">
                        <div
                          className={`h-full ${selectedOption === idx ? 'bg-amber-400' : 'bg-emerald-500'}`}
                          style={{ width: opt.votes.replace('٪', '%') }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
 
        </div>
 
      </div>
    </div>
  );
}
