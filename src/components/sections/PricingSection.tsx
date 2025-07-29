import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Check, X, Star, Crown, Gift } from 'lucide-react';
import { cn } from '@/lib/utils';

export const PricingSection: React.FC = () => {
  const { language } = useLanguage();

  const plans = [
    {
      id: 'free',
      name: t('pricing.free.name', language),
      price: t('pricing.free.price', language),
      icon: Gift,
      color: 'bg-muted',
      textColor: 'text-muted-foreground',
      buttonVariant: 'outline' as const,
      features: [
        { key: 'homeDisplay', included: false },
        { key: 'requestDisplay', included: false },
        { key: 'marketingText', value: '0', included: true },
        { key: 'emailNotifications', included: true },
        { key: 'phoneNotifications', included: true },
        { key: 'whatsappNotifications', included: false },
        { key: 'support', included: false },
        { key: 'logoDisplay', included: false }
      ]
    },
    {
      id: 'silver',
      name: t('pricing.silver.name', language),
      price: t('pricing.silver.price', language),
      icon: Star,
      color: 'bg-primary',
      textColor: 'text-primary',
      buttonVariant: 'default' as const,
      features: [
        { key: 'homeDisplay', included: false },
        { key: 'requestDisplay', included: true },
        { key: 'marketingText', value: '60', included: true },
        { key: 'emailNotifications', included: true },
        { key: 'phoneNotifications', included: true },
        { key: 'whatsappNotifications', included: true },
        { key: 'support', included: true },
        { key: 'logoDisplay', included: true }
      ]
    },
    {
      id: 'gold',
      name: t('pricing.gold.name', language),
      price: t('pricing.gold.price', language),
      icon: Crown,
      color: 'bg-gradient-primary',
      textColor: 'text-accent',
      buttonVariant: 'default' as const,
      recommended: true,
      features: [
        { key: 'homeDisplay', included: true },
        { key: 'requestDisplay', included: true },
        { key: 'marketingText', value: '90', included: true },
        { key: 'emailNotifications', included: true },
        { key: 'phoneNotifications', included: true },
        { key: 'whatsappNotifications', included: true },
        { key: 'support', included: true },
        { key: 'logoDisplay', included: true }
      ]
    }
  ];

  const getFeatureText = (key: string, value?: string) => {
    const baseText = t(`pricing.free.features.${key}`, language);
    if (key === 'marketingText' && value) {
      return `${value} ${baseText}`;
    }
    return baseText;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient">
            {t('pricing.title', language)}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('pricing.subtitle', language)}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "relative card-elegant transition-all duration-300 transform hover:-translate-y-2",
                  plan.recommended && "border-2 border-primary shadow-primary scale-105"
                )}
              >
                {/* Recommended Badge */}
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      {t('pricing.gold.recommended', language)}
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  {/* Icon */}
                  <div className={cn(
                    "w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center",
                    plan.color
                  )}>
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-2xl font-bold mb-2 text-foreground">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className={cn("text-3xl font-bold", plan.textColor)}>
                    {plan.price}
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                      )}
                      <span className={cn(
                        "text-sm",
                        feature.included ? "text-foreground" : "text-muted-foreground line-through"
                      )}>
                        {feature.key === 'marketingText' && feature.value === '0' ? (
                          <span className="text-red-500">
                            {getFeatureText(feature.key, feature.value)}
                          </span>
                        ) : (
                          getFeatureText(feature.key, feature.value)
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button
                  variant={plan.buttonVariant}
                  className={cn(
                    "w-full py-3",
                    plan.recommended && "btn-gradient"
                  )}
                >
                  {plan.id === 'free' 
                    ? t('pricing.startTrial', language)
                    : t('pricing.selectPlan', language)
                  }
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full">
            <Check className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">
              {language === 'ar' 
                ? 'جميع الخطط تشمل دعماً فنياً مجانياً' 
                : 'All plans include free technical support'
              }
            </span>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-8">
            {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h3>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: language === 'ar' ? 'كيف يمكنني ترقية خطتي؟' : 'How can I upgrade my plan?',
                a: language === 'ar' 
                  ? 'يمكنك ترقية خطتك في أي وقت من لوحة التحكم'
                  : 'You can upgrade your plan anytime from your dashboard'
              },
              {
                q: language === 'ar' ? 'هل يمكنني إلغاء الاشتراك؟' : 'Can I cancel my subscription?',
                a: language === 'ar'
                  ? 'نعم، يمكنك إلغاء الاشتراك في أي وقت'
                  : 'Yes, you can cancel your subscription anytime'
              }
            ].map((faq, index) => (
              <div key={index} className="card-elegant">
                <h4 className="font-semibold mb-2 text-foreground">{faq.q}</h4>
                <p className="text-muted-foreground text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};