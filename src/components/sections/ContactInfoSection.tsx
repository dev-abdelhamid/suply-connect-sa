import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Clock, Phone, Mail, MessageCircle } from 'lucide-react';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';

export const ContactInfoSection: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div>
            <h2 className={`text-3xl font-bold mb-8 text-gradient ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
              {language === 'ar' ? 'معلومات التواصل' : 'Contact Information'}
            </h2>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className={`font-semibold text-foreground mb-1 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                    {language === 'ar' ? 'العنوان' : 'Address'}
                  </h3>
                  <p className={`text-muted-foreground leading-relaxed ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                    {language === 'ar' 
                      ? 'الرياض، المملكة العربية السعودية\nحي الملك فهد، طريق الملك عبدالعزيز'
                      : 'Riyadh, Saudi Arabia\nKing Fahd District, King Abdulaziz Road'
                    }
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className={`font-semibold text-foreground mb-1 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                    {language === 'ar' ? 'ساعات العمل' : 'Working Hours'}
                  </h3>
                  <p className={`text-muted-foreground leading-relaxed ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                    {language === 'ar' 
                      ? 'الأحد - الخميس: 9:00 ص - 6:00 م\nالجمعة - السبت: مغلق'
                      : 'Sunday - Thursday: 9:00 AM - 6:00 PM\nFriday - Saturday: Closed'
                    }
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className={`font-semibold text-foreground mb-1 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                    {language === 'ar' ? 'الهاتف' : 'Phone'}
                  </h3>
                  <p className="text-muted-foreground" dir="ltr">+966 50 123 4567</p>
                  <p className={`text-sm text-muted-foreground ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                    {language === 'ar' ? 'متاح 24/7' : 'Available 24/7'}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className={`font-semibold text-foreground mb-1 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </h3>
                  <p className="text-muted-foreground" dir="ltr">info@suply.sa</p>
                  <p className="text-muted-foreground" dir="ltr">support@suply.sa</p>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="mt-8 space-y-4">
              <WhatsAppButton 
                className="w-full justify-center"
                message={language === 'ar' 
                  ? 'مرحباً، أريد الاستفسار عن خدمات سبلاي'
                  : 'Hello, I want to inquire about Suply services'
                }
              />
              <a 
                href="tel:+966501234567"
                className="btn-primary w-full justify-center flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                {language === 'ar' ? 'اتصل الآن' : 'Call Now'}
              </a>
            </div>
          </div>

          {/* Google Map */}
          <div className="h-96 lg:h-full min-h-[400px]">
            <div className="w-full h-full bg-muted rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className={`text-muted-foreground ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                  {language === 'ar' ? 'خريطة موقعنا' : 'Our Location Map'}
                </p>
                <p className={`text-sm text-muted-foreground mt-2 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                  {language === 'ar' ? 'سيتم إضافة خريطة تفاعلية هنا' : 'Interactive map will be added here'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};