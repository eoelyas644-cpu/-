import React from 'react';
import { Search, GraduationCap, School, BookOpen, CreditCard, ChevronLeft, Calendar, FileText, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  const stats = [
    { label: 'إجمالي الطلاب المقيدين', count: '٢٥.٦ مليون', sub: 'طالب وطالبة بجميع المراحل', icon: GraduationCap, color: 'bg-emerald-500/10 text-emerald-700' },
    { label: 'المدارس والمعاهد التعليمية', count: '٦٠,٢٢٥', sub: 'مدرسة في ٢٧ محافظة', icon: School, color: 'bg-amber-500/10 text-amber-700' },
    { label: 'المعلمون وأعضاء هيئة التدريس', count: '١.٢ مليون', sub: 'معلم متميز وموجه تربوي', icon: BookOpen, color: 'bg-blue-500/10 text-blue-700' },
  ];

  const quickServices = [
    {
      title: 'بوابة نتائج الامتحانات',
      desc: 'احصل على شهادات صفوف النقل، الإعدادية، والثانوية العامة برقم الجلوس والرقم القومي.',
      badge: 'النتائج معتمدة',
      tab: 'results',
      icon: GraduationCap,
      color: 'border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50/40 bg-white'
    },
    {
      title: 'المنصة التعليمية التفاعلية',
      desc: 'دروس مرئية ومذكرات رقمية واختبارات تفاعلية فورية مخصصة للطلاب والمعلمين.',
      badge: 'شروحات واختبارات',
      tab: 'academy',
      icon: BookOpen,
      color: 'border-purple-100 hover:border-purple-300 hover:bg-purple-50/40 bg-white'
    },
    {
      title: 'سداد المصروفات المدرسية',
      desc: 'تسجيل وسداد الرسوم المدرسية لجميع المراحل ببطاقات ميزة، فيزا، أو كود فوري بشكل فوري وآمن.',
      badge: 'دفع إلكتروني آمن',
      tab: 'payments',
      icon: CreditCard,
      color: 'border-amber-100 hover:border-amber-300 hover:bg-amber-50/40 bg-white'
    },
    {
      title: 'الخدمات الإلكترونية والشكاوى',
      desc: 'تسجيل رغبات رياض الأطفال والتحويل بين المدارس وتحديث البيانات وتقديم الشكاوى مع التتبع.',
      badge: 'مفتوح الآن',
      tab: 'services',
      icon: FileText,
      color: 'border-blue-100 hover:border-blue-300 hover:bg-blue-50/40 bg-white'
    }
  ];

  return (
    <div className="relative overflow-hidden bg-[#F8F9FA] pb-12 font-sans" dir="rtl">
      
      {/* Decorative background vectors representing Egyptian cultural geometry or abstract grids */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl -translate-y-12 translate-x-12 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl translate-y-12 -translate-x-12 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 relative">
        
        {/* Top Bento Row: 12-Column Grid for Welcome Banner and National Crest */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Welcome Card (col-span-8) */}
          <div className="lg:col-span-8 bg-gradient-to-l from-emerald-800 to-emerald-600 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col justify-center shadow-sm hover:shadow-md transition-all duration-300 min-h-[320px]">
            {/* Background design pattern */}
            <div className="absolute -left-10 -bottom-10 opacity-10 pointer-events-none">
              <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.496 2.132a1 1 0 00-.992 0l-7 4A1 1 0 003 8v7a1 1 0 100 2h14a1 1 0 100-2V8a1 1 0 00-.504-.868l-7-4zM11 13a1 1 0 11-2 0 1 1 0 012 0zm1-5a1 1 0 10-2 0v3a1 1 0 102 0V8z" clipRule="evenodd" />
              </svg>
            </div>

            <div className="relative z-10 space-y-5">
              {/* Live Status Tag */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-emerald-50 border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold">
                <span className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-pulse"></span>
                <span>بوابة الخدمات الموحدة للعام الدراسي ٢٠٢٥ / ٢٠٢٦ مفعّلة بالكامل</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black mb-2 leading-tight">
                بوابة الخدمات الإلكترونية الموحدة <br />
                <span className="text-amber-300 mt-1 block text-2xl sm:text-3xl font-bold">لوزارة التربية والتعليم والتعليم الفني</span>
              </h2>

              <p className="text-sm sm:text-base text-emerald-50 opacity-90 max-w-2xl leading-relaxed">
                أهلاً بكم في البوابة الخدمية الإلكترونية لجمهورية مصر العربية. نوفر لأبنائنا الطلاب وأولياء الأمور الكرام نافذة رقمية متكاملة لاستخراج النتائج، سداد المصروفات، والتقدم للمراحل التعليمية بكل سهولة وأمان.
              </p>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setActiveTab('results')}
                  className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 group text-sm"
                >
                  <span>الاستعلام عن النتائج الفورية</span>
                  <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                </button>

                <button
                  onClick={() => setActiveTab('payments')}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl border border-white/30 backdrop-blur-sm transition-all duration-200 flex items-center gap-2 text-sm"
                >
                  <span>سداد المصروفات الدراسية</span>
                  <CreditCard className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          </div>

          {/* National Crest Card (col-span-4) */}
          <div className="lg:col-span-4 bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[320px]">
            {/* Flag diagonal ribbons representing Egypt colors */}
            <div className="absolute top-0 inset-x-0 h-1.5 flex">
              <div className="flex-1 bg-[#C11B17]"></div>
              <div className="flex-1 bg-white"></div>
              <div className="flex-1 bg-black"></div>
            </div>

            {/* Saladin eagle overlay in gold watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
              <svg className="w-64 h-64" viewBox="0 0 64 64" fill="currentColor">
                <path d="M32 4C30 8 28 12 25 15C22 18 18 20 15 22C19 23 23 23 27 21C28 25 28 29 27 33C29 32 31 30 32 28C33 30 35 32 37 33C36 29 36 25 37 21C41 23 45 23 49 22C46 20 42 18 39 15C36 12 34 8 32 4Z" />
              </svg>
            </div>

            <div className="my-auto space-y-4 relative z-10 w-full flex flex-col items-center">
              <div className="w-20 h-20 bg-amber-50 rounded-full border border-amber-200 mx-auto flex items-center justify-center shadow-inner relative">
                <span className="text-3xl">🇪🇬</span>
                <div className="absolute inset-0 rounded-full border border-dashed border-amber-400 animate-spin-slow opacity-40"></div>
              </div>
              
              <div>
                <h3 className="text-lg font-extrabold text-emerald-950">بوابة مصر للتعليم</h3>
                <p className="text-xs text-emerald-600 font-medium italic mt-0.5">جمهورية مصر العربية</p>
              </div>

              <p className="text-xs text-gray-500 leading-relaxed px-4">
                "تعليم مصري متميز يبني الشخصية، ويرسم المستقبل ويدعم الابتكار والتحول الرقمي الموحد"
              </p>
              
              <div className="inline-block bg-emerald-50 text-emerald-800 font-bold px-4 py-1.5 rounded-full text-[11px] border border-emerald-100">
                الإصدار المطور ٢٠٢٦
              </div>
            </div>

            {/* General calendar indicators */}
            <div className="w-full pt-4 border-t border-gray-100 flex items-center justify-center gap-4 text-[10px] text-gray-400">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                التقويم الدراسي: متاح
              </span>
              <span className="flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-amber-500" />
                القرارات الوزارية: محدثة
              </span>
            </div>
          </div>

        </div>

        {/* Middle Bento Row: Statistical Cards Section */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-emerald-50/50 shadow-sm flex items-center gap-4 text-right transition-all duration-300 hover:shadow-md">
              <div className={`p-4 rounded-2xl ${stat.color} shrink-0`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <span className="block text-xs font-semibold text-gray-400">{stat.label}</span>
                <strong className="block text-2xl font-bold text-emerald-950 tracking-tight">{stat.count}</strong>
                <span className="block text-xs text-gray-500">{stat.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bento Row: Highlighted Direct Links / Service Cards */}
        <div className="mt-8 space-y-6 text-right">
          <div className="border-r-4 border-amber-400 pr-3">
            <h2 className="text-xl font-bold text-emerald-950">الخدمات الأكثر طلباً</h2>
            <p className="text-xs text-gray-500">اختر الخدمة المطلوبة للانتقال مباشرة للقسم المختص</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickServices.map((srv, idx) => {
              // Custom Bento box styling based on srv.tab to match the Bento theme perfectly
              const isPayments = srv.tab === 'payments';
              const isResults = srv.tab === 'results';
              const isAcademy = srv.tab === 'academy';
              
              let bentoStyle = "";
              if (isPayments) {
                bentoStyle = "bg-[#FEE440]/10 border border-yellow-200 text-amber-950 hover:bg-[#FEE440]/15";
              } else if (isResults) {
                bentoStyle = "bg-white border border-emerald-100 text-emerald-950 hover:border-emerald-300 hover:bg-emerald-50/30";
              } else if (isAcademy) {
                bentoStyle = "bg-purple-50/20 border border-purple-100 text-purple-950 hover:border-purple-300 hover:bg-purple-50/40";
              } else {
                bentoStyle = "bg-white border border-blue-100 text-blue-950 hover:border-blue-300 hover:bg-blue-50/30";
              }

              return (
                <div
                  key={idx}
                  onClick={() => setActiveTab(srv.tab)}
                  className={`group rounded-3xl p-6 border transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-1 flex flex-col justify-between ${bentoStyle}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-2xl shrink-0 transition-all ${
                        isPayments ? 'bg-amber-400/20 text-amber-900 group-hover:bg-amber-400 group-hover:text-amber-950' :
                        isResults ? 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white' :
                        isAcademy ? 'bg-purple-50 text-purple-700 group-hover:bg-purple-700 group-hover:text-white' :
                        'bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white'
                      }`}>
                        <srv.icon className="w-6 h-6" />
                      </div>
                      
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${
                        isPayments ? 'bg-amber-400 text-amber-950' :
                        isResults ? 'bg-emerald-50 text-emerald-700' :
                        isAcademy ? 'bg-purple-100 text-purple-800' :
                        'bg-blue-50 text-blue-700'
                      }`}>
                        {srv.badge}
                      </span>
                    </div>
                    
                    <div>
                      <h3 className={`text-lg font-bold mb-1.5 transition-colors ${
                        isPayments ? 'text-amber-950' : 
                        isAcademy ? 'text-purple-950 font-bold' : 'text-emerald-950'
                      }`}>
                        {srv.title}
                      </h3>
                      <p className="text-xs text-gray-500 leading-relaxed">{srv.desc}</p>
                    </div>
                  </div>
                  
                  <div className={`pt-6 mt-4 border-t flex items-center justify-between text-xs font-bold ${
                    isPayments ? 'border-amber-200/50 text-amber-900' : 
                    isAcademy ? 'border-purple-100 text-purple-850' : 'border-gray-100 text-emerald-800'
                  }`}>
                    <span>ابدأ الخدمة الآن</span>
                    <ArrowLeft className="w-4 h-4 transform transition-transform group-hover:-translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
