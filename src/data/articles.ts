import { Locale } from '../site.config';

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: { bold?: string; text: string }[] }
  | { type: 'ordered'; items: { bold?: string; text: string }[] }
  | { type: 'code'; filename: string; language: string; code: string; caption?: string }
  | {
      type: 'comparison';
      leftTitle: string;
      leftTone: 'positive';
      leftItems: string[];
      rightTitle: string;
      rightTone: 'caution';
      rightItems: string[];
    }
  | {
      type: 'tracks';
      items: { num: string; title: string; subtitle: string; bullets: string[] }[];
    }
  | { type: 'callout'; label: string; text: string };

export interface ArticleLocalizedContent {
  slug: string;
  title: string;
  titleLead: string;
  titleAccent: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  tags: string[];
  leadQuote: string;
  blocks: ArticleBlock[];
  closingQuestion: string;
}

export interface ArticleEntry {
  id: string;
  publishedIso: string;
  author: {
    name: string;
    roleByLocale: Record<Locale, string>;
    handle: string;
    xUrl: string;
    avatar: string;
  };
  en: ArticleLocalizedContent;
  pt: ArticleLocalizedContent;
}

export const ARTICLES: ArticleEntry[] = [
  {
    id: 'meta-muse-personal-os',
    publishedIso: '2026-12-19',
    author: {
      name: 'Gabriel Gomes',
      roleByLocale: {
        en: 'CEO, XPND',
        pt: 'CEO, XPND',
      },
      handle: '@gabrielgpg',
      xUrl: 'https://x.com/gabrielgpg',
      avatar: '/assets/gabriel-ceo.jpg',
    },
    en: {
      slug: 'meta-muse-personal-os',
      title:
        '99% of people use Meta Muse like a chatbot. Here is how to run it as a personal OS (without giving Meta your soul).',
      titleLead: '99% of people use Meta Muse like a chatbot.',
      titleAccent: 'Here is how to run it as a personal OS.',
      seoTitle:
        'Meta Muse Guide (2026): How to Run It as a Personal OS Without Lock-In | XPND',
      seoDescription:
        'Step-by-step builder guide by Gabriel Gomes (CEO, XPND): SOUL.md setup, Spaces, Side Chats, workflows replacing $100/mo SaaS tools, privacy controls, and GitHub/Supabase anti-lock-in.',
      excerpt:
        'Underneath the chat UI, Meta Muse is a persistent cloud VM running the markdown brain architecture popularized by OpenClaw. Here is my practical breakdown and step-by-step setup.',
      category: 'AI Agents & Ops',
      readTime: '7 min read',
      publishedLabel: 'Dec 19, 2026',
      tags: ['AI Agents', 'Meta Muse', 'OpenClaw', 'Automation', 'OPSEC'],
      leadQuote:
        'Meta Muse hit 5 million downloads in 22 days. Faster than ChatGPT. Most people use it to summarize PDFs and miss the entire architecture underneath.',
      blocks: [
        {
          type: 'p',
          text: 'Meta Muse hit 5 million downloads in 22 days. Faster than ChatGPT.',
        },
        {
          type: 'p',
          text: 'Most people downloaded it, asked it to summarize a PDF or plan a weekend trip, and moved on. That misses the entire point.',
        },
        {
          type: 'p',
          text: 'Underneath the clean chat UI, Muse is not another Q&A bot. It is a persistent cloud VM with a real Chromium browser, scheduled background routines, mini-app generation, and the exact markdown brain architecture (SOUL.md, AGENTS.md) popularized by OpenClaw.',
        },
        {
          type: 'p',
          text: 'I spent time breaking down what actually works, what breaks, and the workflows already saving real money and hours every week. Here is the builder breakdown and step-by-step setup to turn Meta Muse into a personal operating system without locking yourself into Meta.',
        },
        {
          type: 'h2',
          id: 'what-it-actually-is',
          text: '1. What Meta Muse actually is (minus the hype)',
        },
        {
          type: 'p',
          text: 'Meta launched Muse in September 2026 out of Meta Superintelligence Labs. It runs on Muse Spark 1.3 (built for agentic execution and coding), paired with Muse Ember for lighter tasks and real-time voice/avatars. It lives inside its own app (iOS, Android, Web, Mac), natively inside WhatsApp, and extends to Ray-Ban and Oakley AI glasses.',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Muse Secure VM:',
              text: 'Your agent runs inside a dedicated persistent sandbox with a real browser. When you close the app, it keeps working in the background.',
            },
            {
              bold: 'Sentinel:',
              text: 'A safety layer that monitors actions and pauses for explicit human approval before executing high-impact steps (sending external messages, confirming bookings, spending money).',
            },
          ],
        },
        {
          type: 'callout',
          label: 'Architecture note',
          text: 'Under the hood, Muse uses the exact same plain-text workspace structure (SOUL.md, AGENTS.md, IDENTITY.md, USER.md, TOOLS.md) popularized by OpenClaw, a design inspiration Meta itself acknowledged publicly. Meta did not invent a new agent paradigm. They packaged the power-user terminal agent for 3+ billion mainstream users with zero setup.',
        },
        {
          type: 'h2',
          id: 'real-workflows',
          text: '2. What is actually working in practice (real workflows, zero theory)',
        },
        {
          type: 'p',
          text: 'Ignore the generic "AI will change everything" demos. After testing Muse across real daily and business workflows, here is where it actually delivers ROI right now.',
        },
        {
          type: 'h3',
          text: 'A. Autonomous life admin & real money saved',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Flight compensation & refunds:',
              text: 'Filing delay claims and refund requests automatically (in real airline delay cases, Muse secured $250 in flight credits in under 5 minutes).',
            },
            {
              bold: 'High-ticket research & negotiation:',
              text: 'Scraping local listings or dealerships into a structured spreadsheet, comparing offers, hunting coupons, and drafting negotiation texts before you ever step into a call.',
            },
            {
              bold: 'Subscription audits:',
              text: 'Scanning 6 months of email receipts to surface forgotten recurring charges and draft cancellation requests.',
            },
          ],
        },
        {
          type: 'h3',
          text: 'B. Spaces + Routines (the quiet SaaS killer)',
        },
        {
          type: 'p',
          text: 'Inside your Muse Library, you can build Spaces: custom, interactive mini-apps generated from a single prompt. Combine Spaces with recurring Routines, and Muse starts replacing paid subscriptions.',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'The "ManyChat Killer" for Instagram:',
              text: 'Build a custom Space that pulls your Reels performance, audience peak hours, and Instagram DMs into one dashboard. Muse pre-drafts replies so you just click Approve, Reject, or Archive in batches. Pair that with a 5-minute recurring routine that checks comments on a post and DMs a resource link to anyone commenting your keyword. That single workflow replaces tools costing $50 to $150/month.',
            },
            {
              bold: '1-Prompt Personal Dashboards:',
              text: 'Everything from a cross-platform streaming tracker (pulling top releases across Netflix, HBO, Prime, Disney, and Apple TV) to personal finance dashboards tracking net worth, bills, budgets, and subscriptions.',
            },
          ],
        },
        {
          type: 'h2',
          id: 'reality-check',
          text: '3. Where Muse crushes vs. where it breaks',
        },
        {
          type: 'p',
          text: 'Every tool has sharp edges. Here is the honest filter before you migrate critical workflows.',
        },
        {
          type: 'comparison',
          leftTitle: 'Where Muse works really well',
          leftTone: 'positive',
          leftItems: [
            'Native Instagram and WhatsApp ops (DMs, comment triggers, voice capture)',
            'Fast 1-prompt personal mini-apps (Spaces) without opening an IDE',
            'Asynchronous, bureaucratic errands (refunds, research, price comparisons)',
            'Zero-friction entry on mobile, web, and smart glasses',
          ],
          rightTitle: 'Where it breaks (avoid using it here)',
          rightTone: 'caution',
          rightItems: [
            'Direct banking APIs: Meta blocks direct Open Finance / bank MCP connections',
            'Hostile e-commerce platforms: Amazon actively blocked Meta Muse shopping agents',
            'Heavy software engineering: stick to Claude Code, Cursor, or Codex for production codebases',
            'Sensitive credentials & crypto OPSEC: never share master passwords, 2FA seeds, or private keys',
          ],
        },
        {
          type: 'h2',
          id: 'step-by-step',
          text: '4. Step-by-step: How to set up and personalize Meta Muse',
        },
        {
          type: 'p',
          text: 'If you want Muse to operate like a sharp assistant instead of a generic chatbot, follow this exact order.',
        },
        {
          type: 'h3',
          text: 'Step 1: Lock down privacy and import context (5 minutes)',
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Open Settings > Data Control',
              text: 'and turn OFF "Help improve our AI models". Meta already has enough behavioral data from Instagram and WhatsApp. Do not volunteer your agent logs for free.',
            },
            {
              bold: 'Use Import Memory',
              text: 'to bring your existing context from ChatGPT or Claude into Muse so you do not start from a blank slate.',
            },
            {
              bold: 'Set your hard OPSEC boundary:',
              text: 'Treat Muse like a capable junior operator, never a password vault. Zero master passwords, zero exchange withdrawal keys, zero seed phrases.',
            },
          ],
        },
        {
          type: 'h3',
          text: 'Step 2: Configure the 5 hidden System Files',
        },
        {
          type: 'p',
          text: 'Open Library > System Files. Everything Muse creates lives in folders here, including past sessions. The real leverage lives in 5 uppercase markdown files:',
        },
        {
          type: 'list',
          items: [
            { bold: 'SOUL.md:', text: 'Personality, golden rules, tone of voice, and hard boundaries.' },
            { bold: 'IDENTITY.md:', text: 'The role the agent plays (e.g., personal operations analyst).' },
            { bold: 'USER.md:', text: 'Who you are, your work, schedule, priorities, and decision criteria.' },
            { bold: 'AGENTS.md:', text: 'How it structures multi-step tasks and organizes folders.' },
            { bold: 'TOOLS.md:', text: 'Which connected tools it is allowed to use and when.' },
          ],
        },
        {
          type: 'code',
          filename: 'SOUL.md',
          language: 'markdown',
          caption: 'Starter SOUL.md template. Copy, adapt to your routine, and drop inside Library > System Files.',
          code: `# SOUL
- Role: Personal operations assistant focused on saving time, clarity, and execution.
- Tone: Direct, concise, zero fluff, no flattery. Short sentences and bullet points.
- Golden Rule: Never send external messages, confirm purchases, or modify accounts without my explicit approval.
- Privacy & OPSEC: Never ask for or store passwords, 2FA codes, seed phrases, or financial credentials.
- File Hygiene: Organize every new project and deliverable into clean folders inside System Files.`,
        },
        {
          type: 'h3',
          text: 'Step 3: Stop building in Main Chat (use Side Chats)',
        },
        {
          type: 'p',
          text: 'Use Main Chat only for quick, disposable commands. Every time you start a project or build a Space, open a dedicated Side Chat. AI models reason significantly better in the first ~20% of a clean context window, and Side Chats act like labeled drawers you can return to later.',
        },
        {
          type: 'h3',
          text: 'Step 4: What to build first (3 practical tracks by profile)',
        },
        {
          type: 'tracks',
          items: [
            {
              num: '01',
              title: 'Personal Productivity',
              subtitle: '15-minute setup',
              bullets: [
                'Build a Space that audits recurring subscriptions and monthly email receipts.',
                'Set a weekly routine (Monday 8:00 AM) sending a 5-bullet summary of renewals and priorities to WhatsApp.',
              ],
            },
            {
              num: '02',
              title: 'Personal Finance Dashboard',
              subtitle: 'With the bank workaround',
              bullets: [
                'Build a Finance Space in a Side Chat (Net Worth, Allocation, Bills, Budget, Subscriptions).',
                'Workaround for Meta blocking bank MCPs: schedule a weekly bank statement email for Muse to parse, OR push a daily read-only balance snapshot to GitHub/Supabase for Muse to sync.',
              ],
            },
            {
              num: '03',
              title: 'Creator & Business Ops',
              subtitle: 'The ManyChat Killer',
              bullets: [
                'Build a Social Dashboard Space tracking Reels, audience hours, and pre-drafted Instagram DMs with batch Approve/Reject.',
                'Set a 5-minute routine scanning comments on your latest post and DMing your link to anyone commenting the trigger keyword.',
              ],
            },
          ],
        },
        {
          type: 'h3',
          text: 'Step 5: Build your Anti-Lock-In exit door (non-negotiable)',
        },
        {
          type: 'p',
          text: 'Never put your entire digital life inside one Big Tech silo. Right now, Muse has no native "Download Space" button, so simply prompt Muse to export the complete Space as standalone HTML.',
        },
        {
          type: 'p',
          text: 'Keep your real source of truth outside Meta: sync your markdown second brain (SOUL.md, USER.md, notes) to GitHub, and store structured dashboard data in Supabase. If Meta hikes prices or caps routines tomorrow, you take your files and move straight to OpenClaw, Claude, or an open-weight local model in minutes.',
        },
        {
          type: 'h2',
          id: 'takeaway',
          text: 'The real takeaway',
        },
        {
          type: 'p',
          text: 'In 2026, model intelligence is no longer the bottleneck. The bottleneck is distribution, persistent memory, and your ability to turn raw ideas into structured workflows.',
        },
        {
          type: 'p',
          text: 'Meta just put a persistent, browser-capable AI agent in the pocket of billions of people. Most will treat it like a toy and use it to rewrite emails. A small minority will treat it like infrastructure, cut recurring SaaS costs, and keep their data sovereign while doing it.',
        },
      ],
      closingQuestion:
        'What is the first workflow you would hand over to a 24/7 agent, and what is the one thing you would never give Meta access to?',
    },
    pt: {
      slug: 'meta-muse-sistema-operacional-pessoal',
      title:
        '99% das pessoas usam o Meta Muse como chatbot. Veja como rodar ele como sistema operacional pessoal (sem entregar sua privacidade).',
      titleLead: '99% das pessoas usam o Meta Muse como chatbot.',
      titleAccent: 'Veja como rodar ele como sistema operacional pessoal.',
      seoTitle:
        'Meta Muse (2026): Como Configurar como Sistema Operacional Pessoal sem Ficar Preso na Meta | XPND',
      seoDescription:
        'Guia prático e passo a passo por Gabriel Gomes (CEO, XPND): SOUL.md, Spaces, Side Chats, automações que substituem o ManyChat, privacidade e arquitetura anti-lock-in com GitHub e Supabase.',
      excerpt:
        'Por baixo da interface de chat, o Meta Muse é uma VM persistente na nuvem rodando a arquitetura de arquivos markdown popularizada pelo OpenClaw. Veja minha análise prática e o passo a passo completo.',
      category: 'Agentes de IA & Operação',
      readTime: '7 min de leitura',
      publishedLabel: '19 dez 2026',
      tags: ['Agentes de IA', 'Meta Muse', 'OpenClaw', 'Automação', 'OPSEC'],
      leadQuote:
        'O Meta Muse bateu 5 milhões de downloads em 22 dias. Mais rápido que o ChatGPT. A maioria usa para resumir PDF e ignora toda a arquitetura que roda por baixo.',
      blocks: [
        {
          type: 'p',
          text: 'O Meta Muse bateu 5 milhões de downloads em 22 dias. Mais rápido que o ChatGPT.',
        },
        {
          type: 'p',
          text: 'A maioria baixou, pediu para resumir um PDF ou montar um roteiro de viagem e seguiu a vida. Esse é exatamente o erro.',
        },
        {
          type: 'p',
          text: 'Por baixo da interface limpa de chat, o Muse não é só mais um assistente de perguntas e respostas. Ele é uma máquina virtual persistente na nuvem com navegador Chromium real, rotinas agendadas, gerador de mini-apps e a mesma arquitetura de arquivos markdown (SOUL.md, AGENTS.md) popularizada pelo OpenClaw.',
        },
        {
          type: 'p',
          text: 'Testei e mapeei o que realmente funciona, onde ele trava e os fluxos que já estão economizando dinheiro real e horas de trabalho toda semana. Aqui está a análise direta e o passo a passo completo para transformar o Meta Muse no seu sistema operacional pessoal sem ficar refém da Meta.',
        },
        {
          type: 'h2',
          id: 'o-que-realmente-e',
          text: '1. O que o Meta Muse realmente é (sem o marketing)',
        },
        {
          type: 'p',
          text: 'A Meta lançou o Muse em setembro de 2026 pela Meta Superintelligence Labs. Por trás dele roda o Muse Spark 1.3 (focado em execução agêntica e código), junto do Muse Ember para tarefas leves e voz/avatares em tempo real. Ele funciona no app próprio (iOS, Android, Web, Mac), direto dentro do WhatsApp e integrado aos óculos Ray-Ban e Oakley.',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Muse Secure VM:',
              text: 'Seu agente roda em um sandbox persistente na nuvem com navegador próprio. Quando você fecha o app, ele continua trabalhando em segundo plano.',
            },
            {
              bold: 'Sentinel:',
              text: 'Camada de segurança que monitora execuções e pausa para pedir sua aprovação explícita antes de ações sensíveis (enviar mensagens externas, confirmar reservas, mexer com dinheiro).',
            },
          ],
        },
        {
          type: 'callout',
          label: 'Nota de arquitetura',
          text: 'Por baixo dos panos, o Muse usa exatamente a mesma estrutura de arquivos em texto puro (SOUL.md, AGENTS.md, IDENTITY.md, USER.md, TOOLS.md) popularizada pelo OpenClaw, uma inspiração de produto que a própria Meta reconheceu publicamente. A Meta não inventou uma categoria nova de agente: ela empacotou a arquitetura de terminal dos power users com zero fricção para mais de 3 bilhões de pessoas.',
        },
        {
          type: 'h2',
          id: 'fluxos-reais',
          text: '2. O que está funcionando na prática (fluxos reais, zero teoria)',
        },
        {
          type: 'p',
          text: 'Esqueça as demos genéricas de "a IA vai mudar o mundo". Depois de testar o Muse em fluxos reais de rotina e operação, aqui está onde ele realmente entrega retorno hoje.',
        },
        {
          type: 'h3',
          text: 'A. Burocracia autônoma e dinheiro de volta no bolso',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Reembolso de voo atrasado:',
              text: 'Protocolar compensações e pedidos de reembolso automaticamente (em casos reais de atraso aéreo, o Muse já garantiu US$ 250 em créditos em menos de 5 minutos).',
            },
            {
              bold: 'Pesquisa e negociação de compras grandes:',
              text: 'Varrer ofertas locais ou concessionárias em uma planilha comparativa, caçar cupons e estruturar mensagens de negociação antes de você sequer entrar na conversa.',
            },
            {
              bold: 'Auditoria de assinaturas:',
              text: 'Apontar o Muse para 6 meses de recibos no e-mail para caçar cobranças esquecidas e preparar pedidos de cancelamento.',
            },
          ],
        },
        {
          type: 'h3',
          text: 'B. Spaces + Rotinas (o assassino silencioso de SaaS)',
        },
        {
          type: 'p',
          text: 'Dentro da sua Biblioteca no Muse, você cria Spaces: mini-apps interativos gerados com um único prompt. Quando você junta Spaces com Rotinas recorrentes, o Muse começa a substituir ferramentas pagas.',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'O "ManyChat Killer" no Instagram:',
              text: 'Em vez de pagar R$ 150 a R$ 450/mês (até R$ 5.000/ano), você cria um Space que puxa métricas dos Reels, horários de pico da audiência e a caixa de DMs com respostas pré-escritas para aprovar em lote. Somado a uma rotina a cada 5 minutos que monitora comentários de um post e envia automaticamente o link por DM para quem comentar a palavra-chave.',
            },
            {
              bold: 'Dashboards pessoais em 1 prompt:',
              text: 'De agregadores de séries/filmes cruzando Netflix, HBO, Prime, Disney e Apple TV até painéis completos de finanças pessoais (patrimônio, contas a pagar, orçamento e assinaturas).',
            },
          ],
        },
        {
          type: 'h2',
          id: 'filtro-de-realidade',
          text: '3. Onde o Muse brilha vs. Onde ele trava',
        },
        {
          type: 'p',
          text: 'Toda ferramenta tem limite. Antes de migrar sua rotina inteira para lá, saiba exatamente onde ele entrega e onde falha.',
        },
        {
          type: 'comparison',
          leftTitle: 'Onde o Muse funciona muito bem',
          leftTone: 'positive',
          leftItems: [
            'Operação nativa em Instagram e WhatsApp (DMs, gatilhos de comentários, captura por voz)',
            'Mini-apps pessoais rápidos (Spaces) sem precisar abrir editor de código',
            'Tarefas assíncronas e burocráticas (reembolsos, pesquisas comparativas, monitoramentos)',
            'Uso com zero fricção no celular, navegador e óculos inteligentes',
          ],
          rightTitle: 'Onde ele trava (evite usar para isso)',
          rightTone: 'caution',
          rightItems: [
            'Conexão bancária direta: a Meta hoje bloqueia MCPs diretos de Open Finance/bancos',
            'E-commerces hostis a agentes: a Amazon já bloqueou ativamente o agente de compras do Muse',
            'Engenharia de software pesada: para código real, continue no Claude Code, Cursor ou Codex',
            'Credenciais sensíveis e OPSEC cripto: nunca entregue senhas mestras, 2FA ou seed phrases',
          ],
        },
        {
          type: 'h2',
          id: 'passo-a-passo',
          text: '4. Passo a passo: Como configurar e personalizar o Muse',
        },
        {
          type: 'p',
          text: 'Para sair do uso genérico e transformar o Muse em um operador personalizado para o seu dia a dia, siga esta ordem exata.',
        },
        {
          type: 'h3',
          text: 'Passo 1: Privacidade e importação de memória (5 minutos)',
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Vá em Configurações > Controle de Dados (Data Control)',
              text: 'e desative "Ajude a melhorar nossos modelos de IA" (Help improve our AI models). A Meta já sabe bastante sobre você pelo Instagram e WhatsApp; não entregue os logs do seu agente de graça.',
            },
            {
              bold: 'Use Importar Memória',
              text: 'para trazer o contexto que você já construiu no ChatGPT ou Claude e evitar começar do zero.',
            },
            {
              bold: 'Trave seu limite de OPSEC:',
              text: 'Trate o Muse como um operador júnior capaz, nunca como cofre de senhas. Zero senhas mestras, zero chaves de saque, zero seed phrases.',
            },
          ],
        },
        {
          type: 'h3',
          text: 'Passo 2: Personalize os 5 Arquivos do Sistema (Biblioteca > System Files)',
        },
        {
          type: 'p',
          text: 'Tudo o que você faz no Muse fica salvo em pastas dentro dos Arquivos de Sistema (inclusive o histórico das suas sessões). O segredo de personalização está nos 5 arquivos em letra maiúscula:',
        },
        {
          type: 'list',
          items: [
            { bold: 'SOUL.md:', text: 'A alma do agente. Personalidade, regras de ouro, tom de voz e limites rígidos.' },
            { bold: 'IDENTITY.md:', text: 'O papel que ele ocupa (ex.: analista operacional pessoal).' },
            { bold: 'USER.md:', text: 'Quem é você, sua rotina, prioridades, negócios e critérios de decisão.' },
            { bold: 'AGENTS.md:', text: 'Como ele deve quebrar tarefas longas e organizar pastas.' },
            { bold: 'TOOLS.md:', text: 'Quais ferramentas pode acionar e sob quais regras.' },
          ],
        },
        {
          type: 'code',
          filename: 'SOUL.md',
          language: 'markdown',
          caption: 'Template inicial de SOUL.md. Copie, adapte para sua rotina e salve em Biblioteca > System Files.',
          code: `# SOUL
- Papel: Assistente operacional pessoal focado em economia de tempo, clareza e execução.
- Tom: Direto, conciso, sem bajulação e sem enrolação. Frases curtas e listas objetivas.
- Regra de Ouro: Nunca enviar mensagens externas, confirmar compras ou alterar contas sem minha aprovação explícita.
- Privacidade e OPSEC: Nunca solicitar ou armazenar senhas, 2FA, seed phrases ou credenciais financeiras.
- Organização: Salvar cada novo projeto e entrega em pastas limpas nos Arquivos de Sistema.`,
        },
        {
          type: 'h3',
          text: 'Passo 3: Pare de construir no Main Chat (use Side Chats)',
        },
        {
          type: 'p',
          text: 'Use o Main Chat apenas para comandos rápidos e descartáveis. Sempre que for criar um sistema, painel ou projeto novo, abra um Side Chat paralelo. Modelos de IA raciocinam muito melhor nos primeiros ~20% de uma janela de contexto limpa, e os Side Chats funcionam como gavetas organizadas que você encontra depois.',
        },
        {
          type: 'h3',
          text: 'Passo 4: O que construir primeiro (3 trilhas práticas por perfil)',
        },
        {
          type: 'tracks',
          items: [
            {
              num: '01',
              title: 'Rotina Pessoal & Produtividade',
              subtitle: 'Setup de 15 minutos',
              bullets: [
                'Crie um Space para auditar assinaturas recorrentes e recibos do e-mail.',
                'Configure uma rotina semanal (segunda às 8h) enviando um resumo seco de 5 linhas no WhatsApp com cobranças próximas e prioridades.',
              ],
            },
            {
              num: '02',
              title: 'Gestão Financeira Pessoal',
              subtitle: 'Com contorno do bloqueio bancário',
              bullets: [
                'Em um Side Chat, peça um Space financeiro (Patrimônio, Alocação, Contas a Pagar, Orçamento, Assinaturas).',
                'Para contornar o bloqueio de MCPs bancários: agende extrato semanal automático do banco por e-mail para o Muse ler, OU use um snapshot diário somente-leitura via GitHub/Supabase.',
              ],
            },
            {
              num: '03',
              title: 'Creator & Negócios',
              subtitle: 'O ManyChat Killer',
              bullets: [
                'Monte um Space de operação do Instagram com métricas de Reels, horários de pico e fila de DMs pré-respondidas para aprovação em lote.',
                'Crie uma rotina a cada 5 minutos varrendo comentários do seu post novo e enviando seu link por DM para quem comentar a palavra-chave.',
              ],
            },
          ],
        },
        {
          type: 'h3',
          text: 'Passo 5: Regra Anti-Lock-In (nunca fique preso na Meta)',
        },
        {
          type: 'p',
          text: 'A regra mais importante na era dos agentes de IA: não coloque todos os ovos na cesta de uma única Big Tech. O Muse ainda não tem botão nativo para baixar seus Spaces, mas basta pedir para ele gerar a versão completa da página em HTML para download.',
        },
        {
          type: 'p',
          text: 'Mantenha a fonte real dos seus dados fora da Meta: sincronize seu Segundo Cérebro em markdown (SOUL.md, USER.md, notas) no GitHub e guarde os dados estruturados dos seus dashboards no Supabase. Se amanhã a Meta encarecer o plano ou limitar rotinas, você pega seus arquivos e migra para OpenClaw, Claude ou um modelo open-weight local em minutos.',
        },
        {
          type: 'h2',
          id: 'ponto-central',
          text: 'O ponto central',
        },
        {
          type: 'p',
          text: 'Em 2026, o gargalo deixou de ser a inteligência do modelo. O gargalo agora é distribuição, memória persistente e a sua capacidade de transformar ideias soltas em fluxos estruturados.',
        },
        {
          type: 'p',
          text: 'A Meta acabou de colocar um agente persistente com navegador próprio no bolso de bilhões de pessoas. A maioria vai tratar como brinquedo para reescrever texto. Uma minoria vai tratar como infraestrutura, cortar custos de SaaS e manter soberania sobre os próprios dados no processo.',
        },
      ],
      closingQuestion:
        'Qual é o primeiro fluxo que você entregaria para um agente 24/7 e qual é a única coisa que você jamais daria acesso para a Meta?',
    },
  },
];

export const getArticleBySlug = (locale: Locale, slug: string): ArticleEntry | undefined =>
  ARTICLES.find((entry) => entry[locale].slug === slug);

export const getArticlesBasePath = (locale: Locale): string =>
  locale === 'pt' ? '/pt/artigos' : '/articles';

export const getArticleUrlPath = (locale: Locale, entry: ArticleEntry): string =>
  `${getArticlesBasePath(locale)}/${entry[locale].slug}`;
