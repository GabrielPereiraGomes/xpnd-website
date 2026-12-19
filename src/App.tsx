import React, { useState, useEffect, useCallback } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import HeroStage from './components/HeroStage';
import StickyShowcaseSection from './components/StickyShowcaseSection';
import MethodBentoSection from './components/MethodBentoSection';
import SecuritySection from './components/SecuritySection';
import FormatsSection from './components/FormatsSection';
import AboutSection from './components/AboutSection';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
import NotFoundView from './components/NotFoundView';
import Footer from './components/Footer';
import { HeaderLogoVariant } from './components/BrandMark';
import { useLenisScroll, getLenis } from './hooks/useLenisScroll';
import { getRouteForPath, Locale, PageView } from './site.config';
import { enDictionary } from './i18n/en';
import { ptDictionary } from './i18n/pt';

const resolveLogoVariant = (): HeaderLogoVariant => {
  if (typeof window === 'undefined') return 'fluffy-bare';
  const param = new URLSearchParams(window.location.search).get('logo');
  if (param === 'fluffy-capsule' || param === 'fluffy-bare' || param === 'flat-carbon') {
    return param;
  }
  return 'fluffy-bare';
};

export const App: React.FC = () => {
  const [route, setRoute] = useState<{ locale: Locale; view: PageView }>(() =>
    getRouteForPath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [logoVariant] = useState<HeaderLogoVariant>(() => resolveLogoVariant());

  useLenisScroll();

  const dict = route.locale === 'pt' ? ptDictionary : enDictionary;
  const contactAnchor = `#${dict.contact.sectionId}`;
  const systemAnchor = `#${dict.showcase.sectionId}`;

  // Keep <html lang>, <title>, and <meta name="description"> synchronized on client navigation
  useEffect(() => {
    document.documentElement.lang = route.locale === 'pt' ? 'pt-BR' : 'en';

    const title = route.view === 'not-found' ? `404 — XPND` : dict.meta.title;
    const description = dict.meta.description;

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => window.clearTimeout(timer);
  }, [route.locale, route.view, dict.meta]);

  // Browser Back/Forward support
  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteForPath(window.location.pathname));
      window.setTimeout(() => ScrollTrigger.refresh(), 100);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to initial hash on load immediately (prevents headless/deep-link scroll delay)
  useEffect(() => {
    if (window.location.hash && window.location.hash.length > 1) {
      const targetHash = window.location.hash;
      const timer = window.setTimeout(() => {
        const el = document.querySelector(targetHash) as HTMLElement | null;
        if (!el) return;
        const lenis = getLenis();
        if (lenis) {
          lenis.scrollTo(el, { offset: -80, immediate: true });
        } else {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top });
        }
        ScrollTrigger.refresh();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const handleNavigate = useCallback((path: string, hash?: string) => {
    const targetPath = path || '/';
    const normalizedHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    const nextUrl = `${targetPath}${window.location.search}${normalizedHash}`;

    if (window.location.pathname !== targetPath || window.location.hash !== normalizedHash) {
      window.history.pushState({}, '', nextUrl);
    }

    setRoute(getRouteForPath(targetPath));

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        ScrollTrigger.refresh();
        const lenis = getLenis();
        if (normalizedHash) {
          const el = document.querySelector(normalizedHash);
          if (el && lenis) {
            lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 0.9 });
            return;
          }
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        if (lenis) {
          lenis.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo({ top: 0 });
        }
      }, 80);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1817] font-body selection:bg-[#5E4B43] selection:text-[#F9F8F6] overflow-x-clip">
      <Header
        locale={route.locale}
        view={route.view}
        copy={dict.nav}
        contactAnchor={contactAnchor}
        onNavigate={handleNavigate}
        logoVariant={logoVariant}
      />

      <main id="main-content" className="w-full overflow-x-clip">
        {route.view === 'home' && (
          <>
            <HeroStage
              locale={route.locale}
              copy={dict.hero}
              systemAnchor={systemAnchor}
              contactAnchor={contactAnchor}
            />
            <StickyShowcaseSection copy={dict.showcase} contactAnchor={contactAnchor} />
            <MethodBentoSection copy={dict.method} />
            <SecuritySection copy={dict.security} />
            <FormatsSection
              locale={route.locale}
              copy={dict.formats}
              contactAnchor={contactAnchor}
            />
            <AboutSection copy={dict.about} contactAnchor={contactAnchor} />
            <FaqSection copy={dict.faq} />
            <FinalCtaSection locale={route.locale} copy={dict.contact} />
          </>
        )}

        {route.view === 'not-found' && (
          <NotFoundView
            copy={dict.notFound}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        locale={route.locale}
        view={route.view}
        copy={dict.footer}
        privacyCopy={dict.privacyModal}
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export default App;
