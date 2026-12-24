import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { Locale, PageView, getLocalizedPath } from '../site.config';
import { getArticleBySlug, getArticlesBasePath, getArticleUrlPath } from '../data/articles';
import { SiteDictionary } from '../i18n/types';
import { getLenis } from '../hooks/useLenisScroll';
import { BrazilFlagIcon, HeaderLogoMark, HeaderLogoVariant } from './BrandMark';

interface HeaderProps {
  locale: Locale;
  view: PageView;
  slug?: string;
  copy: SiteDictionary['nav'];
  contactAnchor: string;
  onNavigate: (path: string, hash?: string) => void;
  logoVariant?: HeaderLogoVariant;
}

export const Header: React.FC<HeaderProps> = ({
  locale,
  view,
  slug,
  copy,
  contactAnchor,
  onNavigate,
  logoVariant = 'fluffy-bare',
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(() => {
    if (view === 'articles' || view === 'article') {
      return copy.links.find((l) => l.type === 'route')?.href || copy.links[0]?.href || '#system';
    }
    return copy.links[0]?.href || '#system';
  });
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [pillAnimate, setPillAnimate] = useState(false);
  const pillInitializedRef = useRef(false);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (view === 'articles' || view === 'article') {
      const routeLink = copy.links.find((l) => l.type === 'route');
      if (routeLink) setActiveHref(routeLink.href);
    } else if (view === 'home') {
      const firstAnchor = copy.links.find((l) => l.type !== 'route');
      if (firstAnchor) setActiveHref(firstAnchor.href);
    }
  }, [view, locale, copy.links]);

  useEffect(() => {
    if (view !== 'home') return;

    const anchorItems = copy.links.filter((l) => l.type !== 'route');
    const sections = anchorItems
      .map((item) => ({ href: item.href, el: document.querySelector(item.href) }))
      .filter((item): item is { href: string; el: Element } => item.el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          const id = visibleEntries[0].target.getAttribute('id');
          if (id) setActiveHref(`#${id}`);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [view, copy.links]);

  useEffect(() => {
    const updatePill = () => {
      const activeEl = linkRefs.current[activeHref];
      if (!activeEl) return;

      setPillStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      });

      if (!pillInitializedRef.current) {
        pillInitializedRef.current = true;
        window.requestAnimationFrame(() => setPillAnimate(true));
      }
    };

    const rafId = window.requestAnimationFrame(updatePill);
    window.addEventListener('resize', updatePill);

    let observer: ResizeObserver | null = null;
    if (navContainerRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updatePill);
      observer.observe(navContainerRef.current);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updatePill).catch(() => undefined);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updatePill);
      observer?.disconnect();
    };
  }, [activeHref, locale, view]);

  const handleNavClick = (href: string, type: 'anchor' | 'route' = 'anchor') => {
    setMobileMenuOpen(false);
    setActiveHref(href);

    if (type === 'route') {
      onNavigate(href);
      return;
    }

    const homePath = getLocalizedPath(locale);
    if (view !== 'home') {
      onNavigate(homePath, href);
      return;
    }

    const lenis = getLenis();
    const el = document.querySelector(href);
    if (lenis && el) {
      lenis.scrollTo(el as HTMLElement, { offset: -84, duration: 1.0 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSwitchLocale = (targetLocale: Locale) => {
    setMobileMenuOpen(false);
    if (view === 'articles') {
      onNavigate(getArticlesBasePath(targetLocale));
      return;
    }
    if (view === 'article' && slug) {
      const currentEntry = getArticleBySlug(locale, slug);
      if (currentEntry) {
        onNavigate(getArticleUrlPath(targetLocale, currentEntry));
        return;
      }
      onNavigate(getArticlesBasePath(targetLocale));
      return;
    }
    onNavigate(getLocalizedPath(targetLocale));
  };

  const currentHomePath = getLocalizedPath(locale);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <a
        href="#main-content"
        className="fixed left-4 -top-20 z-[60] rounded-full bg-[#1A1817] px-4 py-2 text-xs font-semibold text-[#F9F8F6] transition-transform duration-150 focus:translate-y-[92px]"
      >
        {copy.skipToContent}
      </a>

      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 transition-[padding] duration-200 ease-apple ${
          scrolled ? 'pt-3 pb-2' : 'pt-4 pb-2'
        }`}
      >
        <div
          style={{
            boxShadow: scrolled
              ? '0 0 0 1px rgba(26, 24, 23, 0.07), inset 0 1px 0.5px rgba(255, 255, 255, 0.92), 0 4px 12px -2px rgba(26, 24, 23, 0.06), 0 18px 38px -12px rgba(26, 24, 23, 0.11)'
              : '0 0 0 1px rgba(26, 24, 23, 0.05), inset 0 1px 0.5px rgba(255, 255, 255, 0.85), 0 2px 8px -2px rgba(26, 24, 23, 0.04)',
          }}
          className={`flex h-14 items-center justify-between gap-2 sm:gap-3 rounded-full px-3.5 sm:px-5 transition-[background-color,box-shadow] duration-200 ease-apple ${
            scrolled
              ? 'bg-[#FFFFFF]/82 backdrop-blur-[22px] backdrop-saturate-[180%]'
              : 'bg-[#FFFFFF]/68 backdrop-blur-[16px] backdrop-saturate-[160%]'
          }`}
        >
          {/* Logo XPND */}
          <div className="flex items-center shrink-0">
            <a
              href={currentHomePath}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                if (view !== 'home') {
                  onNavigate(currentHomePath);
                  return;
                }
                const lenis = getLenis();
                if (lenis) lenis.scrollTo(0, { duration: 0.9 });
                else window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="editorial-press inline-flex items-center min-h-[40px] px-1 rounded-full transition-opacity duration-200 hover:opacity-85"
              aria-label="XPND Home"
            >
              <HeaderLogoMark variant={logoVariant} />
            </a>
          </div>

          {/* Segmented Pill Nav with Sliding Tactile Highlight */}
          <nav
            aria-label={locale === 'pt' ? 'Navegação principal' : 'Primary navigation'}
            className="hidden lg:flex items-center justify-center"
          >
            <div
              ref={navContainerRef}
              style={{
                boxShadow:
                  'inset 0 1px 2px rgba(26, 24, 23, 0.05), 0 0 0 1px rgba(26, 24, 23, 0.05)',
              }}
              className="relative inline-flex items-center rounded-full bg-[#F3EFEA]/90 p-1"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.opacity,
                  boxShadow:
                    '0 0 0 1px rgba(26, 24, 23, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.98), 0 2px 6px rgba(26, 24, 23, 0.08)',
                }}
                className={`pointer-events-none absolute left-0 top-1 bottom-1 rounded-full bg-white ${
                  pillAnimate
                    ? 'transition-[transform,width,opacity] duration-200 ease-apple'
                    : 'transition-none'
                }`}
              />
              {copy.links.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    ref={(el) => {
                      linkRefs.current[item.href] = el;
                    }}
                    href={item.type === 'route' ? item.href : `${currentHomePath}${item.href}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href, item.type);
                    }}
                    className={`relative z-10 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                      isActive ? 'text-[#1A1817]' : 'text-[#5C5A58] hover:text-[#1A1817]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Language Switcher + Specular CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={locale === 'pt' ? 'Seletor de idioma' : 'Language selector'}
              style={{
                boxShadow:
                  'inset 0 1px 2px rgba(26, 24, 23, 0.05), 0 0 0 1px rgba(26, 24, 23, 0.05)',
              }}
              className="inline-flex items-center rounded-full bg-[#F3EFEA]/90 p-0.5"
            >
              <button
                type="button"
                onClick={() => handleSwitchLocale('en')}
                aria-label={copy.switchToEnLabel}
                aria-pressed={locale === 'en'}
                className={`editorial-press inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-sans text-xs font-semibold transition-colors duration-150 min-h-[32px] ${
                  locale === 'en'
                    ? 'bg-white text-[#1A1817] shadow-subtle'
                    : 'text-[#5C5A58] hover:text-[#1A1817]'
                }`}
              >
                <span>EN</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchLocale('pt')}
                aria-label={copy.switchToPtLabel}
                aria-pressed={locale === 'pt'}
                className={`editorial-press inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-sans text-xs font-semibold transition-colors duration-150 min-h-[32px] ${
                  locale === 'pt'
                    ? 'bg-white text-[#1A1817] shadow-subtle'
                    : 'text-[#5C5A58] hover:text-[#1A1817]'
                }`}
              >
                <BrazilFlagIcon className="w-3.5 h-3.5 shrink-0" />
                <span>PT</span>
              </button>
            </div>

            <a
              href={`${currentHomePath}${contactAnchor}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(contactAnchor, 'anchor');
              }}
              className="hidden sm:inline-flex apple-btn-primary h-9 items-center justify-center gap-2 rounded-full px-4 font-sans text-xs font-semibold whitespace-nowrap"
            >
              <span>{copy.ctaLabel}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden apple-btn-secondary flex h-10 w-10 items-center justify-center rounded-full text-[#1A1817]"
              aria-label={copy.menuToggleLabel}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Frosted Sheet (Concentric 24px outer / 14px inner) */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-panel"
            className="lg:hidden mt-2.5 rounded-[24px] mineral-glass-lens p-2.5"
          >
            <nav className="flex flex-col gap-1 text-sm font-medium text-[#1A1817]">
              {copy.links.map((item) => (
                <a
                  key={item.href}
                  href={item.type === 'route' ? item.href : `${currentHomePath}${item.href}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, item.type);
                  }}
                  className={`rounded-[14px] px-4 py-3 transition-colors duration-150 ${
                    activeHref === item.href
                      ? 'bg-[#F3EFEA] font-semibold text-[#1A1817]'
                      : 'text-[#5C5A58] hover:bg-[#F3EFEA]/70 hover:text-[#1A1817]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2.5 mt-1 border-t border-[#1A1817]/[0.07] px-1.5 pb-1">
                <a
                  href={`${currentHomePath}${contactAnchor}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(contactAnchor, 'anchor');
                  }}
                  className="apple-btn-primary flex w-full h-11 items-center justify-center rounded-full font-sans font-semibold text-sm"
                >
                  <span>{copy.ctaMobileLabel}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
