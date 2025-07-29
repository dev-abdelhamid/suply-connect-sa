import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { 
  Truck, 
  Hammer, 
  Home, 
  Wrench, 
  Waves, 
  Zap, 
  ShieldCheck, 
  Palette,
  TreePine,
  HardHat,
  Workflow,
  Settings
} from 'lucide-react';

export const CategoriesSection: React.FC = () => {
  const { language } = useLanguage();

  const categories = [
    {
      icon: Truck,
      title: language === 'ar' ? 'شركات الخرسانة الجاهزة' : 'Ready Mix Concrete',
      description: language === 'ar' ? 'توريد الخرسانة الجاهزة' : 'Ready mix concrete supply',
      color: 'bg-blue-500'
    },
    {
      icon: Hammer,
      title: language === 'ar' ? 'مقاولات البناء' : 'Construction Contracting',
      description: language === 'ar' ? 'مقاولات عامة وأعمال البناء' : 'General contracting and construction',
      color: 'bg-orange-500'
    },
    {
      icon: Home,
      title: language === 'ar' ? 'شركة أنظمة الإنذار' : 'Alarm Systems',
      description: language === 'ar' ? 'أنظمة الأمان والإنذار' : 'Security and alarm systems',
      color: 'bg-red-500'
    },
    {
      icon: Palette,
      title: language === 'ar' ? 'مواد الإنشاء' : 'Construction Materials',
      description: language === 'ar' ? 'توريد مواد البناء' : 'Building materials supply',
      color: 'bg-green-500'
    },
    {
      icon: Wrench,
      title: language === 'ar' ? 'شركات السباكة' : 'Plumbing Companies',
      description: language === 'ar' ? 'أعمال السباكة والصرف' : 'Plumbing and drainage work',
      color: 'bg-blue-600'
    },
    {
      icon: Waves,
      title: language === 'ar' ? 'شركات الحلول البحرية' : 'Marine Solutions',
      description: language === 'ar' ? 'الحلول البحرية والموانئ' : 'Marine and port solutions',
      color: 'bg-cyan-500'
    },
    {
      icon: Zap,
      title: language === 'ar' ? 'شركات التكييف' : 'HVAC Companies',
      description: language === 'ar' ? 'أنظمة التكييف والتهوية' : 'HVAC and ventilation systems',
      color: 'bg-indigo-500'
    },
    {
      icon: TreePine,
      title: language === 'ar' ? 'شركات الأبواب الأوتوماتيكية' : 'Automatic Doors',
      description: language === 'ar' ? 'أبواب أوتوماتيكية وبوابات' : 'Automatic doors and gates',
      color: 'bg-emerald-500'
    },
    {
      icon: HardHat,
      title: language === 'ar' ? 'شركات الألمنيوم والزجاج' : 'Aluminum & Glass',
      description: language === 'ar' ? 'أعمال الألمنيوم والزجاج' : 'Aluminum and glass work',
      color: 'bg-purple-500'
    },
    {
      icon: ShieldCheck,
      title: language === 'ar' ? 'شركة أعمال الحشو والتجارة' : 'Filling & Trading',
      description: language === 'ar' ? 'أعمال الحشو والتجارة' : 'Filling and trading work',
      color: 'bg-amber-500'
    },
    {
      icon: Settings,
      title: language === 'ar' ? 'شركات الأنظمة الذكية' : 'Smart Systems',
      description: language === 'ar' ? 'الأنظمة الذكية والتحكم' : 'Smart systems and control',
      color: 'bg-pink-500'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">
            {t('sections.categories', language)}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {language === 'ar' 
              ? 'اكتشف مجموعة واسعة من الشركات المتخصصة في مختلف مجالات البناء والمقاولات'
              : 'Discover a wide range of companies specialized in various construction and contracting fields'
            }
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="group card-elegant hover:shadow-primary cursor-pointer transform hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {category.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-gradient group">
            {language === 'ar' ? 'عرض جميع الفئات' : 'View All Categories'}
            <div className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform">
              →
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};