import React from 'react';
import { ArrowRight, ArrowUpRight, Clock, Calendar, FileText, Compass } from 'lucide-react';
import { Locale, getLocalizedPath } from '../site.config';
import { ARTICLES, ArticleBlock, getArticleUrlPath } from '../data/articles';
import { TactileIcon } from './TactileIcon';

interface ArticlesListViewProps {
  locale: Locale;
  onNavigate: (path: string, hash?: string) => void;
}

const findCoverImage = (blocks: ArticleBlock[]) =>
  blocks.find(
    (b): b is Extract<ArticleBlock, { type: 'image' }> =>
      b.type === 'image' && b.src.includes('capa-')
  );

export const ArticlesListView: React.FC<ArticlesListViewProps> = ({
  locale,
  onNavigate,
}) => {
  const isPt = locale === 'pt';
  const contactAnchor = isPt ? '#contato' : '#contact';
  const homePath = getLocalizedPath(locale);

  const [featuredArticle, ...restArticles] = ARTICLES;

  return (
    <div className="pt-28 sm:pt-36 pb-24 sm:pb-32 bg-[#F9F8F6]">
      {/* Editorial Header — Pure Apple Bicolor Display */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="inline-flex items-center gap-2 rounded-full apple-btn-secondary px-4 py-1.5 mb-6">
          <span className="h-2 w-2 rounded-full bg-[#3F6A58]" aria-hidden="true" />
          <span className="font-sans text-xs font-semibold tracking-tight text-[#4A3A33]">
            {isPt ? 'XPND Editorial · Campo & Arquitetura' : 'XPND Editorial · Field Notes & Architecture'}
          </span>
        </div>

        <h1 className="font-sans text-[34px] sm:text-[50px] lg:text-[58px] font-extrabold tracking-[-0.036em] leading-[1.05] text-[#1A1817] max-w-4xl">
          <span>{isPt ? 'Ensaios e análises.' : 'Essays and field notes.'}</span>{' '}
          <span className="text-[#7A726B]">
            {isPt
              ? 'IA aplicada, fluxos privados e bom gosto.'
              : 'Applied AI, private systems, and taste.'}
          </span>
        </h1>

        <p className="mt-5 font-body text-base sm:text-lg leading-relaxed text-[#5C5A58] max-w-[58ch]">
          {isPt
            ? 'Sinal acima do ruído. Guias práticos por Gabriel Gomes sobre operação com agentes, soberania de dados e construção de marca.'
            : 'Signal over noise. Field-tested breakdowns by Gabriel Gomes on agent operations, data sovereignty, and brand craft.'}
        </p>
      </section>

      {/* Featured Lead Essay (Apple Newsroom Panoramic Card) */}
      {featuredArticle && (() => {
        const content = featuredArticle[locale];
        const url = getArticleUrlPath(locale, featuredArticle);
        const cover = findCoverImage(content.blocks);

        return (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 mb-8">
            <article>
              <a
                href={url}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(url);
                }}
                className="group block rounded-[32px] mineral-card mineral-card-interactive p-3.5 sm:p-5"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">
                  {cover && (
                    <div className="lg:col-span-6">
                      <div className="relative aspect-[16/10] w-full rounded-[22px] overflow-hidden bg-[#EAE4DC] optical-img-frame">
                        <img
                          src={cover.src}
                          alt={cover.alt}
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-apple group-hover:scale-[1.02] select-none"
                        />
                      </div>
                    </div>
                  )}

                  <div className={`${cover ? 'lg:col-span-6' : 'lg:col-span-12'} px-2 sm:px-3 py-2`}>
                    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 mb-4">
                      <span className="rounded-full bg-[#F3EFEA] px-3 py-1 font-mono text-[11px] font-semibold text-[#5E4B43]">
                        {content.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7A726B] tabular-nums">
                        <Calendar size={13} />
                        {content.publishedLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7A726B] tabular-nums">
                        <Clock size={13} />
                        {content.readTime}
                      </span>
                    </div>

                    <h2 className="font-sans text-2xl sm:text-[30px] font-extrabold tracking-[-0.028em] leading-[1.15] text-[#1A1817] group-hover:text-[#5E4B43] transition-colors duration-200 mb-3.5">
                      {content.title}
                    </h2>

                    <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C5A58] mb-6 max-w-[60ch]">
                      {content.excerpt}
                    </p>

                    <div className="pt-5 border-t border-[#1A1817]/[0.07] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={featuredArticle.author.avatar}
                          alt={featuredArticle.author.name}
                          width={38}
                          height={38}
                          className="h-9 w-9 rounded-full object-cover optical-img-frame"
                        />
                        <div className="leading-tight">
                          <p className="font-sans text-xs sm:text-sm font-bold text-[#1A1817]">
                            {featuredArticle.author.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#7A726B]">
                            {featuredArticle.author.roleByLocale[locale]} · {featuredArticle.author.handle}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#1A1817] group-hover:text-[#5E4B43] transition-colors duration-150">
                        <span>{isPt ? 'Ler ensaio' : 'Read essay'}</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            </article>
          </section>
        );
      })()}

      {/* Archive Grid — Elevated Ceramic Cards */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6">
          {restArticles.map((entry) => {
            const content = entry[locale];
            const url = getArticleUrlPath(locale, entry);
            const cover = findCoverImage(content.blocks);

            return (
              <article key={entry.id}>
                <a
                  href={url}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(url);
                  }}
                  className="group block rounded-[28px] mineral-card mineral-card-interactive p-5 sm:p-7"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                    <div className={cover ? 'lg:col-span-8' : 'lg:col-span-12'}>
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 mb-3.5">
                        {!cover && <TactileIcon icon={FileText} tone="ceramic" size="sm" />}
                        <span className="rounded-full bg-[#F3EFEA] px-3 py-1 font-mono text-[11px] font-semibold text-[#5E4B43]">
                          {content.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7A726B] tabular-nums">
                          <Calendar size={13} />
                          {content.publishedLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7A726B] tabular-nums">
                          <Clock size={13} />
                          {content.readTime}
                        </span>
                      </div>

                      <h2 className="font-sans text-xl sm:text-2xl font-extrabold tracking-[-0.025em] leading-[1.18] text-[#1A1817] group-hover:text-[#5E4B43] transition-colors duration-200 max-w-3xl mb-2.5">
                        {content.title}
                      </h2>

                      <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C5A58] max-w-[64ch] mb-5">
                        {content.excerpt}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#1A1817]/[0.07]">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={entry.author.avatar}
                            alt={entry.author.name}
                            width={32}
                            height={32}
                            className="h-8 w-8 rounded-full object-cover optical-img-frame"
                          />
                          <span className="font-sans text-xs font-semibold text-[#1A1817]">
                            {entry.author.name}
                          </span>
                          <span className="font-mono text-[11px] text-[#7A726B]">
                            · {entry.author.handle}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#1A1817] group-hover:text-[#5E4B43] transition-colors duration-150">
                          <span>{isPt ? 'Ler completo' : 'Read full guide'}</span>
                          <ArrowRight
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </div>

                    {cover && (
                      <div className="lg:col-span-4 order-first lg:order-last">
                        <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden bg-[#EAE4DC] optical-img-frame">
                          <img
                            src={cover.src}
                            alt={cover.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-center transition-transform duration-500 ease-apple group-hover:scale-[1.025] select-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* Warm Champagne 1-on-1 Diagnostic Conversion Card */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 mt-14 sm:mt-16">
        <div className="rounded-[32px] mineral-card-featured p-7 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <TactileIcon icon={Compass} tone="oak" size="lg" className="hidden sm:inline-flex" />
            <div>
              <h2 className="font-sans text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-[#1A1817]">
                <span>
                  {isPt
                    ? 'Quer essa arquitetura na sua rotina?'
                    : 'Want this architecture running in your week?'}
                </span>{' '}
                <span className="text-[#7A726B]">
                  {isPt
                    ? 'Comece em uma conversa 1-on-1 de 45 minutos.'
                    : 'Start with a private 45-minute 1-on-1 diagnostic.'}
                </span>
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base text-[#5C5A58] leading-relaxed">
                {isPt
                  ? 'Desenhamos fluxos privados, posicionamento de marca e treinamento prático sob medida.'
                  : 'We build private workflows, brand positioning, and hands-on team coaching tailored to your stage.'}
              </p>
            </div>
          </div>

          <a
            href={`${homePath}${contactAnchor}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(homePath, contactAnchor);
            }}
            className="apple-btn-primary shrink-0 inline-flex h-[50px] items-center justify-center gap-2 rounded-full px-7 font-sans text-sm font-semibold"
          >
            <span>{isPt ? 'Agendar 1-on-1' : 'Book 1-on-1 call'}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default ArticlesListView;
