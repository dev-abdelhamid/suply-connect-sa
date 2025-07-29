import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { PricingSection } from '@/components/sections/PricingSection';

const PricingPage = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <PricingSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default PricingPage;