export interface NavLinkItem {
  label: string;
  href: string;
  type?: 'anchor' | 'route';
}

export interface DemoTab {
  key: 'triage' | 'proposals' | 'vault';
  label: string;
  title: string;
  status: string;
  metricValue: string;
  metricLabel: string;
  summary: string;
  items: { tag: string; text: string; state: string }[];
}

export interface ShowcaseModule {
  id: string;
  tabLabel: string;
  num: string;
  diagramType: 'bottlenecks' | 'assistants' | 'training' | 'autonomy';
  title: string;
  problemSolved: string;
  highlights: string[];
  surfaceTitle: string;
  surfaceBadge: string;
  surfaceHeadline: string;
  surfaceSub: string;
  rows: { left: string; right: string; tone?: 'ok' | 'muted' | 'accent' }[];
}

export interface MethodStep {
  num: string;
  title: string;
  fullTitle: string;
  phase: string;
  desc: string;
  output: string;
}

export interface SecurityModeData {
  label: string;
  badge: string;
  summary: string;
  rows: { area: string; status: string; detail: string }[];
}

export interface SectorScenario {
  id: string;
  sector: string;
  tag: string;
  before: string;
  after: string;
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
    audienceTag: string;
    headlineLead: string;
    headlineAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    proofs: [string, string];
    workspaceTitle: string;
    tabsAriaLabel: string;
    liveModeLabel: string;
    pausedModeLabel: string;
    pauseActionLabel: string;
    resumeActionLabel: string;
    noCodeNote: string;
    tabs: DemoTab[];
  };
  showcase: {
    sectionId: string;
    headingLead: string;
    headingAccent: string;
    tablistAria: string;
    stepOfPrefix: string;
    stepOfMiddle: string;
    footerCta: string;
    scrollHint: string;
    modules: ShowcaseModule[];
  };
  method: {
    sectionId: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    stepPrefix: string;
    deliverableLabel: string;
    steps: MethodStep[];
    curveEyebrow: string;
    curveStat: string;
    curveCaption: string;
    curveSummary: string;
    bars: { label: string; heightPct: number; highlight?: boolean; caption: string }[];
    metrics: [{ value: string; label: string }, { value: string; label: string }];
    principles: { title: string; desc: string }[];
  };
  security: {
    sectionId: string;
    badge: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    tablistAria: string;
    xpndTabLabel: string;
    publicTabLabel: string;
    xpndMode: SecurityModeData;
    publicMode: SecurityModeData;
    pillars: { title: string; desc: string }[];
  };
  formats: {
    sectionId: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    sprint: {
      tag: string;
      cycle: string;
      status: string;
      title: string;
      desc: string;
      scopeLabel: string;
      items: string[];
      cta: string;
    };
    transformation: {
      tag: string;
      cycle: string;
      status: string;
      title: string;
      desc: string;
      scopeLabel: string;
      items: string[];
      cta: string;
    };
  };
  about: {
    sectionId: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    companyFocusTitle: string;
    companyFocusDesc: string;
    metrics: { value: string; label: string; detail: string }[];
    specialistRole: string;
    specialistName: string;
    specialistLocation: string;
    specialistSummary: string;
    specialistAvailability: string;
    specialistCta: string;
    scenariosEyebrow: string;
    scenariosHeading: string;
    scenariosTabAria: string;
    beforeLabel: string;
    afterLabel: string;
    scenarios: SectorScenario[];
  };
  faq: {
    sectionId: string;
    headingLead: string;
    headingAccent: string;
    items: { q: string; a: string }[];
  };
  contact: {
    sectionId: string;
    sessionBadge: string;
    sessionFormat: string;
    sessionDuration: string;
    sessionSummary: string;
    agenda: { label: string; duration: string }[];
    whatsappBtn: string;
    sessionFooterNote: string;
    formHeadingLead: string;
    formHeadingAccent: string;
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
