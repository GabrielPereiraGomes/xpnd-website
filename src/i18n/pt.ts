import { SiteDictionary } from './types';

export const ptDictionary: SiteDictionary = {
  meta: {
    title: 'XPND — Implementação Privada de IA e Treinamento de Equipes',
    description:
      'Sua empresa não precisa de mais ferramentas. Precisa de Inteligência Artificial rodando na rotina com segurança GDPR e LGPD, treinamento personalizado e zero tecniquês.',
  },
  nav: {
    links: [
      { label: 'Sistema', href: '#sistema', type: 'anchor' },
      { label: 'Método', href: '#metodo', type: 'anchor' },
      { label: 'Segurança', href: '#seguranca', type: 'anchor' },
      { label: 'Formatos', href: '#formatos', type: 'anchor' },
      { label: 'Sobre', href: '#sobre', type: 'anchor' },
      { label: 'Artigos', href: '/pt/artigos', type: 'route' },
    ],
    ctaLabel: 'Agendar diagnóstico',
    ctaMobileLabel: 'Agendar sessão de 45 min',
    menuToggleLabel: 'Alternar menu de navegação',
    switchToPtLabel: 'Português (Ativo)',
    switchToEnLabel: 'Switch to English (Home)',
    skipToContent: 'Pular para o conteúdo principal',
  },
  hero: {
    audienceTag: 'Brasil & Global · Times de 3–30',
    headlineLead: 'Sua empresa não precisa de mais ferramentas.',
    headlineAccent: 'Precisa de IA funcionando na rotina.',
    subtitle:
      'Implementamos infraestrutura privada de IA, fluxos de growth/conteúdo e treinamento personalizado de equipes para empresas de 3 a 30 pessoas — padrão GDPR e LGPD, sem tecniquês.',
    primaryCta: 'Agendar diagnóstico',
    secondaryCta: 'Ver o sistema',
    proofs: ['Treinamento 1-a-1 personalizado', 'Dados isolados · GDPR e LGPD'],
    workspaceTitle: 'xpnd.workspace',
    tabsAriaLabel: 'Módulos do ambiente privado XPND',
    liveModeLabel: 'Ciclo ao vivo',
    pausedModeLabel: 'Pausado',
    pauseActionLabel: 'Pausar rotação ao vivo',
    resumeActionLabel: 'Retomar rotação ao vivo',
    noCodeNote: 'Zero dependência de código pela sua equipe',
    tabs: [
      {
        key: 'triage',
        label: 'Triagem',
        title: 'Assistente Comercial Privado',
        status: 'Operando na rotina',
        metricValue: '14h',
        metricLabel: 'recuperadas / semana',
        summary:
          'Qualifica leads no WhatsApp e e-mail respeitando critérios reais e o tom de voz da empresa.',
        items: [
          {
            tag: 'Lead #42',
            text: 'Serviços B2B · 18 colaboradores · Perfil validado na entrada',
            state: 'Qualificado',
          },
          {
            tag: 'Contexto',
            text: 'Briefing organizado no CRM e encaminhado ao responsável',
            state: 'Pronto',
          },
        ],
      },
      {
        key: 'proposals',
        label: 'Propostas',
        title: 'Gerador de Escopo & Propostas',
        status: 'Padrão interno validado',
        metricValue: '45s',
        metricLabel: 'das notas à minuta',
        summary:
          'Transforma notas de diagnóstico em proposta comercial estruturada sem inventar valores.',
        items: [
          {
            tag: 'Escopo',
            text: 'Premissas, cronograma em 4 etapas e entregáveis montados',
            state: 'Revisado',
          },
          {
            tag: 'Padrão',
            text: 'Identidade visual e linguagem executiva aplicadas na saída',
            state: 'Aprovado',
          },
        ],
      },
      {
        key: 'vault',
        label: 'Cofre Privado',
        title: 'Memória Isolada Corporativa',
        status: 'Zero treino público',
        metricValue: '100%',
        metricLabel: 'posse e backup local',
        summary:
          'Contratos, playbooks e histórico de clientes ficam isolados no ambiente da empresa.',
        items: [
          {
            tag: 'Acesso',
            text: 'Permissões segmentadas entre sócios, jurídico e comercial',
            state: 'Ativo',
          },
          {
            tag: 'Sigilo',
            text: 'Snapshots locais com governança compatível com GDPR e LGPD',
            state: 'Protegido',
          },
        ],
      },
    ],
  },
  showcase: {
    sectionId: 'sistema',
    headingLead: 'O problema não é falta de tecnologia.',
    headingAccent: 'É falta de sistema na rotina.',
    tablistAria: 'Etapas do sistema XPND',
    stepOfPrefix: 'Etapa',
    stepOfMiddle: 'de 04 no fluxo XPND',
    footerCta: 'Mapear meu cenário',
    scrollHint: 'Role para avançar ou clique nas etapas acima',
    modules: [
      {
        id: 'gargalos',
        tabLabel: '01 Gargalos',
        num: '01',
        diagramType: 'bottlenecks',
        title: 'Do excesso de assinaturas ao fluxo único.',
        problemSolved:
          'Sua empresa para de acumular ferramentas soltas que ninguém usa e passa a operar assistentes desenhados exatamente onde tempo e margem escapam.',
        highlights: [
          'Corte de softwares redundantes e custos mensais invisíveis',
          'Mapeamento direto de atendimento, propostas, conteúdo e backoffice',
          'Priorização por retorno operacional imediato',
        ],
        surfaceTitle: 'auditoria.fluxos',
        surfaceBadge: 'Ruído eliminado',
        surfaceHeadline: '5 ferramentas dispersas → 1 rotina centralizada',
        surfaceSub: 'Consolidação desenhada para o dia a dia sem trocar o time.',
        rows: [
          { left: 'Assinaturas isoladas sem processo', right: 'Substituídas', tone: 'muted' },
          { left: 'Atendimento & pré-triagem repetitiva', right: 'Automatizado', tone: 'ok' },
          { left: 'Propostas comerciais & atas de reunião', right: 'Padronizado', tone: 'ok' },
        ],
      },
      {
        id: 'assistentes',
        tabLabel: '02 Assistentes',
        num: '02',
        diagramType: 'assistants',
        title: 'Assistentes privados com o contexto do negócio.',
        problemSolved:
          'Em vez de prompts genéricos copiados da internet, configuramos assistentes com suas políticas, regras comerciais, documentos e memória isolada.',
        highlights: [
          'Tom de voz e critérios consistentes em toda a equipe',
          'Memória própria sem vazar contexto para treino de terceiros',
          'Operação simples em português ou inglês natural',
        ],
        surfaceTitle: 'assistentes.privados',
        surfaceBadge: 'Contexto proprietário',
        surfaceHeadline: 'Políticas internas + base técnica unificadas',
        surfaceSub: 'Respostas consistentes alinhadas ao padrão da liderança.',
        rows: [
          { left: 'Playbook comercial & quebra de objeções', right: 'Carregado', tone: 'accent' },
          { left: 'Base de contratos, SOPs e especificações', right: 'Indexado', tone: 'ok' },
          { left: 'Treino em modelos públicos externos', right: 'Bloqueado', tone: 'ok' },
        ],
      },
      {
        id: 'treinamento',
        tabLabel: '03 Equipe',
        num: '03',
        diagramType: 'training',
        title: 'Treinamento personalizado na tela, sem tecniquês.',
        problemSolved:
          'Tecnologia parada não gera caixa. Treinamos sócios e colaboradores de forma personalizada nos fluxos reais até o uso virar rotina automática.',
        highlights: [
          'Sessões práticas conduzidas com casos reais da própria empresa',
          'Manuais operacionais passo a passo e objetivos',
          'Biblioteca de vídeos curtos internos para integrar novos membros',
        ],
        surfaceTitle: 'capacitacao.equipe',
        surfaceBadge: 'Adesão humana real',
        surfaceHeadline: 'Trilha prática por função (3 a 30 colaboradores)',
        surfaceSub: 'Cada área domina apenas os fluxos que usa toda semana.',
        rows: [
          { left: 'Sócios & Liderança', right: 'Controle & Métricas', tone: 'accent' },
          { left: 'Comercial, Growth & Atendimento', right: 'Playbook ativo', tone: 'ok' },
          { left: 'Operações & Administrativo', right: 'SOPs + Vídeos', tone: 'ok' },
        ],
      },
      {
        id: 'autonomia',
        tabLabel: '04 Autonomia',
        num: '04',
        diagramType: 'autonomy',
        title: 'Posse total, custo enxuto e evolução contínua.',
        problemSolved:
          'Você nunca fica refém de caixa-preta. Entregamos documentação clara, backups programados e indicadores concretos de esforço economizado.',
        highlights: [
          'Backups locais sob posse exclusiva da empresa',
          'Arquitetura enxuta mantendo o custo mensal de IA previsível',
          'Redução real de esforço manual documentada (até 69%)',
        ],
        surfaceTitle: 'pulso.autonomia',
        surfaceBadge: 'Operação própria',
        surfaceHeadline: 'Equipe operando com independência e previsibilidade',
        surfaceSub: 'Mais entrega por pessoa sem inflar folha ou licenças.',
        rows: [
          { left: 'Custo extra de licenças e softwares', right: 'Mínimo / Enxuto', tone: 'ok' },
          { left: 'Rotina programada de backup local', right: 'Ativa', tone: 'ok' },
          { left: 'Acompanhamento consultivo & métricas', right: 'Contínuo', tone: 'accent' },
        ],
      },
    ],
  },
  method: {
    sectionId: 'metodo',
    headingLead: 'Do uso amador à operação em produção',
    headingAccent: 'em 4 etapas lineares.',
    subtitle:
      'Processo criado para equipes sem perfil técnico adotarem inteligência artificial com clareza de negócio, previsibilidade e proteção de dados.',
    stepPrefix: 'Etapa',
    deliverableLabel: 'Entregável-chave',
    steps: [
      {
        num: '01',
        title: 'Diagnóstico',
        fullTitle: 'Diagnóstico Cirúrgico de Gargalos',
        phase: 'Semana 1',
        desc: 'Mapeamos a rotina real para identificar exatamente onde tempo e margem escapam — priorizando fluxos de retorno rápido e enxugando ferramentas.',
        output: 'Mapa de Gargalos + Plano de ROI',
      },
      {
        num: '02',
        title: 'Construção',
        fullTitle: 'Fluxos Privados e Isolamento',
        phase: 'Semanas 2–3',
        desc: 'Configuramos assistentes sob medida, fluxos criativos/comerciais e automações internas com políticas da empresa e backups locais.',
        output: 'Assistentes + Cofre Isolado',
      },
      {
        num: '03',
        title: 'Treinamento',
        fullTitle: 'Treinamento Personalizado de Equipe',
        phase: 'Semana 4',
        desc: 'Capacitação prática direta com sócios e time sobre casos reais da empresa, acompanhada de manuais e vídeos curtos exclusivos.',
        output: 'Time Treinado + Manuais & Aulas',
      },
      {
        num: '04',
        title: 'Autonomia',
        fullTitle: 'Consolidação e Acompanhamento',
        phase: 'Contínuo',
        desc: 'A operação segue independente com ritmo previsível e revisões próximas de produtividade conforme o negócio avança.',
        output: 'Operação Sustentável e Própria',
      },
    ],
    curveEyebrow: 'Curva de Adoção',
    curveStat: '4 sem',
    curveCaption: 'até a rotina ativa',
    curveSummary: 'Implantação enxuta do mapeamento inicial até a equipe operando no dia a dia.',
    bars: [
      { label: 'Sem 1', heightPct: 34, caption: 'Mapa' },
      { label: 'Sem 2', heightPct: 58, caption: 'Base' },
      { label: 'Sem 3', heightPct: 80, caption: 'Fluxos' },
      { label: 'Sem 4', heightPct: 100, highlight: true, caption: 'Rotina' },
    ],
    metrics: [
      { value: '0 código', label: 'exigido da sua equipe' },
      { value: '100%', label: 'dados sob posse da empresa' },
    ],
    principles: [
      {
        title: 'Disciplina de Custo Enxuto',
        desc: 'Priorizamos soluções abertas e planos mínimos, cortando gastos ociosos em vez de inflar sua fatura mensal.',
      },
      {
        title: 'Feito para Times de 3–30',
        desc: 'Arquitetura prática desenhada para a agilidade de PMEs consolidadas — sem burocracia de consultoria pesada.',
      },
      {
        title: 'Manuais & Vídeos Exclusivos',
        desc: 'Todo fluxo fica documentado em guias objetivos e vídeos curtos para acelerar a entrada de novos membros.',
      },
    ],
  },
  security: {
    sectionId: 'seguranca',
    badge: 'Privacidade, Sigilo & GDPR / LGPD-Ready',
    headingLead: 'O conhecimento estratégico da empresa',
    headingAccent: 'sob controle absoluto.',
    subtitle:
      'Operações consolidadas não podem colar contratos, finanças ou estratégias comerciais em contas públicas sem governança. Compare as estruturas:',
    tablistAria: 'Comparativo de arquitetura de segurança',
    xpndTabLabel: 'Arquitetura Privada XPND',
    publicTabLabel: 'IA Pública Sem Método',
    xpndMode: {
      label: 'Arquitetura Privada XPND',
      badge: 'Governança Ativa',
      summary:
        'Contratos, playbooks e dados de clientes ficam isolados em ambiente dedicado, com acessos segmentados por função e cópias locais.',
      rows: [
        {
          area: 'Treino em modelos públicos externos',
          status: 'Bloqueado (0%)',
          detail: 'Seus prompts e arquivos nunca alimentam bases compartilhadas de terceiros.',
        },
        {
          area: 'Histórico & Memória',
          status: 'Isolado + Backup',
          detail: 'Snapshots locais versionados mantidos sob custódia direta da sua empresa.',
        },
        {
          area: 'Conformidade Regulatória',
          status: 'GDPR & LGPD-Ready',
          detail: 'Fronteiras de dados claras, permissões por cargo e trilha auditável.',
        },
      ],
    },
    publicMode: {
      label: 'Uso Comum Improvisado',
      badge: 'Risco Operacional',
      summary:
        'Contas individuais dispersas onde colaboradores colam documentos sensíveis sem políticas de retenção ou controle corporativo.',
      rows: [
        {
          area: 'Treino em modelos públicos externos',
          status: 'Exposto por padrão',
          detail: 'Dados estratégicos podem entrar em ciclos de retenção e treino externos.',
        },
        {
          area: 'Histórico & Memória',
          status: 'Fragmentado',
          detail: 'Contexto comercial se perde em chats pessoais quando alguém sai do time.',
        },
        {
          area: 'Conformidade Regulatória',
          status: 'Sem governança',
          detail: 'Nenhum controle sobre o que foi enviado ou quem possui cópias.',
        },
      ],
    },
    pillars: [
      {
        title: 'Memória Corporativa Isolada',
        desc: 'Manuais, peças e base de clientes nunca alimentam modelos públicos externos.',
      },
      {
        title: 'Padrão GDPR & LGPD',
        desc: 'Permissões segmentadas e rotinas locais de backup alinhadas a normas globais e brasileiras.',
      },
      {
        title: 'Pronto para Setores Sensíveis',
        desc: 'Estrutura pensada para Advocacia, OnChain & Fintechs, Imobiliário e Serviços B2B.',
      },
    ],
  },
  formats: {
    sectionId: 'formatos',
    headingLead: 'Implementação estruturada',
    headingAccent: 'em dois formatos modulares.',
    subtitle:
      'Sem pacotes inflados. Escolha a profundidade certa para destravar a operação interna ou unir IA, marca e motor de crescimento.',
    sprint: {
      tag: 'Foco Operacional',
      cycle: 'Ciclo direto · 4 Semanas',
      status: 'Implantação Rápida',
      title: 'Sprint IA & Treinamento',
      desc: 'Para empresas que precisam destravar atendimento, propostas e rotina interna com IA privada e capacitação do time.',
      scopeLabel: 'Escopo incluído',
      items: [
        'Diagnóstico de gargalos e enxugamento de assinaturas soltas',
        'Assistentes privados com regras, políticas e tom de voz próprios',
        'Treinamento personalizado 1-a-1 e em equipe + manuais em vídeo',
        'Memória isolada, backups locais e governança GDPR & LGPD-ready',
      ],
      cta: 'Solicitar diagnóstico para Sprint',
    },
    transformation: {
      tag: 'Operação + Motor de Growth',
      cycle: 'Ciclo completo · 8 a 12 Semanas',
      status: 'Mais Abrangente',
      title: 'Transformação Completa',
      desc: 'Para organizações que querem modernizar a operação interna junto à presença web e uma esteira contínua de conteúdo e aquisição.',
      scopeLabel: 'Tudo do Sprint IA mais',
      items: [
        'Elevação executiva da identidade visual (Brand Book Mineral)',
        'Arquitetura web bilíngue orientada à conversão',
        'Esteira proprietária de criativos, vídeo e social growth com IA',
        'Acompanhamento próximo por até 90 dias com revisões mensais',
      ],
      cta: 'Solicitar diagnóstico Completo',
    },
  },
  about: {
    sectionId: 'sobre',
    headingLead: 'Construída por quem une execução comercial',
    headingAccent: 'com operação real de IA.',
    subtitle:
      'A XPND elimina a distância entre teoria e entrega semanal. Você conta diretamente com condução sênior focada no que está sendo construído hoje — do diagnóstico ao time treinado.',
    companyFocusTitle: 'Engenharia Ativa · Validada em Operação Real',
    companyFocusDesc:
      'Cada fluxo implantado nasce de testes reais em esteiras comerciais, produção de mídia/vídeo assistida por IA e automações internas — reduzindo o esforço manual das equipes em até 69%.',
    metrics: [
      {
        value: '+20 anos',
        label: 'Vendas & Execução GTM',
        detail: 'Liderança comercial B2B, fechamento High-Ticket e funis de conversão previsíveis.',
      },
      {
        value: 'Até 69%',
        label: 'Menos Esforço Manual',
        detail: 'Compressão real de carga operacional com workflows sob medida e equipe treinada.',
      },
      {
        value: 'OnChain / Brasil',
        label: 'Atuação Global & BR',
        detail: 'Fluência em Cripto, Web3, Fintech e B2B desde 2018. Atendimento bilíngue EN/PT.',
      },
    ],
    specialistRole: 'CEO & Fundador · Implementação de IA & Treinamento',
    specialistName: 'Gabriel Pereira Gomes',
    specialistLocation: 'OnChain / Brasil · Remoto Brasil & Global',
    specialistSummary:
      'À frente da XPND como CEO e fundador, atuo diretamente 1-a-1 com empresas para implementar infraestrutura privada de IA, automações de growth e treinamento personalizado de equipes.',
    specialistAvailability: 'Agenda aberta para diagnósticos (PT & EN)',
    specialistCta: 'Falar diretamente com Gabriel',
    scenariosEyebrow: 'Impacto por Vertical',
    scenariosHeading: 'Onde a estrutura XPND gera resultado rápido',
    scenariosTabAria: 'Cenários de aplicação por setor',
    beforeLabel: 'Cenário Anterior',
    afterLabel: 'Depois com a XPND',
    scenarios: [
      {
        id: 'onchain-fintech',
        sector: 'OnChain, Web3 & Fintechs',
        tag: 'Velocidade + Domínio Técnico',
        before:
          'Times de growth, comunidade e BD sobrecarregados para produzir conteúdo diário, resumos de mercado e abordagem bilíngue com precisão.',
        after:
          'Esteira editorial e criativa guiada por dados + assistentes comerciais calibrados rodando de forma consistente em EN e PT.',
      },
      {
        id: 'legal',
        sector: 'Advocacia & Consultorias',
        tag: 'GDPR & LGPD-Ready',
        before:
          'Sócios gastando horas na triagem inicial e revisão de minutas padrão sem poder expor documentos em ferramentas abertas.',
        after:
          'Base jurídica isolada acelera síntese de autos, triagem e rascunhos com custódia local de dados.',
      },
      {
        id: 'b2b-services',
        sector: 'Serviços & Operações B2B',
        tag: 'Margem Operacional',
        before:
          'Dias perdidos para transformar reuniões de levantamento em proposta comercial e treinar novos colaboradores sem manuais claros.',
        after:
          'Assistentes treinados geram escopo preliminar em minutos enquanto manuais em vídeo aceleram a autonomia do time.',
      },
    ],
  },
  faq: {
    sectionId: 'faq',
    headingLead: 'Tudo o que você precisa saber',
    headingAccent: 'antes do próximo passo.',
    items: [
      {
        q: 'Nossa equipe não tem perfil técnico. Vamos conseguir operar os sistemas?',
        a: 'Com certeza. Tudo é desenhado para quem não programa. Seu time interage em português ou inglês natural dentro de fluxos claros, com treinamento personalizado ao vivo, manuais objetivos e vídeos curtos de apoio.',
      },
      {
        q: 'Vocês atendem empresas no Brasil e times internacionais?',
        a: 'Sim. Atendemos em Português e Inglês (OnChain / Brasil e atuação remota global), permitindo que empresas com operação no Brasil ou no exterior padronizem fluxos e treinamento de equipe em uma única estrutura.',
      },
      {
        q: 'Qual é o custo mensal de ferramentas após a implementação?',
        a: 'Seguimos disciplina enxuta rigorosa: priorizamos ferramentas abertas ou planos mínimos, cortando assinaturas redundantes que o time não usa. O objetivo é reduzir desperdício e elevar o retorno por pessoa.',
      },
      {
        q: 'Em quanto tempo começamos o treinamento da equipe ou o Sprint piloto?',
        a: 'Logo após a sessão de diagnóstico de 45 minutos, mapeamos os gargalos prioritários, travamos os limites de privacidade (GDPR & LGPD-ready) e iniciamos o ciclo de 4 semanas ou o cronograma personalizado para sua equipe em poucos dias.',
      },
    ],
  },
  contact: {
    sectionId: 'contato',
    sessionBadge: 'Sessão de Diagnóstico',
    sessionFormat: '1-a-1',
    sessionDuration: '45:00',
    sessionSummary:
      'Reunião executiva individual diretamente com Gabriel Pereira Gomes para mapear gargalos, validar arquitetura GDPR & LGPD e desenhar a implementação ou treinamento ideal.',
    agenda: [
      { label: '01. Mapeamento da rotina e custos', duration: '15 min' },
      { label: '02. Desenho privado GDPR & LGPD', duration: '15 min' },
      { label: '03. Plano de treinamento & execução', duration: '15 min' },
    ],
    whatsappBtn: 'Conversar no WhatsApp',
    sessionFooterNote: 'Resposta rápida · Sigilo corporativo absoluto',
    formHeadingLead: 'Pronto para ver a IA',
    formHeadingAccent: 'funcionando na sua rotina?',
    formSubtitle:
      'Preencha o essencial abaixo ou inicie uma conversa direta pelo WhatsApp ao lado.',
    fields: {
      nameLabel: 'Seu Nome *',
      namePlaceholder: 'Ex: Carlos Silva',
      phoneLabel: 'WhatsApp / Telefone *',
      phonePlaceholder: '(47) 99999-9999',
      companyLabel: 'Nome da Empresa *',
      companyPlaceholder: 'Nome da sua empresa',
      toggleShowDetails: 'Adicionar e-mail, porte e principal gargalo (opcional)',
      toggleHideDetails: 'Ocultar contexto adicional',
      emailLabel: 'E-mail Corporativo',
      emailPlaceholder: 'carlos@suaempresa.com.br',
      employeesLabel: 'Porte da Equipe',
      employeeOptions: [
        '3 a 10 colaboradores',
        '11 a 30 colaboradores',
        'Mais de 30 colaboradores',
        'Abaixo de 3 colaboradores',
      ],
      segmentLabel: 'Segmento de Atuação',
      segmentPlaceholder: 'Ex: OnChain/Fintech, Advocacia, Serviços B2B',
      bottleneckLabel: 'Principal gargalo operacional hoje',
      bottleneckPlaceholder: 'Ex: Propostas lentas, atendimento repetitivo, time sem padrão em IA...',
    },
    submitIdle: 'Solicitar Sessão de Diagnóstico',
    submitLoading: 'Preparando envio...',
    privacyNote: 'Seus dados nunca serão compartilhados. Atendimento confidencial (GDPR & LGPD).',
    submittedWebhookTitle: 'Solicitação enviada com sucesso',
    submittedDraftTitle: 'Resumo do diagnóstico pronto para envio',
    submittedWebhookBody:
      'Recebemos seus dados e entraremos em contato em breve para confirmar sua sessão de 45 minutos.',
    submittedDraftBody:
      'Caso seu aplicativo de e-mail não tenha aberto automaticamente, finalize agora em 1 clique pelo WhatsApp ou e-mail abaixo.',
    submitErrorFallback:
      'Não foi possível enviar automaticamente. Finalize em 1 clique pelo WhatsApp ou pelo rascunho de e-mail abaixo.',
    whatsappSendBtn: 'Enviar pelo WhatsApp',
    mailtoOpenBtn: 'Abrir e-mail',
    copySummaryBtn: 'Copiar resumo',
    copiedSummaryBtn: 'Resumo copiado!',
    editAnswersBtn: 'Editar respostas',
    notInformed: 'Não informado',
  },
  footer: {
    mission:
      'Implementação privada de IA e treinamento personalizado de equipes para empresas de 3 a 30 pessoas no Brasil e no exterior.',
    contactTitle: 'Contato',
    socialTitle: 'Canais',
    languageTitle: 'Idioma',
    copyright: 'XPND © 2026. Todos os direitos reservados.',
    privacyTrigger: 'Privacidade, GDPR & LGPD',
  },
  privacyModal: {
    eyebrow: 'GDPR, LGPD & Confidencialidade',
    title: 'Política de Privacidade e Sigilo',
    closeAria: 'Fechar política de privacidade',
    introPrefix: 'A XPND',
    introBody:
      'trata todas as informações enviadas por este site em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e princípios internacionais do GDPR, sob sigilo corporativo estrito.',
    sections: [
      {
        heading: '1. Dados coletados no diagnóstico',
        body: 'Quando você preenche o formulário ou inicia contato pelo WhatsApp ou e-mail, coletamos apenas as informações que optar por compartilhar: nome, e-mail corporativo, telefone/WhatsApp, empresa, segmento, porte da equipe e descrição do gargalo.',
      },
      {
        heading: '2. Finalidade exclusiva',
        body: 'Esses dados são usados unicamente para analisar o contexto da sua empresa, agendar a sessão de diagnóstico e estruturar a proposta. Nunca vendemos, alugamos ou expomos o contexto do seu negócio em plataformas públicas de treino de IA.',
      },
      {
        heading: '3. Retenção, correção e exclusão',
        body: 'Você pode solicitar acesso, atualização ou exclusão definitiva dos seus dados a qualquer momento enviando um e-mail para',
      },
    ],
    footerEmailPrefix: '',
    confirmBtn: 'Entendido',
  },
  notFound: {
    code: '404 · Página não encontrada',
    title: 'Este endereço não existe.',
    desc: 'O link pode ter mudado. Volte para a versão principal em Inglês ou acesse a página em Português.',
    homeBtn: 'Go to English Home',
    ptBtn: 'Ir para página em Português',
  },
};
