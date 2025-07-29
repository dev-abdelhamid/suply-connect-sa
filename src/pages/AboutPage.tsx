import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/ui/floating-whatsapp';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { AboutHeroSection } from '@/components/sections/AboutHeroSection';
import { VisionMissionSection } from '@/components/sections/VisionMissionSection';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection';
import { TeamSection } from '@/components/sections/TeamSection';

const AboutPage = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <AboutHeroSection />
          <VisionMissionSection />
          <WhyChooseUsSection />
          <TeamSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </LanguageProvider>
  );
};

export default AboutPage;