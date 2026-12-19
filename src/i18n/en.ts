import { SiteDictionary } from './types';

export const enDictionary: SiteDictionary = {
  meta: {
    title: 'XPND — Private AI Infrastructure & Team Training for Companies',
    description:
      "Your company doesn't need more AI tools. It needs private AI workflows, custom team training, and GDPR & LGPD-ready governance running in daily operations.",
  },
  nav: {
    links: [
      { label: 'System', href: '#system', type: 'anchor' },
      { label: 'Method', href: '#method', type: 'anchor' },
      { label: 'Security', href: '#security', type: 'anchor' },
      { label: 'Formats', href: '#formats', type: 'anchor' },
      { label: 'About', href: '#about', type: 'anchor' },
      { label: 'Articles', href: '/articles', type: 'route' },
    ],
    ctaLabel: 'Book diagnostic',
    ctaMobileLabel: 'Book 45-min diagnostic',
    menuToggleLabel: 'Toggle navigation menu',
    switchToPtLabel: 'Switch language to Portuguese (Brazil)',
    switchToEnLabel: 'English (Active)',
    skipToContent: 'Skip to main content',
  },
  hero: {
    audienceTag: 'Global & Brazil · Teams 3–30',
    headlineLead: "Your company doesn't need more tools.",
    headlineAccent: 'It needs AI running inside daily operations.',
    subtitle:
      'We design private AI workflows, creative & growth pipelines, and 1-on-1 custom team training for established companies — GDPR & LGPD-ready, executive-grade, zero tech jargon.',
    primaryCta: 'Book a diagnostic',
    secondaryCta: 'Explore the system',
    proofs: ['Custom 1-on-1 team training', 'Isolated data · GDPR & LGPD-ready'],
    workspaceTitle: 'xpnd.workspace',
    tabsAriaLabel: 'XPND private environment modules',
    liveModeLabel: 'Live cycle',
    pausedModeLabel: 'Paused',
    pauseActionLabel: 'Pause live demo rotation',
    resumeActionLabel: 'Resume live demo rotation',
    noCodeNote: 'Zero coding required from your team',
    tabs: [
      {
        key: 'triage',
        label: 'Lead Triage',
        title: 'Private Commercial Assistant',
        status: 'Running in daily ops',
        metricValue: '14h',
        metricLabel: 'reclaimed / week',
        summary:
          "Qualifies inbound WhatsApp and email leads using your company's exact criteria and executive voice.",
        items: [
          {
            tag: 'Lead #42',
            text: 'B2B Services · 18-person team · Qualification criteria verified',
            state: 'Qualified',
          },
          {
            tag: 'Handoff',
            text: 'Structured brief logged in CRM and routed to the partner in charge',
            state: 'Ready',
          },
        ],
      },
      {
        key: 'proposals',
        label: 'Proposals',
        title: 'Scope & Proposal Drafting',
        status: 'Validated internal SOP',
        metricValue: '45s',
        metricLabel: 'from call notes to draft',
        summary:
          'Turns discovery call notes into standardized commercial proposals without inventing scope or pricing.',
        items: [
          {
            tag: 'Scope',
            text: 'Assumptions, 4-stage timeline, and deliverables assembled cleanly',
            state: 'Reviewed',
          },
          {
            tag: 'Brand',
            text: 'Company visual standard and executive language applied automatically',
            state: 'Approved',
          },
        ],
      },
      {
        key: 'vault',
        label: 'Private Vault',
        title: 'Isolated Corporate Memory',
        status: 'Zero public training',
        metricValue: '100%',
        metricLabel: 'ownership & local backups',
        summary:
          'Contracts, playbooks, and client records remain isolated inside your business environment.',
        items: [
          {
            tag: 'Access',
            text: 'Role-segmented permissions across partners, legal, and sales',
            state: 'Active',
          },
          {
            tag: 'Privacy',
            text: 'Daily encrypted snapshots under GDPR & LGPD-ready governance',
            state: 'Protected',
          },
        ],
      },
    ],
  },
  showcase: {
    sectionId: 'system',
    headingLead: "The bottleneck isn't missing technology.",
    headingAccent: "It's missing an operational system.",
    tablistAria: 'XPND system stages',
    stepOfPrefix: 'Stage',
    stepOfMiddle: 'of 04 in XPND workflow',
    footerCta: 'Map my workflows',
    scrollHint: 'Scroll to advance or select any stage above',
    modules: [
      {
        id: 'bottlenecks',
        tabLabel: '01 Bottlenecks',
        num: '01',
        diagramType: 'bottlenecks',
        title: 'From scattered subscriptions to one operational flow.',
        problemSolved:
          'Your company stops paying for disconnected AI seats nobody uses and runs assistants mapped directly to where hours and margin leak.',
        highlights: [
          'Eliminate redundant SaaS tools and hidden monthly overhead',
          'Direct mapping of sales intake, proposals, content, and backoffice',
          'Prioritized by immediate weekly operational return',
        ],
        surfaceTitle: 'workflow.audit',
        surfaceBadge: 'Noise removed',
        surfaceHeadline: '5 disconnected tools → 1 streamlined routine',
        surfaceSub: 'Process consolidation tailored around your existing team.',
        rows: [
          { left: 'Ad-hoc individual AI subscriptions', right: 'Consolidated', tone: 'muted' },
          { left: 'Repetitive client intake & qualification', right: 'Automated', tone: 'ok' },
          { left: 'Commercial proposals & call summaries', right: 'Standardized', tone: 'ok' },
        ],
      },
      {
        id: 'assistants',
        tabLabel: '02 Assistants',
        num: '02',
        diagramType: 'assistants',
        title: 'Private assistants built with your company context.',
        problemSolved:
          'Instead of generic copy-pasted prompts, we build internal workflows grounded in your policies, pricing rules, docs, and isolated memory.',
        highlights: [
          'Consistent tone of voice and decision criteria across every team member',
          'Company memory that never leaks context to third-party public training',
          'Operated in plain English or Portuguese with zero code',
        ],
        surfaceTitle: 'private.assistants',
        surfaceBadge: 'Proprietary context',
        surfaceHeadline: 'Internal policies + technical playbooks unified',
        surfaceSub: 'Reliable outputs aligned with partner standards.',
        rows: [
          { left: 'Sales playbook & objection handling', right: 'Loaded', tone: 'accent' },
          { left: 'Contracts, SOPs & spec knowledge base', right: 'Indexed', tone: 'ok' },
          { left: 'External public model training', right: 'Blocked', tone: 'ok' },
        ],
      },
      {
        id: 'training',
        tabLabel: '03 Team Training',
        num: '03',
        diagramType: 'training',
        title: 'Custom hands-on team training, zero jargon.',
        problemSolved:
          'Unused software produces zero ROI. We train founders and staff side by side on real daily tasks until execution becomes second nature.',
        highlights: [
          'Tailored live workshops built around each department’s real pains',
          'Clear step-by-step SOPs and quick reference guides',
          'Private recorded video lessons for fast onboarding of new hires',
        ],
        surfaceTitle: 'team.enablement',
        surfaceBadge: 'Human-first adoption',
        surfaceHeadline: 'Role-based training track (3–30 person teams)',
        surfaceSub: 'Every function masters only the workflows they use weekly.',
        rows: [
          { left: 'Founders & Leadership', right: 'Oversight & Metrics', tone: 'accent' },
          { left: 'Sales, Growth & Client Success', right: 'Live Playbook', tone: 'ok' },
          { left: 'Operations & Admin', right: 'SOPs + Video Vault', tone: 'ok' },
        ],
      },
      {
        id: 'autonomy',
        tabLabel: '04 Autonomy',
        num: '04',
        diagramType: 'autonomy',
        title: 'Full ownership, lean cost, and ongoing evolution.',
        problemSolved:
          'You never get locked into a black box. We hand over clean documentation, scheduled backups, and measurable productivity benchmarks.',
        highlights: [
          'Scheduled local backups fully owned by your company',
          'Lean bootstrap architecture keeping monthly AI costs predictable',
          'Clear tracking of manual effort saved across teams (up to 69%)',
        ],
        surfaceTitle: 'autonomy.pulse',
        surfaceBadge: 'Client-owned stack',
        surfaceHeadline: 'Your team operating independently with predictable margin',
        surfaceSub: 'Scale output without inflating payroll or software bloat.',
        rows: [
          { left: 'Extra recurring software overhead', right: 'Lean / Minimal', tone: 'ok' },
          { left: 'Automated local backup routine', right: 'Active', tone: 'ok' },
          { left: 'Advisory cadence & metric reviews', right: 'Continuous', tone: 'accent' },
        ],
      },
    ],
  },
  method: {
    sectionId: 'method',
    headingLead: 'From scattered experimentation to production',
    headingAccent: 'in 4 structured stages.',
    subtitle:
      'Designed specifically for non-technical teams that need measurable productivity, clean processes, and complete control of company data.',
    stepPrefix: 'Stage',
    deliverableLabel: 'Key deliverable',
    steps: [
      {
        num: '01',
        title: 'Diagnostic',
        fullTitle: 'Surgical Operational Diagnostic',
        phase: 'Week 1',
        desc: 'We audit real daily bottlenecks to pinpoint where time and margin slip away — prioritizing high-ROI workflows and trimming redundant software.',
        output: 'Bottleneck Map + ROI Roadmap',
      },
      {
        num: '02',
        title: 'Build',
        fullTitle: 'Private Workflows & Data Isolation',
        phase: 'Weeks 2–3',
        desc: 'We configure bespoke AI assistants, creative/growth systems, and internal automations grounded in your policies with isolated backups.',
        output: 'Private Assistants + Isolated Vault',
      },
      {
        num: '03',
        title: 'Training',
        fullTitle: 'Custom Hands-On Team Training',
        phase: 'Week 4',
        desc: 'Interactive live sessions with partners and staff using real company cases, backed by written SOPs and short internal walkthrough videos.',
        output: 'Trained Team + Playbooks & Videos',
      },
      {
        num: '04',
        title: 'Autonomy',
        fullTitle: 'Consolidation & Advisory Cadence',
        phase: 'Ongoing',
        desc: 'Your operation runs with predictable speed and internal clarity, supported by ongoing metric reviews as the company scales.',
        output: 'Self-Sustaining AI Operation',
      },
    ],
    curveEyebrow: 'Adoption Curve',
    curveStat: '4 wks',
    curveCaption: 'to active daily routine',
    curveSummary: 'Focused rollout from initial bottleneck mapping to confident team execution.',
    bars: [
      { label: 'Wk 1', heightPct: 34, caption: 'Audit' },
      { label: 'Wk 2', heightPct: 58, caption: 'Core' },
      { label: 'Wk 3', heightPct: 80, caption: 'Flows' },
      { label: 'Wk 4', heightPct: 100, highlight: true, caption: 'Live' },
    ],
    metrics: [
      { value: '0 code', label: 'required from your staff' },
      { value: '100%', label: 'data owned by your business' },
    ],
    principles: [
      {
        title: 'Lean Cost Discipline',
        desc: 'We prioritize open-source tooling and lean plans, cutting wasted subscriptions instead of inflating your monthly tech bill.',
      },
      {
        title: 'Built for 3–30 Person Teams',
        desc: 'Practical architecture tailored to agile SMBs and growing firms — without slow enterprise bureaucracy.',
      },
      {
        title: 'Documentation & Video Library',
        desc: 'Every workflow ships with step-by-step manuals and short walkthrough videos so new hires ramp up in days.',
      },
    ],
  },
  security: {
    sectionId: 'security',
    badge: 'Privacy, Confidentiality & GDPR / LGPD-Ready',
    headingLead: 'Your strategic knowledge stays under',
    headingAccent: 'strict ownership and control.',
    subtitle:
      'Established businesses cannot risk pasting client contracts, financial numbers, or growth playbooks into public feeds. Compare our isolated architecture:',
    tablistAria: 'Security architecture comparison',
    xpndTabLabel: 'XPND Private Architecture',
    publicTabLabel: 'Unstructured Public AI',
    xpndMode: {
      label: 'XPND Private Architecture',
      badge: 'Active Governance',
      summary:
        'Client records, commercial strategy, and internal SOPs stay partitioned inside your dedicated workspace with explicit role access and local backups.',
      rows: [
        {
          area: 'External Public Model Training',
          status: 'Blocked (0%)',
          detail: 'Prompts, contracts, and proprietary inputs never train shared public models.',
        },
        {
          area: 'Knowledge & Memory',
          status: 'Isolated + Backed Up',
          detail: 'Versioned local snapshots retained strictly under company custody.',
        },
        {
          area: 'Regulatory Posture',
          status: 'GDPR & LGPD-Ready',
          detail: 'Clear data boundaries, segmented staff roles, and auditable access policies.',
        },
      ],
    },
    publicMode: {
      label: 'Ad-Hoc Consumer Usage',
      badge: 'Operational Risk',
      summary:
        'Disconnected personal accounts where team members paste sensitive client agreements and spreadsheets without retention limits or oversight.',
      rows: [
        {
          area: 'External Public Model Training',
          status: 'Exposed by default',
          detail: 'Proprietary inputs may enter third-party retention and training loops.',
        },
        {
          area: 'Knowledge & Memory',
          status: 'Fragmented',
          detail: 'Institutional context vanishes inside individual chats when staff leave.',
        },
        {
          area: 'Regulatory Posture',
          status: 'Ungoverned',
          detail: 'Zero visibility into what data was uploaded or who holds copies.',
        },
      ],
    },
    pillars: [
      {
        title: 'Isolated Business Memory',
        desc: 'Company manuals, legal files, and customer data remain sealed from public AI training pools.',
      },
      {
        title: 'GDPR & LGPD-Ready',
        desc: 'Access controls, retention boundaries, and scheduled local backups aligned with global and Brazilian privacy rules.',
      },
      {
        title: 'Built for Sensitive Verticals',
        desc: 'Trusted structure for Law Firms, OnChain & Fintech teams, Real Estate, and B2B Advisories.',
      },
    ],
  },
  formats: {
    sectionId: 'formats',
    headingLead: 'Tailored implementation',
    headingAccent: 'in two modular tracks.',
    subtitle:
      'No bloated retainers or cookie-cutter templates. Choose the depth that matches your operational priorities.',
    sprint: {
      tag: 'Operational Focus',
      cycle: 'Direct Track · 4 Weeks',
      status: 'Fast Deployment',
      title: 'AI Sprint & Team Training',
      desc: 'For companies ready to unlock immediate time savings across sales intake, proposals, ops, and personalized staff enablement.',
      scopeLabel: 'Included scope',
      items: [
        'Full workflow bottleneck audit and tool-sprawl cleanup',
        'Custom private assistants configured with company context & voice',
        'Personalized 1-on-1 & team training sessions + SOP video manuals',
        'Isolated memory, local backups, and GDPR & LGPD-ready governance',
      ],
      cta: 'Request diagnostic for AI Sprint',
    },
    transformation: {
      tag: 'Operations + Growth Engine',
      cycle: 'Full Track · 8 to 12 Weeks',
      status: 'Most Comprehensive',
      title: 'Full AI Transformation',
      desc: 'For organizations upgrading both internal AI operations and external growth, creative production, and executive web presence.',
      scopeLabel: 'Everything in AI Sprint plus',
      items: [
        'Executive brand refinement (Mineral design system & collateral)',
        'High-converting bilingual web architecture & lead flows',
        'Proprietary AI creative, video & social growth workflow setup',
        'Direct advisory oversight up to 90 days with monthly reviews',
      ],
      cta: 'Request diagnostic for Full Track',
    },
  },
  about: {
    sectionId: 'about',
    headingLead: 'Built by operators who connect',
    headingAccent: 'revenue execution with real AI systems.',
    subtitle:
      'XPND removes the divide between strategy decks and what actually ships every week. You work directly with senior implementation leadership — fluent in both commercial growth and hands-on AI operations.',
    companyFocusTitle: 'Active Engineering · Built in Real Operations',
    companyFocusDesc:
      'Every workflow we deploy for clients is field-tested inside real commercial, creative, and multi-agent pipelines — cutting manual team workload by up to 69% while keeping infrastructure costs lean.',
    metrics: [
      {
        value: '20+ yrs',
        label: 'Revenue & GTM Execution',
        detail: 'High-ticket B2B closing, sales squad leadership, and repeatable conversion funnels.',
      },
      {
        value: 'Up to 69%',
        label: 'Manual Effort Reduced',
        detail: 'Proven workload compression through tailored AI workflows and team enablement.',
      },
      {
        value: 'OnChain / BR',
        label: 'Global & Brazil Ops',
        detail: 'Crypto, Web3, Fintech & B2B fluency since 2018. Serving teams in English & Portuguese.',
      },
    ],
    specialistRole: 'Founder & CEO · AI Implementation & Team Training',
    specialistName: 'Gabriel Pereira Gomes',
    specialistLocation: 'OnChain / Brasil · Remote Global & Brazil',
    specialistSummary:
      'As Founder & CEO of XPND, I work 1-on-1 with leadership teams to design private AI systems, growth pipelines, and hands-on team training tailored to daily bottlenecks.',
    specialistAvailability: 'Accepting diagnostic calls (EN & PT)',
    specialistCta: 'Work directly with Gabriel',
    scenariosEyebrow: 'Cross-Sector Impact',
    scenariosHeading: 'Where tailored AI systems move the needle fast',
    scenariosTabAria: 'Industry application scenarios',
    beforeLabel: 'Before XPND',
    afterLabel: 'With XPND System',
    scenarios: [
      {
        id: 'onchain-fintech',
        sector: 'OnChain, Web3 & Fintech',
        tag: 'Speed + Domain Fluency',
        before:
          'Growth, community, and BD teams overwhelmed producing high-volume content, market briefs, and custom outreach without losing technical accuracy.',
        after:
          'Automated data-driven creative pipelines, multilingual workflows, and tailored BD assistants delivering consistent output daily.',
      },
      {
        id: 'legal',
        sector: 'Law Firms & Advisory',
        tag: 'GDPR & LGPD-Ready',
        before:
          'Partners spending hours reviewing routine intake and standard filings while prohibited from using public cloud AI tools.',
        after:
          'Isolated corporate knowledge base accelerates client triage, case synthesis, and draft review under strict local custody.',
      },
      {
        id: 'b2b-services',
        sector: 'B2B Services & Agencies',
        tag: 'Operational Margin',
        before:
          'Days lost turning discovery meetings into structured proposals and onboarding new team hires without clear SOPs.',
        after:
          'Context-trained assistants generate proposal drafts in minutes while video SOPs keep the entire team aligned.',
      },
    ],
  },
  faq: {
    sectionId: 'faq',
    headingLead: 'Everything you need to know',
    headingAccent: 'before taking the next step.',
    items: [
      {
        q: 'Our team is non-technical. Will we actually use the AI systems?',
        a: 'Yes. Everything is designed around people who do not write code. Your team works in plain English or Portuguese inside clean daily workflows, backed by live personalized training sessions, clear SOPs, and short video guides.',
      },
      {
        q: 'Can you help both our international and Brazilian teams?',
        a: 'Yes. We operate fully in English and Portuguese across Global and Brazil time zones (OnChain / Brasil), enabling bilingual companies to standardize workflows, privacy rules, and team training under one roof.',
      },
      {
        q: 'What will our recurring monthly software cost look like after rollout?',
        a: 'We follow strict lean cost discipline: prioritizing open-source or minimal-tier plans and cutting redundant tools your team rarely opens. The objective is reducing software bloat while maximizing weekly output.',
      },
      {
        q: 'How quickly can we start personalized team training or a pilot sprint?',
        a: 'Right after our 45-minute diagnostic call, we map the top operational bottlenecks, lock privacy boundaries (GDPR & LGPD-ready), and kick off your 4-week pilot or custom 1-on-1 team training schedule within days.',
      },
    ],
  },
  contact: {
    sectionId: 'contact',
    sessionBadge: 'Diagnostic Session',
    sessionFormat: '1-on-1',
    sessionDuration: '45:00',
    sessionSummary:
      'Executive 1-on-1 call directly with Gabriel Pereira Gomes to diagnose bottlenecks, validate GDPR & LGPD-ready setup, and scope custom implementation or team training.',
    agenda: [
      { label: '01. Workflow & tool-sprawl audit', duration: '15 min' },
      { label: '02. Private AI & privacy architecture', duration: '15 min' },
      { label: '03. Custom training & rollout plan', duration: '15 min' },
    ],
    whatsappBtn: 'Message on WhatsApp',
    sessionFooterNote: 'Direct response · Strict confidentiality',
    formHeadingLead: 'Ready to get AI',
    formHeadingAccent: 'working inside your daily routine?',
    formSubtitle:
      'Share the essentials below or start a direct WhatsApp conversation beside this panel.',
    fields: {
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g. Alex Morgan',
      phoneLabel: 'WhatsApp / Phone *',
      phonePlaceholder: '+1 (555) 234-5678',
      companyLabel: 'Company Name *',
      companyPlaceholder: 'Your company name',
      toggleShowDetails: 'Add work email, team size & bottleneck (optional)',
      toggleHideDetails: 'Hide additional context',
      emailLabel: 'Work Email',
      emailPlaceholder: 'alex@company.com',
      employeesLabel: 'Team Size',
      employeeOptions: [
        '3 to 10 team members',
        '11 to 30 team members',
        '30+ team members',
        'Under 3 people',
      ],
      segmentLabel: 'Industry / Vertical',
      segmentPlaceholder: 'e.g. Legal, OnChain/Fintech, B2B Services',
      bottleneckLabel: 'Biggest operational bottleneck today',
      bottleneckPlaceholder:
        'e.g. Slow proposals, manual intake, scattered team AI usage...',
    },
    submitIdle: 'Request Diagnostic Session',
    submitLoading: 'Preparing submission...',
    privacyNote: 'Your data is never shared or resold. Confidential intake (GDPR & LGPD-ready).',
    submittedWebhookTitle: 'Request received successfully',
    submittedDraftTitle: 'Your diagnostic brief is ready to send',
    submittedWebhookBody:
      'We have received your details and will follow up shortly to confirm your 45-minute diagnostic slot.',
    submittedDraftBody:
      'If your email client did not open automatically, complete sending in one click via WhatsApp or email below.',
    submitErrorFallback:
      'Automatic delivery was unavailable. Complete your request in one click via WhatsApp or email below.',
    whatsappSendBtn: 'Send via WhatsApp',
    mailtoOpenBtn: 'Open Email Draft',
    copySummaryBtn: 'Copy brief',
    copiedSummaryBtn: 'Brief copied!',
    editAnswersBtn: 'Edit responses',
    notInformed: 'Not provided',
  },
  footer: {
    mission:
      'Private AI implementation and custom team training for 3–30 person companies worldwide and in Brazil.',
    contactTitle: 'Contact',
    socialTitle: 'Channels',
    languageTitle: 'Language',
    copyright: 'XPND © 2026. All rights reserved.',
    privacyTrigger: 'Privacy, GDPR & LGPD',
  },
  privacyModal: {
    eyebrow: 'GDPR, LGPD & Confidentiality',
    title: 'Privacy & Data Isolation Policy',
    closeAria: 'Close privacy policy',
    introPrefix: 'XPND',
    introBody:
      'processes all information shared through this website in alignment with international GDPR principles and Brazil’s General Data Protection Law (LGPD — Law No. 13.709/2018) under strict corporate confidentiality.',
    sections: [
      {
        heading: '1. Information collected during intake',
        body: 'When you complete the diagnostic form or reach out via WhatsApp or email, we collect only the details you choose to provide: name, work email, phone/WhatsApp, company name, industry, team size, and operational context.',
      },
      {
        heading: '2. Exclusive operational purpose',
        body: 'Your details are used solely to review your operational needs, coordinate your 1-on-1 diagnostic session, and prepare a tailored proposal. We never sell, rent, or expose your business context to third parties or public AI model training.',
      },
      {
        heading: '3. Access, correction & deletion requests',
        body: 'You may request access, updates, or permanent deletion of your data at any time by writing to',
      },
    ],
    footerEmailPrefix: '',
    confirmBtn: 'Understood',
  },
  notFound: {
    code: '404 · Page not found',
    title: 'This route does not exist.',
    desc: 'The link may have moved, or you can jump directly to our English home or Portuguese page.',
    homeBtn: 'Go to English Home',
    ptBtn: 'Ir para versão em Português',
  },
};
