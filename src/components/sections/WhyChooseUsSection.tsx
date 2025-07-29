import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Clock, Users, Award, Headphones, MapPin } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const { language } = useLanguage();

  const features = [
    {
      icon: Shield,
      title: language === 'ar' ? 'أمان وموثوقية' : 'Security & Reliability',
      description: language === 'ar' 
        ? 'جميع الشركات والموردين معتمدين ومدققين لضمان أعلى مستويات الجودة والأمان'
        : 'All companies and suppliers are certified and verified to ensure the highest levels of quality and security',
      color: 'bg-green-500'
    },
    {
      icon: Clock,
      title: language === 'ar' ? 'سرعة في الاستجابة' : 'Quick Response',
      description: language === 'ar'
        ? 'نضمن حصولك على العروض في أسرع وقت ممكن مع إشعارات فورية'
        : 'We guarantee you get offers as quickly as possible with instant notifications',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      title: language === 'ar' ? 'شبكة واسعة' : 'Wide Network',
      description: language === 'ar'
        ? 'أكثر من 556 شركة معتمدة في جميع أنحاء المملكة العربية السعودية'
        : 'More than 556 certified companies throughout Saudi Arabia',
      color: 'bg-primary'
    },
    {
      icon: Award,
      title: language === 'ar' ? 'جودة مضمونة' : 'Guaranteed Quality',
      description: language === 'ar'
        ? 'نظام تقييم وضمان الجودة لضمان حصولك على أفضل الخدمات'
        : 'Quality rating and assurance system to ensure you get the best services',
      color: 'bg-accent'
    },
    {
      icon: Headphones,
      title: language === 'ar' ? 'دعم فني 24/7' : '24/7 Technical Support',
      description: language === 'ar'
        ? 'فريق دعم متخصص متاح على مدار الساعة لمساعدتك'
        : 'Specialized support team available 24/7 to help you',
      color: 'bg-purple-500'
    },
    {
      icon: MapPin,
      title: language === 'ar' ? 'تغطية شاملة' : 'Comprehensive Coverage',
      description: language === 'ar'
        ? 'نغطي 29 مدينة في جميع أنحاء المملكة العربية السعودية'
        : 'We cover 29 cities throughout Saudi Arabia',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-5xl font-bold mb-6 text-gradient ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar' ? 'لماذا تختار سبلاي؟' : 'Why Choose Suply?'}
          </h2>
          <p className={`text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar'
              ? 'نقدم لك مزايا فريدة تجعل تجربتك في البحث عن الموردين والخدمات أسهل وأكثر فعالية'
              : 'We offer you unique advantages that make your experience in searching for suppliers and services easier and more effective'
            }
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="card-elegant group hover:shadow-primary transition-all duration-300 transform hover:-translate-y-2">
              {/* Icon */}
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className={`text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                {feature.title}
              </h3>
              
              <p className={`text-muted-foreground leading-relaxed ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-full">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <span className={`text-primary font-medium ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
              {language === 'ar' ? 'انضم إلى آلاف العملاء الراضين' : 'Join thousands of satisfied customers'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};