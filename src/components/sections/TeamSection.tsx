import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Linkedin, Mail, Phone } from 'lucide-react';

export const TeamSection: React.FC = () => {
  const { language } = useLanguage();

  const team = [
    {
      name: language === 'ar' ? 'أحمد السعيد' : 'Ahmed Al-Saeed',
      position: language === 'ar' ? 'الرئيس التنفيذي' : 'Chief Executive Officer',
      bio: language === 'ar' 
        ? 'خبرة أكثر من 15 عامًا في مجال التقنية وريادة الأعمال'
        : 'Over 15 years of experience in technology and entrepreneurship',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      linkedin: '#',
      email: 'ahmed@suply.sa'
    },
    {
      name: language === 'ar' ? 'فاطمة الزهراني' : 'Fatima Al-Zahrani',
      position: language === 'ar' ? 'مديرة التطوير' : 'Development Manager',
      bio: language === 'ar'
        ? 'مختصة في هندسة البرمجيات وتطوير المنصات الرقمية'
        : 'Specialist in software engineering and digital platform development',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b4f0?w=400&h=400&fit=crop&crop=face',
      linkedin: '#',
      email: 'fatima@suply.sa'
    },
    {
      name: language === 'ar' ? 'محمد القحطاني' : 'Mohammed Al-Qahtani',
      position: language === 'ar' ? 'مدير المبيعات' : 'Sales Manager',
      bio: language === 'ar'
        ? 'خبير في تطوير الأعمال وإدارة علاقات العملاء'
        : 'Expert in business development and customer relationship management',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      linkedin: '#',
      email: 'mohammed@suply.sa'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-5xl font-bold mb-6 text-gradient ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar' ? 'فريق العمل' : 'Our Team'}
          </h2>
          <p className={`text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
            {language === 'ar'
              ? 'فريق متخصص من الخبراء يعمل بشغف لتقديم أفضل الخدمات وتطوير المنصة باستمرار'
              : 'A specialized team of experts working passionately to provide the best services and continuously develop the platform'
            }
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <div key={index} className="card-elegant group hover:shadow-primary transition-all duration-300 transform hover:-translate-y-2 text-center">
              {/* Avatar */}
              <div className="relative mb-6">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 rounded-full transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <h3 className={`text-xl font-bold mb-2 text-foreground ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                {member.name}
              </h3>
              
              <p className={`text-primary font-medium mb-4 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                {member.position}
              </p>
              
              <p className={`text-muted-foreground leading-relaxed mb-6 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                {member.bio}
              </p>

              {/* Social Links */}
              <div className="flex justify-center gap-4">
                <a 
                  href={member.linkedin}
                  className="w-10 h-10 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg flex items-center justify-center transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href={`mailto:${member.email}`}
                  className="w-10 h-10 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg flex items-center justify-center transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Join Team CTA */}
        <div className="text-center mt-16">
          <div className="card-elegant max-w-2xl mx-auto">
            <h3 className={`text-2xl font-bold mb-4 text-foreground ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
              {language === 'ar' ? 'انضم إلى فريقنا' : 'Join Our Team'}
            </h3>
            <p className={`text-muted-foreground leading-relaxed mb-6 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
              {language === 'ar'
                ? 'نبحث دائماً عن المواهب المتميزة للانضمام إلى فريق سبلاي'
                : 'We are always looking for outstanding talents to join the Suply team'
              }
            </p>
            <a 
              href="mailto:careers@suply.sa"
              className="btn-gradient inline-block"
            >
              {language === 'ar' ? 'أرسل سيرتك الذاتية' : 'Send Your CV'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};