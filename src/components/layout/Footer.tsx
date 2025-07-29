import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  ArrowUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Footer: React.FC = () => {
  const { language } = useLanguage();

  const quickLinks = [
    { key: 'home', href: '/' },
    { key: 'services', href: '/services' },
    { key: 'pricing', href: '/pricing' },
    { key: 'about', href: '/about' },
    { key: 'contact', href: '/contact' }
  ];

  const services = [
    { name: language === 'ar' ? 'مقاولات عامة' : 'General Contracting', href: '/services/general' },
    { name: language === 'ar' ? 'مواد البناء' : 'Building Materials', href: '/services/materials' },
    { name: language === 'ar' ? 'الخرسانة الجاهزة' : 'Ready Mix Concrete', href: '/services/concrete' },
    { name: language === 'ar' ? 'أنظمة الأمان' : 'Security Systems', href: '/services/security' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-muted to-muted/50 border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/lovable-uploads/b55e9058-e264-48ec-9ffe-5070aac16b0a.png" 
                alt="Suply Logo" 
                className="h-10 w-auto"
              />
              <div className="text-2xl font-bold text-gradient">
                {language === 'ar' ? 'سبلاي' : 'Suply'}
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {t('footer.description', language)}
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg flex items-center justify-center transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-foreground">
              {t('footer.quickLinks', language)}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {t(`nav.${link.key}`, language)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-foreground">
              {t('footer.services', language)}
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-foreground">
              {t('footer.contact', language)}
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="text-foreground font-medium">+966 50 123 4567</div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'خدمة العملاء' : 'Customer Service'}
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="text-foreground font-medium">info@suply.sa</div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'الدعم الفني' : 'Technical Support'}
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="text-foreground font-medium">
                    {language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'المقر الرئيسي' : 'Head Office'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-muted-foreground text-sm">
              © 2024 {language === 'ar' ? 'سبلاي' : 'Suply'}. {t('footer.rights', language)}
            </div>
            
            <div className="flex items-center gap-6">
              <a href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </a>
              <a href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {language === 'ar' ? 'شروط الاستخدام' : 'Terms of Service'}
              </a>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollToTop}
                className="text-primary hover:bg-primary/10"
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};