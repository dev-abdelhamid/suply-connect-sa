import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/ui/language-switcher';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Header: React.FC = () => {
  const { language, dir } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', href: '/' },
    { key: 'services', href: '/services' },
    { key: 'pricing', href: '/pricing' },
    { key: 'about', href: '/about' },
    { key: 'contact', href: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4">
        <div className="container mx-auto">
          <div className="flex flex-row items-center justify-between text-sm">
            {/* Contact Info - Responsive */}
            <div className={cn(
              "flex flex-row items-center gap-6",
              dir === 'rtl' ? 'flex-row-reverse' : 'flex-row'
            )}>
              <div className="hidden md:flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="whitespace-nowrap" dir="ltr">+966 50 123 4567</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="whitespace-nowrap" dir="ltr">info@suply.sa</span>
              </div>
              <div className="md:hidden text-xs">
                {language === 'ar' ? 'خدمة العملاء 24/7' : '24/7 Customer Service'}
              </div>
            </div>
            
            {/* Language Switcher */}
            <div className="flex items-center">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/lovable-uploads/b55e9058-e264-48ec-9ffe-5070aac16b0a.png" 
              alt="Suply Logo" 
              className="h-10 w-auto"
            />
            <div className="text-xl font-bold text-gradient">
              {language === 'ar' ? 'سبلاي' : 'Suply'}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {t(`nav.${item.key}`, language)}
              </a>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              {t('nav.login', language)}
            </Button>
            <Button className="btn-gradient">
              {t('nav.signup', language)}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(`nav.${item.key}`, language)}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  {t('nav.login', language)}
                </Button>
                <Button className="btn-gradient">
                  {t('nav.signup', language)}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};