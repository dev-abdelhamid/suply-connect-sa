import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Building2, Target, Eye } from 'lucide-react';

export const AboutHeroSection: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section className="py-20 bg-gradient-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute top-40 right-32 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 border border-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-8">
            <Building2 className="w-10 h-10 text-white" />
          </div>

          {/* Heading */}
          <h1 className={`text-4xl md:text-6xl font-bold mb-6 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar' 
              ? 'عن منصة سبلاي - بيت الموردين'
              : 'About Suply - Suppliers Hub Platform'
            }
          </h1>

          {/* Description */}
          <p className={`text-xl md:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar'
              ? 'منصة سعودية رائدة تهدف إلى ربط الموردين والشركات والأفراد في مجال المقاولات والتشييد والبناء بطريقة سهلة وآمنة وفعّالة'
              : 'A leading Saudi platform that aims to connect suppliers, companies and individuals in the field of contracting, construction and building in an easy, safe and effective way'
            }
          </p>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[
              { 
                icon: Target, 
                value: "2019", 
                label: language === 'ar' ? 'سنة التأسيس' : 'Founded',
                description: language === 'ar' ? 'بداية رحلة النجاح' : 'Start of success journey'
              },
              { 
                icon: Building2, 
                value: "556+", 
                label: language === 'ar' ? 'شركة موثوقة' : 'Trusted Companies',
                description: language === 'ar' ? 'شريك معتمد' : 'Certified Partner'
              },
              { 
                icon: Eye, 
                value: "18,992+", 
                label: language === 'ar' ? 'طلب منجز' : 'Completed Requests',
                description: language === 'ar' ? 'مشروع ناجح' : 'Successful Project'
              }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl mb-4 group-hover:bg-white/20 transition-colors">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-lg font-medium mb-1">{stat.label}</div>
                <div className="text-sm opacity-80">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};