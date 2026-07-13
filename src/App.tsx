/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import NewsSection from './components/NewsSection';
import ResultsPortal from './components/ResultsPortal';
import FeesPaymentPortal from './components/FeesPaymentPortal';
import ServicesPortal from './components/ServicesPortal';
import EducationalPlatform from './components/EducationalPlatform';
import SupportPortal from './components/SupportPortal';
import Footer from './components/Footer';
import FAQChatbot from './components/FAQChatbot';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Renders the specific portal depending on the user's selected tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'academy':
        return <EducationalPlatform />;
      case 'results':
        return <ResultsPortal />;
      case 'payments':
        return <FeesPaymentPortal />;
      case 'services':
        return <ServicesPortal />;
      case 'support':
        return <SupportPortal />;
      case 'home':
      default:
        return (
          <>
            <Hero setActiveTab={setActiveTab} />
            <NewsSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" dir="rtl">
      
      {/* Top Sticky Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Stage */}
      <main className="flex-1 pb-12">
        {renderTabContent()}
      </main>

      {/* Official Government Footer */}
      <Footer />

      {/* AI-Powered Chatbot */}
      <FAQChatbot />
    </div>
  );
}

