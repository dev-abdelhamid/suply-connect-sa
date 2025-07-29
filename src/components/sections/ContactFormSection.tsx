import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Send, User, Mail, MessageSquare, Building2 } from 'lucide-react';

export const ContactFormSection: React.FC = () => {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-6 text-gradient ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
              {language === 'ar' ? 'أرسل لنا رسالة' : 'Send Us a Message'}
            </h2>
            <p className={`text-lg text-muted-foreground leading-relaxed ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
              {language === 'ar'
                ? 'املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن'
                : 'Fill out the form below and we will contact you as soon as possible'
              }
            </p>
          </div>

          <form onSubmit={handleSubmit} className="card-elegant">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Name Field */}
              <div>
                <label className={`block text-sm font-medium text-foreground mb-2 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                  <User className="w-4 h-4 inline mr-2" />
                  {language === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                />
              </div>

              {/* Email Field */}
              <div>
                <label className={`block text-sm font-medium text-foreground mb-2 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                  <Mail className="w-4 h-4 inline mr-2" />
                  {language === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
                  dir="ltr"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Company Field */}
              <div>
                <label className={`block text-sm font-medium text-foreground mb-2 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                  <Building2 className="w-4 h-4 inline mr-2" />
                  {language === 'ar' ? 'اسم الشركة' : 'Company Name'}
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  placeholder={language === 'ar' ? 'اسم شركتك (اختياري)' : 'Your company name (optional)'}
                />
              </div>

              {/* Subject Field */}
              <div>
                <label className={`block text-sm font-medium text-foreground mb-2 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                  <MessageSquare className="w-4 h-4 inline mr-2" />
                  {language === 'ar' ? 'موضوع الرسالة *' : 'Subject *'}
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                >
                  <option value="">{language === 'ar' ? 'اختر الموضوع' : 'Select Subject'}</option>
                  <option value="general">{language === 'ar' ? 'استفسار عام' : 'General Inquiry'}</option>
                  <option value="support">{language === 'ar' ? 'دعم فني' : 'Technical Support'}</option>
                  <option value="partnership">{language === 'ar' ? 'شراكة' : 'Partnership'}</option>
                  <option value="complaint">{language === 'ar' ? 'شكوى' : 'Complaint'}</option>
                  <option value="suggestion">{language === 'ar' ? 'اقتراح' : 'Suggestion'}</option>
                </select>
              </div>
            </div>

            {/* Message Field */}
            <div className="mb-6">
              <label className={`block text-sm font-medium text-foreground mb-2 ${language === 'en' ? 'english-text' : 'arabic-text'}`}>
                {language === 'ar' ? 'الرسالة *' : 'Message *'}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"
                placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <Button type="submit" className="btn-gradient px-8 py-3">
                <Send className="w-5 h-5 mr-2" />
                {language === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};