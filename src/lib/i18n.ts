export const SUPPORTED_LOCALES = ['en', 'fr', 'ar', 'es'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export function isValidLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale);
}

export function isRtlLocale(locale: Locale): boolean {
  return locale === 'ar';
}

export interface LocalizedText {
  en: string;
  fr?: string;
  ar?: string;
  es?: string;
}

export function pickLocalized(text: LocalizedText | undefined, locale: Locale): string {
  if (!text) return '';
  return text[locale] || text.en || '';
}

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
  es: 'Español',
};

export interface UiDictionary {
  nav: {
    home: string;
    about: string;
    fabrics: string;
    finished: string;
    applications: string;
    export: string;
    contact: string;
    getQuote: string;
  };
  hero: {
    subtitle: string;
    h1: string;
    explore: string;
  };
  cta: {
    sendEnquiry: string;
    whatsapp: string;
    viewRange: string;
  };
}

export const UI_STRINGS: Record<Locale, UiDictionary> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      fabrics: 'Fabrics',
      finished: 'Finished Products',
      applications: 'Applications',
      export: 'Export',
      contact: 'Contact Us',
      getQuote: 'Get a quote',
    },
    hero: {
      subtitle: 'Polyester, Viscose, Nylon & Blended Woven Fabrics',
      h1: 'Woven Fabric Manufacturer & Exporter in India',
      explore: 'Explore',
    },
    cta: {
      sendEnquiry: 'Send Bulk Enquiry',
      whatsapp: 'WhatsApp',
      viewRange: 'View Range',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      fabrics: 'Tissus',
      finished: 'Produits Finis',
      applications: 'Applications',
      export: 'Exportation',
      contact: 'Contact',
      getQuote: 'Demander un devis',
    },
    hero: {
      subtitle: 'Tissus Polyester, Viscose, Nylon & Mélangés',
      h1: 'Fabricant & Exportateur de Tissus Tissés en Inde',
      explore: 'Explorer',
    },
    cta: {
      sendEnquiry: 'Envoyer une Demande',
      whatsapp: 'WhatsApp',
      viewRange: 'Voir la Gamme',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      fabrics: 'الأقمشة',
      finished: 'المنتجات الجاهزة',
      applications: 'التطبيقات',
      export: 'التصدير',
      contact: 'اتصل بنا',
      getQuote: 'طلب عرض سعر',
    },
    hero: {
      subtitle: 'أقمشة البوليستر والفيسكوز والنايلون والمخلوطة المنسوجة',
      h1: 'مصنع ومصدر للأقمشة المنسوجة في الهند',
      explore: 'استكشف',
    },
    cta: {
      sendEnquiry: 'إرسال طلب جملة',
      whatsapp: 'واتساب',
      viewRange: 'عرض التشكيلة',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre Nosotros',
      fabrics: 'Tejidos',
      finished: 'Productos Terminados',
      applications: 'Aplicaciones',
      export: 'Exportación',
      contact: 'Contacto',
      getQuote: 'Solicitar cotización',
    },
    hero: {
      subtitle: 'Tejidos de Poliéster, Viscosa, Nailon y Mezclas',
      h1: 'Fabricante y Exportador de Tejidos en India',
      explore: 'Explorar',
    },
    cta: {
      sendEnquiry: 'Enviar Consulta',
      whatsapp: 'WhatsApp',
      viewRange: 'Ver Gama',
    },
  },
};
