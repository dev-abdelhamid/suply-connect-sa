import React from 'react';
import { Button } from '@/components/ui/button';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export const CTASection: React.FC = () => {
  const { language, dir } = useLanguage();

  return (
    <section className="py-20 bg-gradient-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-white rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 border border-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-8">
            <Sparkles className="w-10 h-10 text-white" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {language === 'ar' 
              ? 'ابدأ رحلتك مع سبلاي اليوم'
              : 'Start Your Journey with Suply Today'
            }
          </h2>

          {/* Description */}
          <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
            {language === 'ar'
              ? 'انضم إلى آلاف الشركات والموردين الذين يثقون في منصة سبلاي للحصول على أفضل العروض والفرص التجارية'
              : 'Join thousands of companies and suppliers who trust Suply platform for the best deals and business opportunities'
            }
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-4 group"
            >
              {language === 'ar' ? 'إنشاء حساب مجاني' : 'Create Free Account'}
              {dir === 'rtl' ? 
                <ArrowLeft className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" /> :
                <ArrowRight className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
              }
            </Button>
            
            <WhatsAppButton 
              className="bg-green-500 hover:bg-green-600 text-lg px-8 py-4"
              message={language === 'ar' 
                ? 'أهلاً، أريد معرفة المزيد عن منصة سبلاي وكيفية البدء'
                : 'Hello, I want to know more about Suply platform and how to get started'
              }
            />
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>{language === 'ar' ? 'تسجيل مجاني' : 'Free Registration'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>{language === 'ar' ? 'دعم 24/7' : '24/7 Support'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>{language === 'ar' ? 'موردين معتمدين' : 'Certified Suppliers'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};