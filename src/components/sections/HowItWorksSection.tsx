import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { Search, FileText, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export const HowItWorksSection: React.FC = () => {
  const { language, dir } = useLanguage();

  const steps = [
    {
      icon: Search,
      title: t('howItWorks.step1.title', language),
      description: t('howItWorks.step1.description', language),
      color: 'bg-primary'
    },
    {
      icon: FileText,
      title: t('howItWorks.step2.title', language),
      description: t('howItWorks.step2.description', language),
      color: 'bg-accent'
    },
    {
      icon: CheckCircle,
      title: t('howItWorks.step3.title', language),
      description: t('howItWorks.step3.description', language),
      color: 'bg-primary-light'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">
            {t('howItWorks.title', language)}
          </h2>
        </div>

        {/* Steps */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className={cn(
                    "hidden md:block absolute top-20 w-full h-0.5 bg-gradient-to-r from-primary to-accent z-0",
                    dir === 'rtl' ? "right-full" : "left-full"
                  )}>
                    <div className={cn(
                      "absolute top-1/2 transform -translate-y-1/2 text-primary",
                      dir === 'rtl' ? "left-4" : "right-4"
                    )}>
                      {dir === 'rtl' ? 
                        <ArrowLeft className="w-6 h-6" /> : 
                        <ArrowRight className="w-6 h-6" />
                      }
                    </div>
                  </div>
                )}

                {/* Step Card */}
                <div className="card-elegant text-center group-hover:shadow-primary transition-all duration-300 transform group-hover:-translate-y-2 relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className={cn(
                    "w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300",
                    step.color
                  )}>
                    <step.icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl md:text-2xl font-bold mb-4 text-foreground">
                    {step.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-full">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <span className="text-primary font-medium">
              {language === 'ar' ? 'جاهز للبدء؟' : 'Ready to start?'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};