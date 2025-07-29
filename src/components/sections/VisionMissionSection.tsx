import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Target, Eye, Heart, Zap } from 'lucide-react';

export const VisionMissionSection: React.FC = () => {
  const { language } = useLanguage();

  const items = [
    {
      icon: Target,
      title: language === 'ar' ? 'رسالتنا' : 'Our Mission',
      description: language === 'ar' 
        ? 'تسهيل عملية التواصل بين طالبي الخدمات والموردين في مجال البناء والمقاولات، وتوفير منصة آمنة وموثوقة للحصول على أفضل العروض والخدمات'
        : 'Facilitating communication between service seekers and suppliers in the field of construction and contracting, and providing a safe and reliable platform to get the best offers and services',
      color: 'bg-primary'
    },
    {
      icon: Eye,
      title: language === 'ar' ? 'رؤيتنا' : 'Our Vision',
      description: language === 'ar'
        ? 'أن نكون المنصة الرائدة في المملكة العربية السعودية ومنطقة الخليج في مجال ربط الموردين بالعملاء، ومساعدة الشركات على النمو والازدهار'
        : 'To be the leading platform in Saudi Arabia and the Gulf region in connecting suppliers with customers, and helping companies grow and prosper',
      color: 'bg-accent'
    },
    {
      icon: Heart,
      title: language === 'ar' ? 'قيمنا' : 'Our Values',
      description: language === 'ar'
        ? 'الشفافية، الثقة، الجودة، والابتكار. نؤمن بأهمية بناء علاقات طويلة الأمد مع شركائنا وعملائنا'
        : 'Transparency, trust, quality, and innovation. We believe in the importance of building long-term relationships with our partners and customers',
      color: 'bg-primary-light'
    },
    {
      icon: Zap,
      title: language === 'ar' ? 'أهدافنا' : 'Our Goals',
      description: language === 'ar'
        ? 'تطوير قطاع المقاولات في المملكة، دعم الشركات الصغيرة والمتوسطة، وتوفير حلول تقنية متقدمة تخدم السوق السعودي'
        : 'Developing the contracting sector in the Kingdom, supporting small and medium enterprises, and providing advanced technical solutions that serve the Saudi market',
      color: 'bg-gradient-primary'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-5xl font-bold mb-6 text-gradient ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar' ? 'رؤيتنا ورسالتنا' : 'Our Vision & Mission'}
          </h2>
          <p className={`text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar'
              ? 'نسعى لتحقيق التميز في خدمة عملائنا وشركائنا من خلال منصة تقنية متطورة تلبي احتياجات السوق السعودي'
              : 'We strive to achieve excellence in serving our customers and partners through an advanced technology platform that meets the needs of the Saudi market'
            }
          </p>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <div key={index} className="card-elegant group hover:shadow-primary transition-all duration-300 transform hover:-translate-y-2">
              {/* Icon */}
              <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className={`text-2xl font-bold mb-4 text-foreground ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                {item.title}
              </h3>
              
              <p className={`text-muted-foreground leading-relaxed ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};