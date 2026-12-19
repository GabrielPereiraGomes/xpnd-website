/**
 * XPND — Centralized Configuration (Links, Contacts, Routes & Hero Sequence)
 */

export type Locale = 'en' | 'pt';
export type PageView = 'home' | 'not-found';

const WHATSAPP_NUMBER = '5547991247390';

export const WHATSAPP_DEFAULT_MESSAGES: Record<Locale, string> = {
  en: 'Hi XPND team, I would like information about private AI implementation and team training for my company.',
  pt: 'Fala time da XPND, quero mais informações sobre implementação de IA e treinamento de equipe para a minha empresa.',
};

export const buildWhatsAppUrl = (customMessage?: string, locale: Locale = 'en') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    customMessage || WHATSAPP_DEFAULT_MESSAGES[locale]
  )}`;

export const getRouteForPath = (pathname: string): { locale: Locale; view: PageView } => {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/' || normalized === '/index.html') {
    return { locale: 'en', view: 'home' };
  }
  if (normalized === '/pt' || normalized === '/pt/index.html') {
    return { locale: 'pt', view: 'home' };
  }
  return {
    locale: normalized.startsWith('/pt') ? 'pt' : 'en',
    view: 'not-found',
  };
};

export const getLocalizedPath = (locale: Locale) => (locale === 'pt' ? '/pt' : '/');

export const siteConfig = {
  brand: {
    name: 'XPND',
    signatureDomain: 'XPND.COMPANY',
    domain: 'xpnd.company',
  },

  contacts: {
    emailGeneral: 'contato@xpnd.company',
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappDisplay: '+55 (47) 99124-7390',
  },

  social: {
    instagram: 'https://instagram.com/xpnd.company',
    youtube: 'https://youtube.com/@xpndcompany',
  },

  rdStation: {
    conversionIdentifier: 'diagnostico-xpnd-site',
    webhookUrl: '/api/diagnostic',
    fallbackMailto: 'contato@xpnd.company',
  },

  heroAnimation: {
    wordsByLocale: {
      en: ['AI', 'Business', 'Workflows', 'Agents', 'Taste', 'Growth', 'Company'],
      pt: ['AI', 'Negócios', 'Automações', 'Agentes', 'Taste', 'Growth', 'Company'],
    } as Record<Locale, string[]>,
    initialDelay: 0.15,
    durationPerWord: 0.28,
    pauseBetweenWords: 0.16,
  },
};

export default siteConfig;
