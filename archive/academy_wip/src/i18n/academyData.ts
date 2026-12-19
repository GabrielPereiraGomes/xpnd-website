import { Locale } from '../site.config';

export interface AcademyExercise {
  id: string;
  title: string;
  instruction: string;
  deliverable: string;
  promptTemplate?: string;
}

export interface AcademyLesson {
  id: string;
  num: string;
  title: string;
  duration: string;
  type: 'Watch + Practice' | 'Workshop';
  youtubeEmbedId?: string;
  videoPlaceholderCaption: string;
  summary: string;
  transcript: string;
  takeaways: string[];
  exercises: AcademyExercise[];
}

export interface AcademyCourse {
  slug: string;
  category: 'foundations' | 'operations' | 'growth';
  categoryLabel: string;
  level: string;
  totalDuration: string;
  lessonCountLabel: string;
  title: string;
  subtitle: string;
  outcomes: string[];
  lessons: AcademyLesson[];
}

export interface AcademyCopy {
  badge: string;
  headingLead: string;
  headingAccent: string;
  subtitle: string;
  searchPlaceholder: string;
  categories: { key: 'all' | 'foundations' | 'operations' | 'growth'; label: string }[];
  freeBadge: string;
  startCourseBtn: string;
  backToCatalog: string;
  syllabusHeading: string;
  whatYouWillDoHeading: string;
  summaryTab: string;
  transcriptTab: string;
  watchYoutubeSoon: string;
  keyTakeawaysHeading: string;
  exercisesHeading: string;
  exercisesSubtitle: string;
  copyPromptBtn: string;
  copiedPromptBtn: string;
  markCompleteBtn: string;
  completedBadge: string;
  nextLessonBtn: string;
  teamBannerTitle: string;
  teamBannerDesc: string;
  teamBannerCta: string;
  emptySearchText: string;
  courses: AcademyCourse[];
}

