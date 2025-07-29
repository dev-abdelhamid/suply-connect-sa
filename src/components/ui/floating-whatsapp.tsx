import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export const FloatingWhatsApp: React.FC = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsAppClick = () => {
    const phoneNumber = "+966501234567";
    const message = language === 'ar' 
      ? "أهلاً، أريد الاستفسار عن خدمات سبلاي - بيت الموردين"
      : "Hello, I want to inquire about Suply services";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Bubble */}
      {isOpen && (
        <div className="mb-4 bg-white rounded-2xl shadow-elegant p-4 max-w-xs animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground mb-1">
                {language === 'ar' ? 'مرحباً! 👋' : 'Hello! 👋'}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {language === 'ar' 
                  ? 'كيف يمكننا مساعدتك في العثور على أفضل الموردين والعروض؟'
                  : 'How can we help you find the best suppliers and deals?'
                }
              </p>
              <Button 
                onClick={handleWhatsAppClick}
                className="w-full mt-3 bg-green-500 hover:bg-green-600 text-white text-xs py-2"
              >
                {language === 'ar' ? 'ابدأ المحادثة' : 'Start Chat'}
              </Button>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group animate-bounce-gentle"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      {/* Pulse Animation */}
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
    </div>
  );
};