import React, { useState } from 'react';
import { Menu, X, Landmark, Bell, ShieldCheck, Award } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'الرئيسية', id: 'home' },
    { name: 'المنصة التعليمية التفاعلية', id: 'academy' },
    { name: 'بوابة النتائج الدراسية', id: 'results' },
    { name: 'سداد المصروفات الإلكتروني', id: 'payments' },
    { name: 'الخدمات الإلكترونية والشكاوى', id: 'services' },
  ];

  return (
    <header className="relative w-full bg-white border-b border-gray-100 shadow-sm z-50">
      {/* National Flag Accent Top Ribbon */}
      <div className="w-full h-1.5 flex">
        <div className="flex-1 bg-[#C11B17]"></div> {/* Egyptian Red */}
        <div className="flex-1 bg-white"></div>       {/* Egyptian White */}
        <div className="flex-1 bg-black"></div>       {/* Egyptian Black */}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          
          {/* Brand/Logo Section (Right-aligned in RTL Arabic) */}
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('home')} id="logo-brand">
            {/* Elegant Vector Crest representing the Ministry Emblem */}
            <div className="relative flex items-center justify-center w-16 h-16 bg-amber-50 rounded-full border border-amber-200 shadow-inner">
              <svg className="w-12 h-12 text-[#C5A059]" viewBox="0 0 64 64" fill="currentColor">
                {/* Simulated Eagle of Saladin with fine-grained SVG paths */}
                <path d="M32 4C30 8 28 12 25 15C22 18 18 20 15 22C19 23 23 23 27 21C28 25 28 29 27 33C29 32 31 30 32 28C33 30 35 32 37 33C36 29 36 25 37 21C41 23 45 23 49 22C46 20 42 18 39 15C36 12 34 8 32 4Z" />
                <path d="M25 28C22 34 18 38 12 40C16 41 20 41 24 39C25 43 25 48 24 52C27 49 29 45 30 40C31 45 33 49 36 52C35 48 35 43 36 39C40 41 44 41 48 40C42 38 38 34 35 28C32 30 30 30 25 28Z" opacity="0.85" />
                <rect x="28" y="22" width="8" height="12" rx="1" fill="#C11B17" opacity="0.9" />
                <rect x="30" y="24" width="4" height="8" rx="0.5" fill="white" />
              </svg>
              {/* Golden circular crown or ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-300 opacity-60 animate-spin-slow"></div>
            </div>
            
            <div className="flex flex-col text-right">
              <h1 className="text-xl font-bold font-sans text-emerald-950 tracking-tight leading-tight">
                جمهورية مصر العربية
              </h1>
              <p className="text-sm font-sans font-medium text-amber-700 leading-tight">
                وزارة التربية والتعليم والتعليم الفني
              </p>
              <span className="text-[10px] font-mono text-gray-400">
                بوابة الخدمات الإلكترونية الموحدة
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 xl:gap-2" dir="rtl">
            {navigation.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2.5 rounded-lg text-sm font-sans font-medium transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-emerald-50 text-emerald-800 border-b-2 border-emerald-700 shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-900'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Utility Tools on Header Left */}
          <div className="flex items-center gap-3">
            {/* Quick Emergency / Support Badge */}
            <div className="hidden lg:flex items-center gap-2 bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-full text-xs font-sans">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span>الخط الساخن: <strong className="font-mono text-sm">19368</strong></span>
            </div>

            {/* Notification Bell */}
            <div className="relative p-2 text-gray-400 hover:text-emerald-800 cursor-pointer rounded-full hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 left-1 w-2 h-2 bg-red-600 rounded-full"></span>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-500 hover:text-emerald-800 hover:bg-gray-50 rounded-lg transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-xl z-50 animate-fade-in" dir="rtl">
          <div className="px-4 pt-3 pb-4 space-y-1 sm:px-6">
            {navigation.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-right px-4 py-3 rounded-lg text-base font-sans font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-emerald-50 text-emerald-800 border-r-4 border-emerald-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-emerald-900'
                }`}
              >
                {item.name}
              </button>
            ))}
            
            <div className="mt-4 pt-4 border-t border-gray-100 px-4">
              <div className="flex items-center justify-between text-gray-600 text-sm">
                <span className="font-sans">الدعم الفني المباشر</span>
                <span className="font-mono font-bold text-amber-700">19368</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