export const ACADEMY_DATA: Record<Locale, AcademyCopy> = {
  en: {
    badge: 'XPND Academy · Open & Free Curriculum',
    headingLead: 'Practical AI courses built for',
    headingAccent: 'real teams and daily operators.',
    subtitle:
      'Watch structured video walkthroughs, switch between Summary and Transcript, and run the hands-on exercises below with your team — zero sign-up wall.',
    searchPlaceholder: 'Search courses or topics...',
    categories: [
      { key: 'all', label: 'All Courses' },
      { key: 'foundations', label: 'Foundations' },
      { key: 'operations', label: 'Team Operations' },
      { key: 'growth', label: 'Content & Growth' },
    ],
    freeBadge: 'Free Course',
    startCourseBtn: 'Open Course',
    backToCatalog: 'All Courses',
    syllabusHeading: 'Course Curriculum',
    whatYouWillDoHeading: 'What you will put into practice',
    summaryTab: 'Summary',
    transcriptTab: 'Transcript',
    watchYoutubeSoon: 'YouTube video slot ready — first episodes publishing alongside X & YouTube launch',
    keyTakeawaysHeading: 'Key takeaways',
    exercisesHeading: 'Putting it into practice · Exercises',
    exercisesSubtitle:
      'Complete these practical drills right after watching. Progress saves locally in your browser.',
    copyPromptBtn: 'Copy template',
    copiedPromptBtn: 'Copied!',
    markCompleteBtn: 'Mark exercise completed',
    completedBadge: 'Completed',
    nextLessonBtn: 'Next lesson',
    teamBannerTitle: 'Want these workflows implemented and tailored for your team?',
    teamBannerDesc:
      'Gabriel works 1-on-1 with 3–30 person companies globally and in Brazil to deploy isolated AI workflows and deliver custom team training.',
    teamBannerCta: 'Book Custom Team Diagnostic',
    emptySearchText: 'No courses matched that filter. Clear search to view all tracks.',
    courses: [
      {
        slug: 'ai-fluency-operators',
        category: 'foundations',
        categoryLabel: 'Foundations',
        level: 'Executive & Team',
        totalDuration: '28 min',
        lessonCountLabel: '3 lessons + 6 exercises',
        title: 'AI Fluency for Business Operators',
        subtitle:
          'Move from random chat prompts to structured delegation, clear context files, and safe team review habits.',
        outcomes: [
          'Audit where your team leaks manual hours every week before buying new tools',
          'Write company-context briefs that stop generic AI output permanently',
          'Apply the 4-check human verification routine on commercial and legal work',
        ],
        lessons: [
          {
            id: 'op-01',
            num: '01',
            title: 'From Tool Sprawl to One Daily System',
            duration: '9 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Module 01 Video Briefing · Replace with YouTube Embed ID once published',
            summary:
              'Most 3–30 person teams treat AI like a novelty search box, racking up unused subscriptions while still drafting proposals, meeting follow-ups, and intake replies manually. This lesson walks through mapping your highest-friction workflows before picking a single tool.',
            transcript:
              'Welcome to Lesson 1 of AI Fluency for Business Operators. Before writing a single prompt, look at your last 5 business days. Where did qualified staff spend over 3 hours doing structured repetition? Usually it hides in three places: lead intake, proposal drafting, and status follow-ups. Instead of buying five disconnected apps, we anchor one clean input-to-output specification first...',
            takeaways: [
              'Never buy software before defining the manual bottleneck and weekly hours at stake.',
              'Track recurring workflows across intake, drafting, internal synthesis, and client handoff.',
              'Standardizing one 4-step workflow beats 20 ad-hoc chat tabs.',
            ],
            exercises: [
              {
                id: 'ex-op-01-a',
                title: 'Exercise 1 · 15-Minute Friction Audit',
                instruction:
                  'List the 3 most repetitive written or triage tasks performed every week across your company, and estimate weekly hours spent.',
                deliverable: '3 ranked workflows with current weekly time cost.',
              },
              {
                id: 'ex-op-01-b',
                title: 'Exercise 2 · Build Your Context Brief Header',
                instruction:
                  'Copy the starter context structure below into a shared internal doc before running any team prompt:',
                deliverable: 'Reusable 1-page Company Context Doc saved for your staff.',
                promptTemplate: `COMPANY CONTEXT BRIEF\n- Business & Offer: [1-sentence plain summary]\n- Ideal Client: [Team size, industry, core pain]\n- Tone of Voice: [Calm, executive, zero buzzwords]\n- Hard Boundaries: [Never invent pricing, client names, or legal claims]`,
              },
            ],
          },
          {
            id: 'op-02',
            num: '02',
            title: 'Writing Instructions That Sound Like Your Partners',
            duration: '11 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Module 02 Video Briefing · Replace with YouTube Embed ID once published',
            summary:
              'Why most AI outputs sound robotic — and how pairing real historical emails with explicit negative rules turns assistants into reliable first-draft partners.',
            transcript:
              'Generic AI copy has an unmistakable fingerprint: inflated adjectives, vague promises, and bloated intros. To fix it, feed 3 real messages your best closer or partner actually sent, then list the exact words and patterns your company bans...',
            takeaways: [
              'Real examples beat abstract style adjectives 10-to-1.',
              'Always attach an explicit ban list (jargon, exaggerated claims, invented numbers).',
              'Separate data extraction from final commercial phrasing.',
            ],
            exercises: [
              {
                id: 'ex-op-02-a',
                title: 'Exercise 1 · Voice Calibration Sample',
                instruction:
                  'Collect 3 winning emails or client proposals written by your team and test rewriting a fresh inbound inquiry using this rubric.',
                deliverable: 'Calibrated first-draft proposal matching partner tone.',
                promptTemplate: `Rewrite the draft below to match the cadence and restraint of our 3 attached examples.\nRules:\n1. Keep sentences under 20 words where possible.\n2. Use only facts present in the brief.\n3. End with one clear next step.`,
              },
            ],
          },
          {
            id: 'op-03',
            num: '03',
            title: 'Privacy Boundaries: GDPR & LGPD-Ready Team Habits',
            duration: '8 min',
            type: 'Workshop',
            videoPlaceholderCaption:
              'Module 03 Video Briefing · Replace with YouTube Embed ID once published',
            summary:
              'Practical rules every non-technical staff member should follow before pasting contracts, financial tables, or client data into any AI environment.',
            transcript:
              'Security breaks down at the habit level, not just the server level. In this module we establish a simple red-amber-green data classification table for your whole company so staff know instantly what requires isolated workspaces and local backups...',
            takeaways: [
              'Verify training opt-out and data isolation policies before onboarding any workspace.',
              'Classify business files into Public, Internal SOP, and Restricted Client PII.',
              'Keep versioned local backups of key playbooks and client memories.',
            ],
            exercises: [
              {
                id: 'ex-op-03-a',
                title: 'Exercise 1 · Team Data Boundary Checklist',
                instruction:
                  'Run a 10-minute audit with leads to mark which folders (contracts, HR, CRM exports) are restricted from public accounts.',
                deliverable: '1-page Team Privacy Charter pinned in onboarding.',
              },
            ],
          },
        ],
      },
      {
        slug: 'private-ai-workflows-teams',
        category: 'operations',
        categoryLabel: 'Team Operations',
        level: 'Implementation',
        totalDuration: '32 min',
        lessonCountLabel: '2 lessons + 4 exercises',
        title: 'Private Workflows & Custom Team Training',
        subtitle:
          'How to structure internal assistants for sales qualification, standardized proposals, and fast onboarding.',
        outcomes: [
          'Connect inbound discovery notes to structured proposal drafts in under 1 minute',
          'Design role-based training sessions so adoption sticks after Week 1',
          'Track weekly effort compression honestly across departments',
        ],
        lessons: [
          {
            id: 'tm-01',
            num: '01',
            title: 'Intake-to-Proposal Workflow Blueprint',
            duration: '16 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Module 01 Video Briefing · Replace with YouTube Embed ID once published',
            summary:
              'Step-by-step walkthrough turning raw call notes into an accurate scope document without manual formatting.',
            transcript:
              'Every service business loses momentum between a great discovery call and sending the written scope. Here is the exact 3-step pipeline: structured call notes, validated assumption check, and formatted executive output...',
            takeaways: [
              'Standardize 5 mandatory intake fields on every discovery call.',
              'Force the assistant to flag missing facts instead of guessing scope details.',
              'Keep a human partner approval step before sending any client document.',
            ],
            exercises: [
              {
                id: 'ex-tm-01-a',
                title: 'Exercise 1 · Discovery Call Note Template',
                instruction:
                  'Adopt the 5-block call intake structure below on your next 3 prospect calls.',
                deliverable: 'Completed call notes ready for 45-second scope drafting.',
                promptTemplate: `Extract strictly verified facts from these call notes:\n1. Team Size & Industry\n2. Primary Bottleneck\n3. Current Tools\n4. Privacy Constraints\n5. Missing Information (list unknowns separately — do not invent)`,
              },
            ],
          },
          {
            id: 'tm-02',
            num: '02',
            title: 'Running a Practical 60-Minute Team Training',
            duration: '16 min',
            type: 'Workshop',
            videoPlaceholderCaption:
              'Module 02 Video Briefing · Replace with YouTube Embed ID once published',
            summary:
              'Why lecture-style AI webinars fail — and the exact live-screen exercise format that gets non-technical staff shipping real work in one hour.',
            transcript:
              'Never teach AI with slide decks alone. Bring two real unfinished tasks from your team, share screen, build the flow live together, and have each participant run their own variation before ending the call...',
            takeaways: [
              'Split training by role (Sales, Ops, Leadership) rather than one giant room.',
              'Have every attendee bring one real unfinished deliverable to the session.',
              'Record the final 10-minute walkthrough as an onboarding video SOP.',
            ],
            exercises: [
              {
                id: 'ex-tm-02-a',
                title: 'Exercise 1 · Design Your Department Drill',
                instruction:
                  'Pick one team function and schedule a 45-minute live exercise testing one standardized workflow together.',
                deliverable: 'Recorded 5-minute SOP walkthrough saved for your team.',
              },
            ],
          },
        ],
      },
      {
        slug: 'ai-content-growth-systems',
        category: 'growth',
        categoryLabel: 'Content & Growth',
        level: 'Growth & Media',
        totalDuration: '24 min',
        lessonCountLabel: '2 lessons + 3 exercises',
        title: 'AI-Powered Content & Social Growth Systems',
        subtitle:
          'Turn real company work into consistent X threads, YouTube lessons, and creative pipelines without generic AI noise.',
        outcomes: [
          'Build a "Deliver = Document" content cadence straight from real client work',
          'Apply strict anti-slop quality gates so brand authority compounds',
          'Connect open educational assets cleanly to diagnostic bookings',
        ],
        lessons: [
          {
            id: 'gr-01',
            num: '01',
            title: 'The "Build & Document" X-to-YouTube Flywheel',
            duration: '12 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Module 01 Video Briefing · Replace with YouTube Embed ID once published',
            summary:
              'How to publish high-signal lessons on X and YouTube straight from workflows you actually built — turning real execution into inbound trust.',
            transcript:
              'The internet has zero appetite for abstract AI theory. What builds trust globally is showing the actual problem you solved this week, the exact structure that worked, and giving viewers an exercise they can run themselves...',
            takeaways: [
              'Test ideas concisely on X before turning proven insights into deep YouTube lessons.',
              'Anchor every post around a real metric, friction point, or before-and-after architecture.',
              'Pair free YouTube videos with written exercises inside your Academy hub.',
            ],
            exercises: [
              {
                id: 'ex-gr-01-a',
                title: 'Exercise 1 · Extract 3 Lessons from This Week’s Work',
                instruction:
                  'Take one bottleneck your team solved this week and outline 1 concise X post + 1 5-minute video walkthrough.',
                deliverable: 'Ready-to-record outline with 1 practical viewer exercise.',
                promptTemplate: `Turn this solved operational problem into:\n1. A plain-English X post (<260 chars) stating the problem, fix, and real result.\n2. A 3-point YouTube lesson outline + 1 actionable homework exercise for viewers.`,
              },
            ],
          },
          {
            id: 'gr-02',
            num: '02',
            title: 'Quality Gates: Keeping Brand Copy Human',
            duration: '12 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Module 02 Video Briefing · Replace with YouTube Embed ID once published',
            summary:
              'The final editorial checklist to strip synthetic phrasing, exaggerated claims, and bloated formatting from every public asset.',
            transcript:
              'Speed without taste destroys trust. In this final lesson we walk through a fast 5-line edit pass before any post, script, or landing page ships...',
            takeaways: [
              'Delete hype adjectives ("revolutionary", "game-changing", "seamless").',
              'Lead with the real constraint, real numbers, or concrete mechanism.',
              'Verify every public page works cleanly on mobile and respects contrast and clarity.',
            ],
            exercises: [
              {
                id: 'ex-gr-02-a',
                title: 'Exercise 1 · 5-Line De-Slop Audit',
                instruction:
                  'Run your next draft headline, post, or email through a strict concrete-noun and plain-verb audit.',
                deliverable: 'Tighter, human-voiced copy ready to publish.',
              },
            ],
          },
        ],
      },
    ],
  },
  pt: {
    badge: 'XPND Academy · Currículo Aberto e Gratuito',
    headingLead: 'Cursos práticos de IA feitos para',
    headingAccent: 'equipes reais e operação diária.',
    subtitle:
      'Assista às aulas em vídeo, alterne entre Resumo e Transcrição e execute os exercícios práticos abaixo com o seu time — acesso livre e direto.',
    searchPlaceholder: 'Buscar cursos ou temas...',
    categories: [
      { key: 'all', label: 'Todos os Cursos' },
      { key: 'foundations', label: 'Fundamentos' },
      { key: 'operations', label: 'Operação & Equipe' },
      { key: 'growth', label: 'Conteúdo & Growth' },
    ],
    freeBadge: 'Curso Gratuito',
    startCourseBtn: 'Abrir Curso',
    backToCatalog: 'Todos os Cursos',
    syllabusHeading: 'Módulos e Aulas',
    whatYouWillDoHeading: 'O que você vai colocar em prática',
    summaryTab: 'Resumo',
    transcriptTab: 'Transcrição',
    watchYoutubeSoon: 'Player pronto para YouTube — primeiras aulas estreando junto ao canal no X e YouTube',
    keyTakeawaysHeading: 'Pontos-chave da aula',
    exercisesHeading: 'Colocando em prática · Exercícios',
    exercisesSubtitle:
      'Execute os exercícios logo após assistir ao vídeo. Seu progresso fica salvo localmente no navegador.',
    copyPromptBtn: 'Copiar modelo',
    copiedPromptBtn: 'Copiado!',
    markCompleteBtn: 'Marcar exercício como concluído',
    completedBadge: 'Concluído',
    nextLessonBtn: 'Próxima aula',
    teamBannerTitle: 'Quer esses fluxos implementados e treinados de forma personalizada na sua empresa?',
    teamBannerDesc:
      'Gabriel atua diretamente 1-a-1 com empresas de 3 a 30 pessoas no Brasil e no exterior para implantar IA isolada e conduzir treinamento prático de equipes.',
    teamBannerCta: 'Agendar Diagnóstico da Equipe',
    emptySearchText: 'Nenhum curso encontrado para esse filtro. Limpe a busca para ver todos.',
    courses: [
      {
        slug: 'ai-fluency-operators',
        category: 'foundations',
        categoryLabel: 'Fundamentos',
        level: 'Liderança & Equipe',
        totalDuration: '28 min',
        lessonCountLabel: '3 aulas + 6 exercícios',
        title: 'Fluência Prática em IA para Operações',
        subtitle:
          'Saia do uso solto no chat para fluxos claros de delegação, manuais de contexto da empresa e revisão humana segura.',
        outcomes: [
          'Auditar onde a equipe perde horas manuais toda semana antes de assinar novas ferramentas',
          'Montar um documento de contexto empresarial que acaba com respostas genéricas',
          'Aplicar uma rotina simples de verificação em entregas comerciais e jurídicas',
        ],
        lessons: [
          {
            id: 'op-01',
            num: '01',
            title: 'Do Excesso de Ferramentas ao Fluxo Único',
            duration: '9 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Vídeo Aula 01 · Conecte o ID do YouTube assim que publicar o episódio',
            summary:
              'A maioria das equipes de 3 a 30 pessoas usa IA como busca avulsa e acumula assinaturas pagas enquanto propostas, atas e triagens continuam 100% manuais. Veja como mapear gargalos antes de escolher qualquer software.',
            transcript:
              'Bem-vindo à Aula 1. Antes de escrever qualquer prompt, olhe para os últimos 5 dias úteis da sua operação. Onde pessoas qualificadas gastaram mais de 3 horas fazendo repetição estruturada? Quase sempre está na triagem comercial, montagem de propostas e resumos internos...',
            takeaways: [
              'Nunca assine ferramentas sem medir antes o gargalo e as horas semanais envolvidas.',
              'Mapeie rotinas recorrentes em atendimento, propostas, síntese interna e repasse.',
              'Padronizar 1 fluxo sólido vale mais que 20 abas soltas.',
            ],
            exercises: [
              {
                id: 'ex-op-01-a',
                title: 'Exercício 1 · Auditoria Rápida de 15 Minutos',
                instruction:
                  'Liste as 3 tarefas repetitivas de escrita ou triagem mais frequentes da semana na empresa e estime o total de horas gastas.',
                deliverable: '3 fluxos ranqueados por custo semanal de tempo.',
              },
              {
                id: 'ex-op-01-b',
                title: 'Exercício 2 · Cabeçalho de Contexto da Empresa',
                instruction:
                  'Copie o bloco abaixo para um documento interno compartilhado antes de rodar prompts com seu time:',
                deliverable: 'Documento de 1 página reutilizável pela equipe.',
                promptTemplate: `CONTEXTO OFICIAL DA EMPRESA\n- Negócio & Oferta: [Resumo direto em 1 frase]\n- Cliente Ideal: [Porte, setor e principal dor]\n- Tom de Voz: [Direto, executivo, sem clichês]\n- Limites Rígidos: [Nunca inventar preços, clientes ou prazos]`,
              },
            ],
          },
          {
            id: 'op-02',
            num: '02',
            title: 'Instruções que Escrevem no Padrão dos Sócios',
            duration: '11 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Vídeo Aula 02 · Conecte o ID do YouTube assim que publicar o episódio',
            summary:
              'Por que a maioria dos textos gerados por IA parece artificial — e como combinar exemplos reais da empresa com regras claras de proibição.',
            transcript:
              'Texto genérico de IA tem assinatura óbvia: adjetivos vazios e introduções longas. Para resolver, alimente 3 e-mails ou propostas reais que já fecharam contratos e anexe uma lista explícita do que nunca usar...',
            takeaways: [
              'Exemplos reais calibram o tom muito melhor que adjetivos soltos.',
              'Inclua sempre lista explícita do que evitar (jargão, exageros, dados inventados).',
              'Separe extração de fatos da redação comercial final.',
            ],
            exercises: [
              {
                id: 'ex-op-02-a',
                title: 'Exercício 1 · Calibração com Mensagens Reais',
                instruction:
                  'Reúna 3 mensagens vencedoras do seu time comercial e teste reescrever uma resposta de entrada seguindo as regras abaixo.',
                deliverable: 'Rascunho calibrado no tom real dos sócios.',
                promptTemplate: `Reescreva o rascunho abaixo no mesmo ritmo e sobriedade dos 3 exemplos anexados.\nRegras:\n1. Frases curtas e objetivas.\n2. Use apenas fatos presentes nas notas.\n3. Feche com um próximo passo claro.`,
              },
            ],
          },
          {
            id: 'op-03',
            num: '03',
            title: 'Fronteiras de Sigilo: Hábitos GDPR & LGPD na Prática',
            duration: '8 min',
            type: 'Workshop',
            videoPlaceholderCaption:
              'Vídeo Aula 03 · Conecte o ID do YouTube assim que publicar o episódio',
            summary:
              'Regras simples que qualquer colaborador não-técnico precisa seguir antes de colar contratos, planilhas ou dados de clientes em ferramentas de IA.',
            transcript:
              'Segurança começa no hábito diário da equipe. Nesta aula montamos uma tabela simples de classificação em três níveis para o time saber na hora o que exige ambiente isolado e backup local...',
            takeaways: [
              'Verifique políticas de isolamento e bloqueio de treino antes de liberar o uso ao time.',
              'Classifique arquivos em Público, Manual Interno e Dados Restritos de Clientes.',
              'Mantenha backups locais versionados sob posse da empresa.',
            ],
            exercises: [
              {
                id: 'ex-op-03-a',
                title: 'Exercício 1 · Checklist de Sigilo da Equipe',
                instruction:
                  'Reserve 10 minutos com a liderança para mapear quais pastas (contratos, RH, financeiro) são proibidas em contas comuns.',
                deliverable: 'Guia simples de 1 página fixado na integração do time.',
              },
            ],
          },
        ],
      },
      {
        slug: 'private-ai-workflows-teams',
        category: 'operations',
        categoryLabel: 'Operação & Equipe',
        level: 'Implementação',
        totalDuration: '32 min',
        lessonCountLabel: '2 aulas + 4 exercícios',
        title: 'Fluxos Privados e Treinamento de Equipes',
        subtitle:
          'Como estruturar assistentes internos de triagem comercial, minutas de propostas e capacitação prática de equipe.',
        outcomes: [
          'Converter notas de reunião em minuta de proposta em menos de 1 minuto',
          'Conduzir treinamentos práticos por função para que a adoção dure após a Semana 1',
          'Medir compressão de esforço manual de forma honesta por área',
        ],
        lessons: [
          {
            id: 'tm-01',
            num: '01',
            title: 'Da Reunião de Levantamento à Proposta em 45s',
            duration: '16 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Vídeo Aula 01 · Conecte o ID do YouTube assim que publicar o episódio',
            summary:
              'Passo a passo para transformar anotações brutas de call comercial em proposta padronizada sem perder tempo com formatação.',
            transcript:
              'Toda empresa de serviços perde tração entre uma boa reunião e o envio da proposta. Veja o fluxo em 3 etapas: notas padronizadas, trava anti-alucinação para dados faltantes e saída executiva...',
            takeaways: [
              'Padronize 5 campos obrigatórios em toda reunião de diagnóstico.',
              'Obrigue o sistema a listar lacunas em vez de chutar valores ou prazos.',
              'Mantenha revisão humana final antes de qualquer envio ao cliente.',
            ],
            exercises: [
              {
                id: 'ex-tm-01-a',
                title: 'Exercício 1 · Estrutura Padrão de Notas de Call',
                instruction:
                  'Aplique os 5 blocos abaixo nas suas próximas 3 reuniões comerciais.',
                deliverable: 'Notas limpas prontas para gerar minuta padronizada.',
                promptTemplate: `Extraia exclusivamente fatos confirmados destas notas de reunião:\n1. Porte da equipe e setor\n2. Gargalo principal relatado\n3. Ferramentas atuais\n4. Restrições de sigilo\n5. Lacunas não informadas (liste separado sem inventar)`,
              },
            ],
          },
          {
            id: 'tm-02',
            num: '02',
            title: 'Como Conduzir um Treinamento Prático de 60 Minutos',
            duration: '16 min',
            type: 'Workshop',
            videoPlaceholderCaption:
              'Vídeo Aula 02 · Conecte o ID do YouTube assim que publicar o episódio',
            summary:
              'Por que palestras teóricas sobre IA não mudam a rotina — e o formato ao vivo em tela que coloca o time produzindo na mesma hora.',
            transcript:
              'Nunca treine sua equipe apenas com slides. Peça para cada área trazer duas demandas reais inacabadas da semana, compartilhe a tela e execute junto até todos rodarem sua própria variação...',
            takeaways: [
              'Divida o treinamento por função (Comercial, Operações, Sócios) em grupos enxutos.',
              'Trabalhe exclusivamente sobre entregas reais inacabadas da empresa.',
              'Grave os últimos 10 minutos validados como vídeo SOP para novos contratados.',
            ],
            exercises: [
              {
                id: 'ex-tm-02-a',
                title: 'Exercício 1 · Roteiro de Oficina por Área',
                instruction:
                  'Escolha uma área da empresa e agende uma sessão prática de 45 minutos testando 1 fluxo real do começo ao fim.',
                deliverable: 'Vídeo curto de 5 min salvo como guia interno da área.',
              },
            ],
          },
        ],
      },
      {
        slug: 'ai-content-growth-systems',
        category: 'growth',
        categoryLabel: 'Conteúdo & Growth',
        level: 'Growth & Mídia',
        totalDuration: '24 min',
        lessonCountLabel: '2 aulas + 3 exercícios',
        title: 'Sistemas de Conteúdo & Growth com IA',
        subtitle:
          'Transforme o trabalho real da empresa em posts no X, aulas no YouTube e esteira criativa sem cara genérica de IA.',
        outcomes: [
          'Operar o modelo "Executar = Documentar" direto das entregas reais',
          'Aplicar filtro editorial anti-slop para construir autoridade sólida',
          'Conectar aulas gratuitas no YouTube/Academy ao agendamento de diagnósticos',
        ],
        lessons: [
          {
            id: 'gr-01',
            num: '01',
            title: 'O Motor X → YouTube Baseado em Execução Real',
            duration: '12 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Vídeo Aula 01 · Conecte o ID do YouTube assim que publicar o episódio',
            summary:
              'Como transformar os fluxos que você realmente construiu na semana em publicações de alto sinal no X e aulas práticas no YouTube.',
            transcript:
              'A audiência está saturada de teoria vazia sobre IA. O que constrói autoridade global e no Brasil é mostrar o gargalo real resolvido nesta semana, a arquitetura exata aplicada e entregar um exercício pronto...',
            takeaways: [
              'Valide ângulos curtos no X antes de gravar aulas longas no YouTube.',
              'Baseie toda pauta em métrica real, economia de esforço ou arquitetura concreta.',
              'Conecte cada vídeo do YouTube a um exercício prático na XPND Academy.',
            ],
            exercises: [
              {
                id: 'ex-gr-01-a',
                title: 'Exercício 1 · Extrair 3 Pautas da Sua Semana',
                instruction:
                  'Pegue 1 problema real resolvido esta semana e transforme em 1 post curto de X + 1 roteiro de vídeo de 5 minutos.',
                deliverable: 'Roteiro pronto para gravar com 1 tarefa prática ao final.',
                promptTemplate: `Transforme este problema operacional resolvido em:\n1. Um post direto no X (<260 caracteres) com problema, solução e impacto.\n2. Um roteiro de vídeo de 3 blocos para o YouTube + 1 exercício prático para quem assistir.`,
              },
            ],
          },
          {
            id: 'gr-02',
            num: '02',
            title: 'Filtro Anti-Slop: Revisão Humana Antes de Publicar',
            duration: '12 min',
            type: 'Watch + Practice',
            videoPlaceholderCaption:
              'Vídeo Aula 02 · Conecte o ID do YouTube assim que publicar o episódio',
            summary:
              'Checklist rápido de 5 pontos para limpar clichês de IA, promessas exageradas e excesso visual antes de publicar qualquer peça.',
            transcript:
              'Velocidade sem critério derruba credibilidade. Nesta aula aplicamos uma revisão rápida de 5 passos em qualquer legenda, roteiro ou página antes de ir ao ar...',
            takeaways: [
              'Corte adjetivos vazios ("revolucionário", "mágico", "infalível").',
              'Abra sempre com o fato concreto, restrição real ou mecanismo verificável.',
              'Teste leitura em celular e contraste antes de subir qualquer página.',
            ],
            exercises: [
              {
                id: 'ex-gr-02-a',
                title: 'Exercício 1 · Pente-Fino em 5 Linhas',
                instruction:
                  'Passe sua próxima headline ou roteiro por uma revisão removendo todo adjetivo genérico e checando clareza em voz alta.',
                deliverable: 'Texto limpo, humano e pronto para publicar.',
              },
            ],
          },
        ],
      },
    ],
  },
};
