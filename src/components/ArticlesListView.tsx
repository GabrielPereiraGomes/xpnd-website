import React from 'react';
import { ArrowRight, ArrowUpRight, Clock, Calendar } from 'lucide-react';
import { Locale, getLocalizedPath } from '../site.config';
import { ARTICLES, getArticleUrlPath } from '../data/articles';

interface ArticlesListViewProps {
  locale: Locale;
  onNavigate: (path: string, hash?: string) => void;
}

export const ArticlesListView: React.FC<ArticlesListViewProps> = ({
  locale,
  onNavigate,
}) => {
  const isPt = locale === 'pt';
  const contactAnchor = isPt ? '#contato' : '#contact';
  const homePath = getLocalizedPath(locale);

  return (
    <div className="pt-28 sm:pt-36 pb-24">
      {/* Editorial Header */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-14 border-b border-[#1A1817]/[0.08]">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#F3EFEA] px-3.5 py-1.5 border border-[#1A1817]/[0.08] mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3F6A58]" aria-hidden="true" />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#5E4B43]">
            {isPt ? 'XPND Editorial · Campo & Arquitetura' : 'XPND Editorial · Field Notes & Architecture'}
          </span>
        </div>

        <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#1A1817] max-w-3xl [text-wrap:balance]">
          {isPt ? 'Análises práticas sobre ' : 'Practical breakdowns on '}
          <span className="font-serif italic font-medium text-[#5E4B43]">
            {isPt ? 'agentes de IA e operação real.' : 'AI agents & real operations.'}
          </span>
        </h1>

        <p className="mt-5 font-body text-base sm:text-lg leading-[1.65] text-[#5C5A58] max-w-[62ch] [text-wrap:pretty]">
          {isPt
            ? 'Sinal acima do ruído. Guias testados na prática por Gabriel Gomes (CEO da XPND) sobre agentes autônomos, arquitetura privada, automação e soberania de dados.'
            : 'Signal over noise. Field-tested playbooks by Gabriel Gomes (CEO, XPND) on autonomous agents, private workflows, automation, and data sovereignty.'}
        </p>
      </section>

      {/* Articles Index */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pt-12">
        <div className="divide-y divide-[#1A1817]/[0.08]">
          {ARTICLES.map((entry) => {
            const content = entry[locale];
            const url = getArticleUrlPath(locale, entry);
            return (
              <article key={entry.id} className="py-10 first:pt-2 group">
                <a
                  href={url}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(url);
                  }}
                  className="block rounded-[24px] -mx-4 px-4 py-6 sm:-mx-6 sm:px-6 transition-colors duration-200 hover:bg-[#F3EFEA]/75"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.05em] text-[#5E4B43]">
                      {content.category}
                    </span>
                    <span className="text-[#D4C0AC]" aria-hidden="true">/</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5A58] tabular-nums">
                      <Calendar size={13} className="text-[#8B746B]" />
                      {content.publishedLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5A58] tabular-nums">
                      <Clock size={13} className="text-[#8B746B]" />
                      {content.readTime}
                    </span>
                  </div>

                  <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-[1.18] text-[#1A1817] group-hover:text-[#5E4B43] transition-colors duration-200 max-w-3xl [text-wrap:balance]">
                    {content.title}
                  </h2>

                  <p className="mt-3.5 font-body text-base leading-[1.65] text-[#5C5A58] max-w-[65ch] [text-wrap:pretty]">
                    {content.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={entry.author.avatar}
                        alt={entry.author.name}
                        width={36}
                        height={36}
                        className="h-9 w-9 rounded-full object-cover border border-[#1A1817]/[0.10]"
                      />
                      <div className="leading-tight">
                        <p className="font-sans text-sm font-semibold text-[#1A1817]">
                          {entry.author.name}
                        </p>
                        <p className="font-mono text-xs text-[#5C5A58]">
                          {entry.author.roleByLocale[locale]} · {entry.author.handle}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#1A1817] group-hover:text-[#5E4B43] transition-colors duration-150">
                      <span>{isPt ? 'Ler artigo completo' : 'Read full guide'}</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quiet Diagnostic Band */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 mt-12">
        <div className="rounded-[28px] bg-[#F3EFEA] border border-[#1A1817]/[0.08] p-7 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#5E4B43] mb-2">
              {isPt ? 'Implementação Privada XPND' : 'XPND Private Implementation'}
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1A1817]">
              {isPt
                ? 'Quer essa disciplina de IA rodando com segurança na sua empresa?'
                : 'Want this level of AI discipline running privately inside your company?'}
            </h2>
            <p className="mt-2 font-body text-sm sm:text-base text-[#5C5A58] leading-[1.6]">
              {isPt
                ? 'Estruturamos fluxos privados de IA e treinamento personalizado para equipes de 3 a 30 pessoas.'
                : 'We design private AI workflows and custom 1-on-1 team training for 3–30 person companies.'}
            </p>
          </div>
          <a
            href={`${homePath}${contactAnchor}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(homePath, contactAnchor);
            }}
            className="editorial-btn-pill shrink-0 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1A1817] px-6 font-sans text-sm font-semibold text-[#F9F8F6] hover:bg-[#5E4B43]"
          >
            <span>{isPt ? 'Agendar diagnóstico' : 'Book a diagnostic'}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default ArticlesListView;
