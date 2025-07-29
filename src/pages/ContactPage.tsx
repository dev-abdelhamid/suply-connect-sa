import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/ui/floating-whatsapp';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ContactHeroSection } from '@/components/sections/ContactHeroSection';
import { ContactFormSection } from '@/components/sections/ContactFormSection';
import { ContactInfoSection } from '@/components/sections/ContactInfoSection';

const ContactPage = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <ContactHeroSection />
          <ContactFormSection />
          <ContactInfoSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </LanguageProvider>
  );
};

export default ContactPage;