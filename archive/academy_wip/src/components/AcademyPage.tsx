import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  Play,
  Search,
  BookOpen,
  Youtube,
} from 'lucide-react';
import { Locale, getLocalizedPath, siteConfig } from '../site.config';
import { ACADEMY_DATA, AcademyCourse, AcademyLesson } from '../i18n/academyData';

interface AcademyPageProps {
  locale: Locale;
  contactAnchor: string;
  onNavigate: (path: string, hash?: string) => void;
}

const STORAGE_KEY = 'xpnd_academy_completed_exercises_v1';

export const AcademyPage: React.FC<AcademyPageProps> = ({
  locale,
  contactAnchor,
  onNavigate,
}) => {
  const academy = ACADEMY_DATA[locale];
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'foundations' | 'operations' | 'growth'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourseSlug, setActiveCourseSlug] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return new URLSearchParams(window.location.search).get('course');
  });
  const [activeLessonId, setActiveLessonId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return new URLSearchParams(window.location.search).get('lesson');
  });
  const [videoTab, setVideoTab] = useState<'summary' | 'transcript'>('summary');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedExercises));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [completedExercises]);

  const activeCourse: AcademyCourse | null = activeCourseSlug
    ? academy.courses.find((c) => c.slug === activeCourseSlug) || null
    : null;

  const activeLesson: AcademyLesson | null = activeCourse
    ? activeCourse.lessons.find((l) => l.id === activeLessonId) || activeCourse.lessons[0]
    : null;

  const filteredCourses = academy.courses.filter((course) => {
    const matchesCat = selectedCategory === 'all' || course.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.subtitle.toLowerCase().includes(q) ||
      course.lessons.some((l) => l.title.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  const syncQuery = (courseSlug: string | null, lessonId: string | null) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (courseSlug) params.set('course', courseSlug);
    else params.delete('course');
    if (lessonId) params.set('lesson', lessonId);
    else params.delete('lesson');
    const qs = params.toString();
    window.history.replaceState({}, '', `${window.location.pathname}${qs ? `?${qs}` : ''}`);
  };

  const openCourse = (course: AcademyCourse, lessonId?: string) => {
    const targetLessonId = lessonId || course.lessons[0].id;
    setActiveCourseSlug(course.slug);
    setActiveLessonId(targetLessonId);
    syncQuery(course.slug, targetLessonId);
    setVideoTab('summary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const toggleExerciseComplete = (id: string) => {
    setCompletedExercises((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const homePath = getLocalizedPath(locale, 'home');

  // COURSE + LESSON WORKSPACE (Modeled after academy.claude.com lesson view)
  if (activeCourse && activeLesson) {
    const currentIndex = activeCourse.lessons.findIndex((l) => l.id === activeLesson.id);
    const nextLesson =
      currentIndex >= 0 && currentIndex < activeCourse.lessons.length - 1
        ? activeCourse.lessons[currentIndex + 1]
        : null;

    return (
      <div className="w-full pt-28 pb-24 px-4 sm:px-6 bg-[#F9F8F6] min-h-screen">
        <div className="mx-auto max-w-6xl">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#1A1817]/[0.10]">
            <div className="flex flex-wrap items-center gap-2 font-body text-xs text-[#5C5A58]">
              <button
                type="button"
                onClick={() => {
                  setActiveCourseSlug(null);
                  setActiveLessonId(null);
                  syncQuery(null, null);
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-[#5E4B43] hover:text-[#1A1817] transition-colors py-1"
              >
                <ArrowLeft size={14} />
                <span>{academy.backToCatalog}</span>
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#1A1817] font-medium">{activeCourse.title}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#5E4B43]">
                {activeLesson.num}. {activeLesson.title}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3F6A58]/15 border border-[#3F6A58]/30 px-3 py-1 font-sans text-xs font-semibold text-[#2E5444]">
              {academy.freeBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sidebar: Course Curriculum */}
            <aside className="lg:col-span-4 rounded-[24px] bg-[#F3EFEA] border border-[#1A1817]/[0.09] p-5 sm:p-6 lg:sticky lg:top-24">
              <div className="pb-4 mb-4 border-b border-[#1A1817]/[0.10]">
                <span className="font-sans text-xs uppercase tracking-wider text-[#5E4B43] font-bold block mb-1">
                  {activeCourse.categoryLabel} · {activeCourse.totalDuration}
                </span>
                <h2 className="font-sans text-lg font-extrabold text-[#1A1817] leading-snug">
                  {activeCourse.title}
                </h2>
              </div>

              <div className="mb-3 font-sans text-xs font-bold uppercase tracking-wider text-[#5C5A58]">
                {academy.syllabusHeading}
              </div>

              <nav aria-label={academy.syllabusHeading} className="space-y-1.5">
                {activeCourse.lessons.map((lesson) => {
                  const isCurrent = lesson.id === activeLesson.id;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => {
                        setActiveLessonId(lesson.id);
                        setVideoTab('summary');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`editorial-press w-full text-left rounded-2xl px-3.5 py-3 transition-colors duration-150 border ${
                        isCurrent
                          ? 'bg-[#1A1817] text-[#F9F8F6] border-[#1A1817]'
                          : 'bg-white/80 text-[#1A1817] border-[#1A1817]/[0.08] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isCurrent ? 'text-[#E5D4C0]' : 'text-[#5E4B43]'
                          }`}
                        >
                          {lesson.num}
                        </span>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isCurrent ? 'text-[#C4BEB7]' : 'text-[#5C5A58]'
                          }`}
                        >
                          {lesson.duration}
                        </span>
                      </div>
                      <div className="font-sans text-sm font-semibold leading-snug">
                        {lesson.title}
                      </div>
                    </button>
                  );
                })}
              </nav>

              {/* What you will do checklist */}
              <div className="mt-6 pt-5 border-t border-[#1A1817]/[0.10]">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#5E4B43] mb-3">
                  {academy.whatYouWillDoHeading}
                </h3>
                <ul className="space-y-2 font-body text-xs text-[#1A1817]/80">
                  {activeCourse.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-[#3F6A58] shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Main Lesson Stage (Video -> Summary/Transcript -> Key Takeaways -> Exercises Below) */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h1 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#1A1817] mb-3">
                  {activeLesson.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 font-sans text-xs font-medium text-[#5C5A58]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={13} className="text-[#5E4B43]" />
                    <span>{activeLesson.duration}</span>
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen size={13} className="text-[#5E4B43]" />
                    <span>{activeLesson.type}</span>
                  </span>
                </div>
              </div>

              {/* 16:9 Video Stage + Summary / Transcript Panel (Matching academy.claude.com) */}
              <div className="xpnd-window rounded-[28px] overflow-hidden text-[#F9F8F6]">
                <div className="relative aspect-video w-full bg-[#12100F] flex flex-col items-center justify-center p-6 text-center border-b border-white/[0.10]">
                  {activeLesson.youtubeEmbedId ? (
                    <iframe
                      title={activeLesson.title}
                      src={`https://www.youtube.com/embed/${activeLesson.youtubeEmbedId}?rel=0`}
                      className="absolute inset-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="max-w-md space-y-4">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.10] border border-white/[0.18] text-[#E5D4C0]">
                        <Play size={22} />
                      </div>
                      <div className="font-sans text-lg font-bold text-white">
                        {activeLesson.num}. {activeLesson.title}
                      </div>
                      <p className="font-body text-xs text-[#C4BEB7] leading-relaxed">
                        {activeLesson.videoPlaceholderCaption}
                      </p>
                      <a
                        href={siteConfig.social.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-btn-pill inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 font-sans text-xs font-semibold text-white hover:bg-white/[0.15]"
                      >
                        <Youtube size={15} />
                        <span>@xpndcompany</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Summary / Transcript Toggle Bar */}
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.10]">
                    <span className="font-sans text-xs font-medium text-[#E5D4C0]">
                      {activeLesson.title} · {activeLesson.duration}
                    </span>

                    <div
                      role="tablist"
                      aria-label={locale === 'en' ? 'Video notes' : 'Notas da aula'}
                      className="inline-flex items-center rounded-full bg-white/[0.08] p-1 border border-white/[0.10]"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={videoTab === 'summary'}
                        onClick={() => setVideoTab('summary')}
                        className={`editorial-press rounded-full px-3.5 py-1 font-sans text-xs font-semibold transition-colors ${
                          videoTab === 'summary'
                            ? 'bg-[#F9F8F6] text-[#1A1817]'
                            : 'text-[#D6D1CA] hover:text-white'
                        }`}
                      >
                        {academy.summaryTab}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={videoTab === 'transcript'}
                        onClick={() => setVideoTab('transcript')}
                        className={`editorial-press rounded-full px-3.5 py-1 font-sans text-xs font-semibold transition-colors ${
                          videoTab === 'transcript'
                            ? 'bg-[#F9F8F6] text-[#1A1817]'
                            : 'text-[#D6D1CA] hover:text-white'
                        }`}
                      >
                        {academy.transcriptTab}
                      </button>
                    </div>
                  </div>

                  <p className="font-body text-sm sm:text-base text-[#D6D1CA] leading-relaxed">
                    {videoTab === 'summary' ? activeLesson.summary : activeLesson.transcript}
                  </p>
                </div>
              </div>

              {/* Key Takeaways */}
              <div className="pt-2">
                <h2 className="font-sans text-2xl font-extrabold tracking-tight text-[#1A1817] mb-4">
                  {academy.keyTakeawaysHeading}
                </h2>
                <ul className="space-y-3 border-t border-[#1A1817]/[0.10] pt-4">
                  {activeLesson.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-3 font-body text-base text-[#1A1817]/85 leading-relaxed">
                      <CheckCircle2 size={18} className="text-[#3F6A58] shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Exercises Below Video (Core academy.claude.com inspired section) */}
              <div className="rounded-[28px] bg-[#F3EFEA] border border-[#1A1817]/[0.10] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-sans text-2xl font-extrabold tracking-tight text-[#1A1817] mb-1.5">
                    {academy.exercisesHeading}
                  </h2>
                  <p className="font-body text-sm text-[#5C5A58]">
                    {academy.exercisesSubtitle}
                  </p>
                </div>

                <div className="divide-y divide-[#1A1817]/[0.10] border-t border-[#1A1817]/[0.10]">
                  {activeLesson.exercises.map((ex) => {
                    const isDone = Boolean(completedExercises[ex.id]);
                    const isCopied = copiedId === ex.id;
                    return (
                      <div key={ex.id} className="py-6 first:pt-5 last:pb-2 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <h3 className="font-sans text-lg font-bold text-[#1A1817]">
                            {ex.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => toggleExerciseComplete(ex.id)}
                            aria-pressed={isDone}
                            className={`editorial-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold border transition-colors min-h-[34px] ${
                              isDone
                                ? 'bg-[#3F6A58] text-[#F9F8F6] border-[#3F6A58]'
                                : 'bg-white text-[#1A1817] border-[#1A1817]/[0.16] hover:bg-[#1A1817] hover:text-white'
                            }`}
                          >
                            <Check size={13} />
                            <span>{isDone ? academy.completedBadge : academy.markCompleteBtn}</span>
                          </button>
                        </div>

                        <p className="font-body text-sm sm:text-base text-[#1A1817]/80 leading-relaxed">
                          {ex.instruction}
                        </p>

                        <p className="font-body text-xs font-medium text-[#5E4B43]">
                          → {ex.deliverable}
                        </p>

                        {ex.promptTemplate && (
                          <div className="rounded-2xl bg-[#1A1817] text-[#F9F8F6] p-4 sm:p-5 mt-3">
                            <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/[0.10]">
                              <span className="font-mono text-xs text-[#E5D4C0]">
                                xpnd.template
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopyPrompt(ex.id, ex.promptTemplate!)}
                                className="editorial-press inline-flex items-center gap-1.5 rounded-full bg-white/[0.10] px-3 py-1 font-sans text-xs font-semibold text-white hover:bg-white/[0.18]"
                              >
                                {isCopied ? <Check size={12} /> : <ClipboardCopy size={12} />}
                                <span>{isCopied ? academy.copiedPromptBtn : academy.copyPromptBtn}</span>
                              </button>
                            </div>
                            <pre className="font-mono text-xs sm:text-sm text-[#F9F8F6]/90 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                              {ex.promptTemplate}
                            </pre>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Next Lesson / Team Training Bridge */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4">
                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveLessonId(nextLesson.id);
                      setVideoTab('summary');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="editorial-btn-pill inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-[#1A1817] px-6 font-sans text-sm font-semibold text-[#F9F8F6] hover:bg-[#5E4B43]"
                  >
                    <span>
                      {academy.nextLessonBtn}: {nextLesson.num}. {nextLesson.title}
                    </span>
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCourseSlug(null);
                      setActiveLessonId(null);
                    }}
                    className="editorial-btn-pill inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-[#1A1817]/[0.18] bg-white px-6 font-sans text-sm font-semibold text-[#1A1817] hover:bg-[#F3EFEA]"
                  >
                    <ArrowLeft size={16} />
                    <span>{academy.backToCatalog}</span>
                  </button>
                )}

                <a
                  href={`${homePath}${contactAnchor}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(homePath, contactAnchor);
                  }}
                  className="editorial-link font-sans text-sm font-semibold text-[#5E4B43] hover:text-[#1A1817] py-2"
                >
                  {academy.teamBannerCta} →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // COURSE CATALOG VIEW (/academy or /pt/academy)
  return (
    <div className="w-full pt-28 pb-24 px-4 sm:px-6 bg-[#F9F8F6] min-h-screen">
      <div className="mx-auto max-w-6xl">
        {/* Catalog Header */}
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F3EFEA] border border-[#1A1817]/[0.10] px-3.5 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-[#5E4B43] mb-5">
            {academy.badge}
          </span>
          <h1 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.08] text-[#1A1817] mb-4">
            {academy.headingLead}{' '}
            <span className="text-[#5E4B43] font-serif italic font-medium">
              {academy.headingAccent}
            </span>
          </h1>
          <p className="font-body text-base sm:text-lg text-[#5C5A58] leading-relaxed max-w-[60ch]">
            {academy.subtitle}
          </p>
        </div>

        {/* Search + Category Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#1A1817]/[0.10]">
          <div
            role="tablist"
            aria-label={locale === 'en' ? 'Course categories' : 'Categorias de cursos'}
            className="inline-flex flex-wrap gap-1.5 rounded-2xl sm:rounded-full bg-[#F3EFEA] p-1 border border-[#1A1817]/[0.08]"
          >
            {academy.categories.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`editorial-press rounded-full px-4 py-2 font-sans text-xs font-semibold transition-colors min-h-[36px] ${
                    active
                      ? 'bg-[#1A1817] text-[#F9F8F6] shadow-subtle'
                      : 'text-[#5C5A58] hover:text-[#1A1817]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C5A58]" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={academy.searchPlaceholder}
              aria-label={academy.searchPlaceholder}
              className="w-full rounded-full border border-[#1A1817]/[0.14] bg-white pl-10 pr-4 py-2.5 text-sm text-[#1A1817] focus:border-[#1A1817]"
            />
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="rounded-[28px] bg-[#F3EFEA] border border-[#1A1817]/[0.08] p-12 text-center">
            <p className="font-body text-base text-[#5C5A58] mb-4">{academy.emptySearchText}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="editorial-btn-pill rounded-full bg-[#1A1817] px-5 py-2.5 font-sans text-xs font-semibold text-[#F9F8F6]"
            >
              {academy.categories[0].label}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {filteredCourses.map((course) => (
              <article
                key={course.slug}
                className="editorial-card-hover flex flex-col justify-between rounded-[28px] bg-[#F3EFEA] border border-[#1A1817]/[0.09] p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#5E4B43]">
                      {course.categoryLabel}
                    </span>
                    <span className="rounded-full bg-[#3F6A58]/15 border border-[#3F6A58]/25 px-3 py-1 font-sans text-xs font-semibold text-[#2E5444]">
                      {academy.freeBadge}
                    </span>
                  </div>

                  <h2 className="font-sans text-xl font-extrabold tracking-tight text-[#1A1817] mb-2.5">
                    {course.title}
                  </h2>

                  <p className="font-body text-sm text-[#5C5A58] leading-relaxed mb-5">
                    {course.subtitle}
                  </p>

                  <div className="border-t border-[#1A1817]/[0.10] pt-4 mb-6 space-y-2">
                    {course.lessons.map((lesson) => (
                      <div key={lesson.id} className="flex items-center justify-between gap-2 text-xs text-[#1A1817]/80">
                        <span className="truncate font-medium">
                          {lesson.num}. {lesson.title}
                        </span>
                        <span className="font-mono text-[#5C5A58] shrink-0 tabular-nums">
                          {lesson.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1A1817]/[0.10] flex items-center justify-between gap-3">
                  <span className="font-body text-xs text-[#5C5A58]">
                    {course.lessonCountLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => openCourse(course)}
                    className="editorial-btn-pill inline-flex items-center gap-1.5 rounded-full bg-[#1A1817] px-4 py-2 font-sans text-xs font-semibold text-[#F9F8F6] hover:bg-[#5E4B43]"
                  >
                    <span>{academy.startCourseBtn}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Custom Implementation & Team Training Bridge */}
        <div className="xpnd-window rounded-[32px] p-8 sm:p-10 text-[#F9F8F6] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
              {academy.teamBannerTitle}
            </h2>
            <p className="font-body text-sm sm:text-base text-[#D6D1CA] leading-relaxed">
              {academy.teamBannerDesc}
            </p>
          </div>
          <a
            href={`${homePath}${contactAnchor}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(homePath, contactAnchor);
            }}
            className="editorial-btn-pill inline-flex h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#F9F8F6] px-6 font-sans text-sm font-semibold text-[#1A1817] hover:bg-[#D4C0AC]"
          >
            <span>{academy.teamBannerCta}</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default AcademyPage;
