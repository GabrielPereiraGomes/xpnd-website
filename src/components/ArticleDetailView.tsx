import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  AlertTriangle,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { Locale, getLocalizedPath } from '../site.config';
import { ArticleEntry, getArticlesBasePath } from '../data/articles';

interface ArticleDetailViewProps {
  locale: Locale;
  article: ArticleEntry;
  onNavigate: (path: string, hash?: string) => void;
}

export const ArticleDetailView: React.FC<ArticleDetailViewProps> = ({
  locale,
  article,
  onNavigate,
}) => {
  const isPt = locale === 'pt';
  const content = article[locale];
  const basePath = getArticlesBasePath(locale);
  const homePath = getLocalizedPath(locale);
  const contactAnchor = isPt ? '#contato' : '#contact';

  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <div className="pt-28 sm:pt-36 pb-24">
      {/* Subtle Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#3F6A58] transition-[width] duration-100"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <a
            href={basePath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(basePath);
            }}
            className="editorial-press inline-flex items-center gap-2 rounded-full bg-[#F3EFEA] px-3.5 py-1.5 border border-[#1A1817]/[0.08] font-sans text-xs font-semibold text-[#1A1817] hover:bg-[#E5D4C0]/60 transition-colors duration-150"
          >
            <ArrowLeft size={14} />
            <span>{isPt ? 'Todos os artigos' : 'All articles'}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="editorial-press inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 border border-[#1A1817]/[0.09] font-mono text-xs font-medium text-[#5C5A58] hover:text-[#1A1817] transition-colors duration-150"
          >
            {copiedLink ? <Check size={13} className="text-[#3F6A58]" /> : <Share2 size={13} />}
            <span>{copiedLink ? (isPt ? 'Link copiado' : 'Link copied') : (isPt ? 'Copiar link' : 'Share')}</span>
          </button>
        </div>

        {/* Meta & Title */}
        <header className="pb-8 border-b border-[#1A1817]/[0.08]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#5E4B43]">
              {content.category}
            </span>
            <span className="text-[#D4C0AC]" aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5A58] tabular-nums">
              <Calendar size={13} className="text-[#8B746B]" />
              <time dateTime={article.publishedIso}>{content.publishedLabel}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5A58] tabular-nums">
              <Clock size={13} className="text-[#8B746B]" />
              {content.readTime}
            </span>
          </div>

          <h1 className="font-sans text-3xl sm:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#1A1817] [text-wrap:balance]">
            {content.title}
          </h1>

          {/* Author Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover border border-[#1A1817]/[0.10]"
              />
              <div className="leading-tight">
                <p className="font-sans text-sm font-bold text-[#1A1817]">
                  {article.author.name}
                </p>
                <p className="font-mono text-xs text-[#5C5A58] mt-0.5">
                  {article.author.roleByLocale[locale]} ·{' '}
                  <a
                    href={article.author.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5E4B43] underline decoration-[#D4C0AC] underline-offset-4 hover:text-[#1A1817]"
                  >
                    {article.author.handle}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {content.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F3EFEA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#5E4B43] border border-[#1A1817]/[0.06]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Body Content */}
        <div className="mt-10 space-y-6">
          {content.blocks.map((block, index) => {
            if (block.type === 'p') {
              return (
                <p
                  key={index}
                  className="font-body text-[1.0625rem] leading-[1.72] text-[#2C2927] max-w-[68ch] [text-wrap:pretty]"
                >
                  {block.text}
                </p>
              );
            }

            if (block.type === 'h2') {
              return (
                <h2
                  key={index}
                  id={block.id}
                  className="pt-6 font-sans text-2xl sm:text-[1.7rem] font-bold tracking-[-0.025em] leading-[1.2] text-[#1A1817] border-t border-[#1A1817]/[0.07] first:border-t-0"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === 'h3') {
              return (
                <h3
                  key={index}
                  className="pt-2 font-sans text-lg sm:text-xl font-bold tracking-[-0.015em] leading-[1.3] text-[#1A1817]"
                >
                  {block.text}
                </h3>
              );
            }

            if (block.type === 'list') {
              return (
                <ul key={index} className="space-y-3 pl-1 max-w-[68ch]">
                  {block.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 font-body text-[1.02rem] leading-[1.68] text-[#2C2927]"
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5E4B43]"
                        aria-hidden="true"
                      />
                      <span>
                        {item.bold && (
                          <strong className="font-semibold text-[#1A1817]">{item.bold} </strong>
                        )}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            }

            if (block.type === 'ordered') {
              return (
                <ol key={index} className="space-y-3.5 max-w-[68ch]">
                  {block.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 font-body text-[1.02rem] leading-[1.68] text-[#2C2927]"
                    >
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3EFEA] border border-[#1A1817]/[0.10] font-mono text-xs font-semibold text-[#5E4B43] tabular-nums">
                        {i + 1}
                      </span>
                      <span>
                        {item.bold && (
                          <strong className="font-semibold text-[#1A1817]">{item.bold} </strong>
                        )}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ol>
              );
            }

            if (block.type === 'callout') {
              return (
                <aside
                  key={index}
                  className="my-6 rounded-[20px] bg-[#F3EFEA] border border-[#1A1817]/[0.08] p-5 sm:p-6"
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#5E4B43] mb-2">
                    {block.label}
                  </p>
                  <p className="font-body text-base leading-[1.68] text-[#1A1817] [text-wrap:pretty]">
                    {block.text}
                  </p>
                </aside>
              );
            }

            if (block.type === 'image') {
              return (
                <figure key={index} className="my-8">
                  <img
                    src={block.src}
                    alt={block.alt}
                    loading="lazy"
                    className="w-full rounded-[16px] border border-[#1A1817]/[0.09] bg-[#F9F8F6]"
                  />
                  {block.caption && (
                    <figcaption className="mt-2.5 font-mono text-xs text-[#5C5A58]">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              );
            }

            if (block.type === 'code') {
              return (
                <div
                  key={index}
                  className="my-6 overflow-hidden rounded-[20px] bg-[#1A1817] text-[#F9F8F6] border border-[#1A1817]"
                >
                  <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-white/[0.10]">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#7CC9A8]" aria-hidden="true" />
                      <span className="font-mono text-xs font-medium text-[#E5D4C0]">
                        {block.filename}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(block.code)}
                      className="editorial-press inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] px-3 py-1 font-mono text-xs font-medium text-[#F9F8F6] transition-colors duration-150"
                    >
                      {copiedCode ? (
                        <>
                          <Check size={13} className="text-[#7CC9A8]" />
                          <span>{isPt ? 'Copiado' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>{isPt ? 'Copiar template' : 'Copy template'}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-5 overflow-x-auto font-mono text-[0.84rem] leading-[1.7] text-[#F3EFEA] whitespace-pre-wrap">
                    <code>{block.code}</code>
                  </pre>
                  {block.caption && (
                    <div className="px-5 py-3 border-t border-white/[0.08] bg-white/[0.03]">
                      <p className="font-mono text-xs text-[#C4BEB7]">{block.caption}</p>
                    </div>
                  )}
                </div>
              );
            }

            if (block.type === 'comparison') {
              return (
                <div
                  key={index}
                  className="my-6 grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <div className="rounded-[20px] bg-white border border-[#1A1817]/[0.08] p-5 sm:p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle2 size={16} className="text-[#3F6A58] shrink-0" />
                      <h3 className="font-sans text-sm font-bold uppercase tracking-[0.04em] text-[#1A1817]">
                        {block.leftTitle}
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {block.leftItems.map((item, i) => (
                        <li
                          key={i}
                          className="font-body text-sm leading-[1.6] text-[#2C2927] flex items-start gap-2.5"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3F6A58] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[20px] bg-[#F3EFEA] border border-[#1A1817]/[0.08] p-5 sm:p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertTriangle size={16} className="text-[#A8443A] shrink-0" />
                      <h3 className="font-sans text-sm font-bold uppercase tracking-[0.04em] text-[#1A1817]">
                        {block.rightTitle}
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {block.rightItems.map((item, i) => (
                        <li
                          key={i}
                          className="font-body text-sm leading-[1.6] text-[#2C2927] flex items-start gap-2.5"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8443A] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }

            if (block.type === 'tracks') {
              return (
                <div key={index} className="my-6 divide-y divide-[#1A1817]/[0.08] rounded-[24px] bg-[#F3EFEA] border border-[#1A1817]/[0.08]">
                  {block.items.map((track) => (
                    <div key={track.num} className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
                        <span className="font-mono text-xs font-semibold text-[#5E4B43] tabular-nums">
                          {track.num}
                        </span>
                        <h4 className="font-sans text-base sm:text-lg font-bold text-[#1A1817]">
                          {track.title}
                        </h4>
                        <span className="font-mono text-xs text-[#5C5A58]">
                          · {track.subtitle}
                        </span>
                      </div>
                      <ul className="space-y-2 pl-0 sm:pl-7">
                        {track.bullets.map((b, i) => (
                          <li
                            key={i}
                            className="font-body text-sm sm:text-[0.97rem] leading-[1.62] text-[#2C2927] flex items-start gap-2.5"
                          >
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5E4B43] shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              );
            }

            return null;
          })}
        </div>

        {/* Closing Discussion Prompt */}
        <div className="mt-12 pt-8 border-t border-[#1A1817]/[0.10]">
          <p className="font-serif italic text-xl sm:text-2xl leading-[1.45] text-[#1A1817]">
            {content.closingQuestion}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={article.author.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-btn-pill inline-flex h-10 items-center gap-2 rounded-full bg-[#1A1817] px-5 font-sans text-xs font-semibold text-[#F9F8F6] hover:bg-[#5E4B43]"
            >
              <span>
                {isPt ? `Continuar a conversa no X (${article.author.handle})` : `Join the discussion on X (${article.author.handle})`}
              </span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Quiet XPND CTA */}
        <section className="mt-14 rounded-[28px] bg-[#F3EFEA] border border-[#1A1817]/[0.08] p-7 sm:p-9">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#5E4B43] mb-2">
            XPND · {isPt ? 'Assessoria & Treinamento de IA' : 'Private AI Advisory & Training'}
          </p>
          <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1A1817]">
            {isPt
              ? 'Precisa implementar fluxos privados de IA na sua empresa sem virar refém de ferramentas?'
              : 'Need private AI workflows running inside your company without vendor lock-in?'}
          </h2>
          <p className="mt-2.5 font-body text-sm sm:text-base text-[#5C5A58] leading-[1.6] max-w-[58ch]">
            {isPt
              ? 'A XPND estrutura agentes internos, automações e treinamento 1-a-1 para equipes de 3 a 30 pessoas com isolamento de dados (GDPR e LGPD).'
              : 'XPND designs private AI agents, operational workflows, and custom 1-on-1 team training for 3–30 person companies with strict GDPR & LGPD data isolation.'}
          </p>
          <div className="mt-5">
            <a
              href={`${homePath}${contactAnchor}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(homePath, contactAnchor);
              }}
              className="editorial-btn-pill inline-flex h-11 items-center gap-2 rounded-full bg-[#1A1817] px-6 font-sans text-sm font-semibold text-[#F9F8F6] hover:bg-[#5E4B43]"
            >
              <span>{isPt ? 'Agendar sessão de diagnóstico' : 'Book a 45-min diagnostic'}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </article>
    </div>
  );
};

export default ArticleDetailView;
