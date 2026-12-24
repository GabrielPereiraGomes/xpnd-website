export interface NavLinkItem {
  label: string;
  href: string;
  type?: 'anchor' | 'route';
}

export interface HeroStageLens {
  ratio: string;
  title: string;
  detail: string;
}

export interface ShowcaseChapter {
  id: 'rhythm' | 'taste' | 'stack';
  index: string;
  title: string;
  body: string;
  statValue: string;
  statLabel: string;
  imageSrc: string;
  imageAlt: string;
  lensTopLabel: string;
  lensTopValue: string;
  lensBottomLabel: string;
  lensBottomValue: string;
}

export interface MethodStep {
  num: string;
  duration: string;
  title: string;
  desc: string;
}

export interface AudienceCard {
  id: 'companies' | 'executives' | 'creators';
  tag: string;
  title: string;
  desc: string;
}

export interface FormatTrack {
  id: string;
  tag: string;
  title: string;
  desc: string;
  items: string[];
  cta: string;
  featured?: boolean;
}

export interface SiteDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    links: NavLinkItem[];
    ctaLabel: string;
    ctaMobileLabel: string;
    menuToggleLabel: string;
    switchToPtLabel: string;
    switchToEnLabel: string;
    skipToContent: string;
  };
  hero: {
    eyebrowTag: string;
    headingPrimary: string;
    headingMuted: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stageCaption: string;
    lenses: [HeroStageLens, HeroStageLens, HeroStageLens];
    manifesto: string;
    manifestoPills: string[];
  };
  showcase: {
    sectionId: string;
    headingPrimary: string;
    headingMuted: string;
    chapters: ShowcaseChapter[];
  };
  method: {
    sectionId: string;
    headingPrimary: string;
    headingMuted: string;
    stepsCardTitle: string;
    stepsCardSub: string;
    steps: MethodStep[];
    curveTitle: string;
    curveValue: string;
    curveUnit: string;
    bars: { label: string; heightPct: number; highlight?: boolean; caption: string }[];
    audiences: AudienceCard[];
  };
  security: {
    sectionId: string;
    eyebrow: string;
    headingPrimary: string;
    headingMuted: string;
    subtitle: string;
    vaultLensLabel: string;
    vaultLensStatus: string;
    vaultImageAlt: string;
    pillars: { stat: string; title: string; desc: string }[];
  };
  formats: {
    sectionId: string;
    headingPrimary: string;
    headingMuted: string;
    tracks: FormatTrack[];
  };
  about: {
    sectionId: string;
    headingPrimary: string;
    headingMuted: string;
    founderQuote: string;
    specialistName: string;
    specialistRole: string;
    specialistLocation: string;
    specialistBio: string;
    specialistAvailability: string;
    specialistCta: string;
    metrics: { value: string; label: string; detail: string }[];
  };
  faq: {
    sectionId: string;
    headingPrimary: string;
    headingMuted: string;
    items: { q: string; a: string }[];
  };
  contact: {
    sectionId: string;
    sessionBadge: string;
    sessionFormat: string;
    sessionDuration: string;
    sessionUnit: string;
    sessionSummary: string;
    agenda: { label: string; duration: string }[];
    whatsappBtn: string;
    sessionFooterNote: string;
    formHeadingPrimary: string;
    formHeadingMuted: string;
    formSubtitle: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      toggleShowDetails: string;
      toggleHideDetails: string;
      emailLabel: string;
      emailPlaceholder: string;
      employeesLabel: string;
      employeeOptions: string[];
      segmentLabel: string;
      segmentPlaceholder: string;
      bottleneckLabel: string;
      bottleneckPlaceholder: string;
    };
    submitIdle: string;
    submitLoading: string;
    privacyNote: string;
    submittedWebhookTitle: string;
    submittedDraftTitle: string;
    submittedWebhookBody: string;
    submittedDraftBody: string;
    submitErrorFallback: string;
    whatsappSendBtn: string;
    mailtoOpenBtn: string;
    copySummaryBtn: string;
    copiedSummaryBtn: string;
    editAnswersBtn: string;
    notInformed: string;
  };
  footer: {
    mission: string;
    contactTitle: string;
    socialTitle: string;
    languageTitle: string;
    copyright: string;
    privacyTrigger: string;
  };
  privacyModal: {
    eyebrow: string;
    title: string;
    closeAria: string;
    introPrefix: string;
    introBody: string;
    sections: { heading: string; body: string }[];
    footerEmailPrefix: string;
    confirmBtn: string;
  };
  notFound: {
    code: string;
    title: string;
    desc: string;
    homeBtn: string;
    ptBtn: string;
  };
}
