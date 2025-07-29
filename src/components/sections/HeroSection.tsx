import React from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { ArrowLeft, ArrowRight, Play, Building2, Users, MapPin } from 'lucide-react';
import heroSkyline from '@/assets/hero-skyline.jpg';

export const HeroSection: React.FC = () => {
  const { language, dir } = useLanguage();

  const stats = [
    { icon: Building2, value: "18,992", key: "requests" },
    { icon: Users, value: "556", key: "companies" },
    { icon: MapPin, value: "29", key: "cities" }
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroSkyline})` }}
      >
        <div className="absolute inset-0 hero-gradient opacity-90"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
            {t('hero.title', language)}
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-4 animate-fade-in opacity-90 leading-relaxed">
            {t('hero.subtitle', language)}
          </p>
          
          {/* Description */}
          <p className="text-lg md:text-xl mb-8 animate-fade-in opacity-80 max-w-3xl mx-auto">
            {t('hero.description', language)}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-up">
            <Button 
              size="lg" 
              className="btn-gradient text-lg px-8 py-4 group"
            >
              {t('hero.cta', language)}
              {dir === 'rtl' ? 
                <ArrowLeft className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" /> :
                <ArrowRight className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
              }
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4"
            >
              {t('hero.tryFree', language)}
            </Button>
            
            <Button 
              size="lg" 
              variant="ghost" 
              className="text-white hover:bg-white/10 text-lg px-6 py-4 group"
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              {language === 'ar' ? 'شاهد الفيديو' : 'Watch Video'}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-slide-up">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl mb-4 group-hover:bg-white/20 transition-colors">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-lg opacity-80">{t(`stats.${stat.key}`, language)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animated Elements */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};