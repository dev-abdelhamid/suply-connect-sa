import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, Mail, Phone } from 'lucide-react';

export const ContactHeroSection: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section className="py-20 bg-gradient-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute bottom-32 right-32 w-16 h-16 border border-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-8">
            <MessageCircle className="w-10 h-10 text-white" />
          </div>

          <h1 className={`text-4xl md:text-6xl font-bold mb-6 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </h1>

          <p className={`text-xl md:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar'
              ? 'نحن هنا لمساعدتك! تواصل معنا لأي استفسار أو اقتراح'
              : 'We are here to help you! Contact us for any inquiry or suggestion'
            }
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[
              { 
                icon: Phone, 
                title: language === 'ar' ? 'اتصل بنا' : 'Call Us',
                info: '+966 50 123 4567',
                subtext: language === 'ar' ? 'خدمة العملاء 24/7' : '24/7 Customer Service'
              },
              { 
                icon: Mail, 
                title: language === 'ar' ? 'راسلنا' : 'Email Us',
                info: 'info@suply.sa',
                subtext: language === 'ar' ? 'رد خلال 24 ساعة' : 'Reply within 24 hours'
              },
              { 
                icon: MessageCircle, 
                title: language === 'ar' ? 'واتساب' : 'WhatsApp',
                info: '+966 50 123 4567',
                subtext: language === 'ar' ? 'رد فوري' : 'Instant Reply'
              }
            ].map((contact, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl mb-4 group-hover:bg-white/20 transition-colors">
                  <contact.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{contact.title}</h3>
                <p className="text-xl font-medium mb-1" dir="ltr">{contact.info}</p>
                <p className="text-sm opacity-80">{contact.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};