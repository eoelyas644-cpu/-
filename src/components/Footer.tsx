import React from 'react';
import { Landmark, Phone, Mail, MapPin, Globe, Award, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-emerald-950 text-emerald-100 font-sans border-t-4 border-[#C11B17]" dir="rtl">
      {/* Decorative Ribbon with Egypt flag colors */}
      <div className="w-full h-1 flex">
        <div className="flex-1 bg-[#C11B17]"></div>
        <div className="flex-1 bg-white"></div>
        <div className="flex-1 bg-black"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Ministry Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/20">
                <Landmark className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white leading-tight">وزارة التربية والتعليم</h4>
                <p className="text-xs text-amber-400">والتعليم الفني - جمهورية مصر العربية</p>
              </div>
            </div>
            <p className="text-sm text-emerald-200/80 leading-relaxed text-justify">
              البوابة الموحدة للخدمات الإلكترونية تهدف لخدمة أبنائنا الطلاب، السادة المعلمين، وأولياء الأمور لتسهيل سداد الرسوم المدرسية والاستعلام الفوري عن النتائج الموثقة.
            </p>
            <div className="flex items-center gap-2 text-xs bg-emerald-900/60 p-2.5 rounded border border-emerald-800">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>جميع الخدمات مؤمنة بشهادات أمان عالمية تشفير 256-bit</span>
            </div>
          </div>

          {/* Column 2: Digital Services */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-r-2 border-amber-500 pr-2">الخدمات الإلكترونية</h4>
            <ul className="space-y-2.5 text-sm text-emerald-200/80">
              <li>
                <a href="#results" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span>←</span> الاستعلام عن نتائج الامتحانات
                </a>
              </li>
              <li>
                <a href="#payments" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span>←</span> سداد الرسوم والمصروفات المدرسية
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span>←</span> تقديم رياض الأطفال والصف الأول
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span>←</span> طلبات التحويل بين المدارس
                </a>
              </li>
              <li>
                <a href="#support" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span>←</span> تقديم الشكاوى والمقترحات
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Ministry Portals */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-r-2 border-amber-500 pr-2">بوابات هامة</h4>
            <ul className="space-y-2.5 text-sm text-emerald-200/80">
              <li>
                <a href="https://moe.gov.eg" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-amber-500" /> البوابة الرسمية للوزارة
                </a>
              </li>
              <li>
                <a href="https://ekb.eg" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-500" /> بنك المعرفة المصري (EKB)
                </a>
              </li>
              <li>
                <a href="https://emis.gov.eg" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-amber-500" /> مركز معلومات الوزارة
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-amber-500" /> منصة حصص مصر التعليمية
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Support */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-r-2 border-amber-500 pr-2">معلومات التواصل</h4>
            <ul className="space-y-3.5 text-sm text-emerald-200/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span>12 شارع الفلكي - المبتدئان - السيدة زينب - القاهرة، مصر</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span className="block text-xs text-emerald-300">الخط الساخن للوزارة</span>
                  <strong className="font-mono text-white text-base">19368</strong>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono text-xs">info@moe.gov.eg</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom bar */}
        <div className="mt-12 pt-8 border-t border-emerald-900 flex flex-col md:flex-row items-center justify-between text-xs text-emerald-300/70 gap-4">
          <div className="flex items-center gap-1">
            <span>جميع الحقوق محفوظة © {year} وزارة التربية والتعليم والتعليم الفني بمصر</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <span>•</span>
            <span className="flex items-center gap-1">
              صُنع بكل فخر في جمهورية مصر العربية 🇪🇬
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
