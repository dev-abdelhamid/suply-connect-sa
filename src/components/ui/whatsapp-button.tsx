import React from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber = "+966501234567",
  message = "أهلاً، أريد الاستفسار عن خدمات سبلاي",
  className = ""
}) => {
  const { language } = useLanguage();

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Button
      onClick={handleWhatsAppClick}
      className={`bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 ${className}`}
    >
      <MessageCircle className="w-5 h-5" />
      {language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
    </Button>
  );
};