export interface Translation {
  [key: string]: string | Translation;
}

export const translations: Record<string, Translation> = {
  ar: {
    nav: {
      home: "الرئيسية",
      services: "الخدمات", 
      pricing: "الأسعار",
      about: "من نحن",
      contact: "تواصل معنا",
      login: "تسجيل الدخول",
      signup: "إنشاء حساب",
      dashboard: "لوحة التحكم"
    },
    hero: {
      title: "منصة سبلاي بيت الموردين",
      subtitle: "نربط بين الموردين، الأفراد، والشركات في مجال المقاولات والتشييد والبناء",
      description: "احصل على عروض أسعار تنافسية من موردين معتمدين في جميع أنحاء المملكة العربية السعودية",
      cta: "ابدأ الآن",
      tryFree: "جرب مجاناً",
      createAccount: "أنشئ حسابك"
    },
    stats: {
      requests: "طلب",
      companies: "شركة",
      cities: "مدينة"
    },
    howItWorks: {
      title: "كيف يعمل سبلاي؟",
      step1: {
        title: "اختر الخدمة",
        description: "حدد نوع الخدمة أو المجال المطلوب"
      },
      step2: {
        title: "أدخل البيانات",
        description: "اكتب تفاصيل طلبك ومتطلباتك"
      },
      step3: {
        title: "استقبل العروض",
        description: "انتظر عروض الأسعار من الشركات المعتمدة"
      }
    },
    sections: {
      categories: "الأقسام",
      latestRequests: "أحدث الطلبات",
      topSuppliers: "أفضل الموردين"
    },
    footer: {
      description: "منصة سبلاي - بيت الموردين هي المنصة الرائدة في المملكة العربية السعودية لربط الموردين بالعملاء",
      quickLinks: "روابط سريعة",
      services: "خدماتنا",
      support: "الدعم",
      contact: "تواصل معنا",
      rights: "جميع الحقوق محفوظة"
    },
    pricing: {
      title: "الخطط والاشتراكات",
      subtitle: "اختر الخطة التي تناسب احتياجاتك",
      free: {
        name: "المجانية",
        price: "مجاناً",
        features: {
          homeDisplay: "أولوية العرض في الرئيسية",
          requestDisplay: "أولوية العرض في الطلب", 
          marketingText: "عدد أحرف النص التسويقي",
          emailNotifications: "متابعة الطلبات بالبريد",
          phoneNotifications: "متابعة الطلبات بالجوال",
          whatsappNotifications: "متابعة الطلبات بالواتس اب",
          support: "دعم فني عبر الايميل وتذاكر المساعدة",
          logoDisplay: "عرض شعار الشركة امام العملاء"
        }
      },
      silver: {
        name: "الباقة الفضية",
        price: "60 ريال/ شهر",
        features: {
          marketingChars: "60"
        }
      },
      gold: {
        name: "الباقة الذهبية", 
        price: "90 ريال/ شهر",
        recommended: "الموصي به",
        features: {
          marketingChars: "90"
        }
      },
      selectPlan: "اختيار الخطة",
      startTrial: "بدء التجربة المجانية"
    }
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      pricing: "Pricing", 
      about: "About",
      contact: "Contact",
      login: "Login",
      signup: "Sign Up",
      dashboard: "Dashboard"
    },
    hero: {
      title: "Suply - Suppliers Hub Platform",
      subtitle: "Connecting suppliers, individuals, and companies in construction and building sector",
      description: "Get competitive quotes from certified suppliers across Saudi Arabia",
      cta: "Get Started",
      tryFree: "Try Free",
      createAccount: "Create Account"
    },
    stats: {
      requests: "Requests",
      companies: "Companies", 
      cities: "Cities"
    },
    howItWorks: {
      title: "How Suply Works?",
      step1: {
        title: "Choose Service",
        description: "Select the type of service or field you need"
      },
      step2: {
        title: "Enter Details",
        description: "Write your request details and requirements"
      },
      step3: {
        title: "Receive Quotes",
        description: "Get price quotes from certified companies"
      }
    },
    sections: {
      categories: "Categories",
      latestRequests: "Latest Requests",
      topSuppliers: "Top Suppliers"
    },
    footer: {
      description: "Suply - Suppliers Hub is the leading platform in Saudi Arabia connecting suppliers with customers",
      quickLinks: "Quick Links",
      services: "Our Services", 
      support: "Support",
      contact: "Contact Us",
      rights: "All rights reserved"
    },
    pricing: {
      title: "Plans & Subscriptions",
      subtitle: "Choose the plan that fits your needs",
      free: {
        name: "Free Plan",
        price: "Free",
        features: {
          homeDisplay: "Priority display on homepage",
          requestDisplay: "Priority display in requests",
          marketingText: "Marketing text characters",
          emailNotifications: "Email notifications for requests",
          phoneNotifications: "Phone notifications for requests", 
          whatsappNotifications: "WhatsApp notifications for requests",
          support: "Email and ticket support",
          logoDisplay: "Company logo display to customers"
        }
      },
      silver: {
        name: "Silver Plan",
        price: "60 SAR/ month",
        features: {
          marketingChars: "60"
        }
      },
      gold: {
        name: "Gold Plan",
        price: "90 SAR/ month", 
        recommended: "Recommended",
        features: {
          marketingChars: "90"
        }
      },
      selectPlan: "Select Plan",
      startTrial: "Start Free Trial"
    }
  }
};

export type Language = 'ar' | 'en';

export const getNestedTranslation = (obj: Translation, path: string): string => {
  const keys = path.split('.');
  let current = obj;
  
  for (const key of keys) {
    if (typeof current === 'string') return current;
    current = current[key] as Translation;
    if (!current) return path;
  }
  
  return typeof current === 'string' ? current : path;
};

export const t = (key: string, lang: Language = 'ar'): string => {
  return getNestedTranslation(translations[lang], key);
};

export const isRTL = (lang: Language): boolean => lang === 'ar';