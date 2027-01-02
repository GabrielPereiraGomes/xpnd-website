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
  | { type: 'callout'; label: string; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string };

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
    "id": "why-company-ai-pilots-die-anti-lock-in-architecture",
    "publishedIso": "2027-01-02",
    "author": {
      "name": "Gabriel Gomes",
      "roleByLocale": {
        "en": "CEO, XPND",
        "pt": "CEO, XPND"
      },
      "handle": "@gabrielgpg",
      "xUrl": "https://x.com/gabrielgpg",
      "avatar": "/assets/gabriel-ceo.jpg"
    },
    "en": {
      "slug": "why-company-ai-pilots-die-anti-lock-in-architecture",
      "title": "Why 90% of Company AI Pilots Die by February (And the Anti-Lock-In Architecture That Survives)",
      "titleLead": "Why 90% of Company AI Pilots Die by February",
      "titleAccent": "(And the Anti-Lock-In Architecture That Survives)",
      "seoTitle": "Why 90% of Company AI Pilots Die by February (Anti-Lock-In AI) | XPND",
      "seoDescription": "The 4 structural flaws that kill Q1 company AI pilots and the 4-layer portable Markdown, GDPR/LGPD isolated, anti-lock-in architecture that survives.",
      "excerpt": "Every January, companies buy AI seats and declare themselves AI-first. By mid-February, everyone is back to manual spreadsheets. Here is the 4-layer architecture that survives.",
      "category": "Private AI Infrastructure",
      "readTime": "5 min read",
      "publishedLabel": "Jan 2, 2027",
      "tags": [
        "Anti-Lock-In",
        "Data Sovereignty",
        "GDPR",
        "LGPD",
        "Markdown",
        "XPND"
      ],
      "leadQuote": "Models are replaceable utilities; your company's structured context and workflows are permanent assets.",
      "blocks": [
        {
          "type": "p",
          "text": "Every January, founders declare that this is the year their company becomes AI-first. They buy 15 team seats on a popular chat platform, run an enthusiastic Friday demo, and share a page full of generic prompts. By the second week of February, usage drops off a cliff and the only thing still active is the monthly SaaS invoice."
        },
        {
          "type": "p",
          "text": "After implementing AI inside lean companies (3 to 30 people) at XPND, I have seen this exact pattern repeat dozens of times. Pilots do not die because the models are weak. They die because of four structural design flaws."
        },
        {
          "type": "h2",
          "id": "four-structural-flaws",
          "text": "1. The four flaws that kill Q1 AI pilots"
        },
        {
          "type": "ordered",
          "items": [
            {
              "bold": "The Chat-Tab Fallacy:",
              "text": "A blank chat window is not a workflow. Under deadline pressure, busy operators always default to manual habits unless AI is wired directly into an existing trigger."
            },
            {
              "bold": "Missing company context:",
              "text": "Without structured ICP, pricing, voice rules, and banned clichés, models produce textbook averages that create extra editing work."
            },
            {
              "bold": "SaaS lock-in and data fragility:",
              "text": "Trapping company memory inside one closed vendor's custom bots creates migration pain and exposes client contracts when staff paste sensitive files into consumer accounts."
            },
            {
              "bold": "Zero quality bar (the slop loop):",
              "text": "Shipping two generic client emails destroys leadership trust and quietly shelves the entire initiative."
            }
          ]
        },
        {
          "type": "h2",
          "id": "anti-lock-in-architecture",
          "text": "2. The 4-layer anti-lock-in architecture that survives"
        },
        {
          "type": "p",
          "text": "At XPND, we build around one non-negotiable rule: models are replaceable utilities; your company's context and workflows are permanent assets."
        },
        {
          "type": "ordered",
          "items": [
            {
              "bold": "Layer 1 (Portable Markdown Context):",
              "text": "Store CONTEXT.md, VOICE.md, and SOPS/ in a private GitHub repo or isolated workspace. Any frontier model reads Markdown instantly, so you can switch vendors in 10 minutes with zero memory loss."
            },
            {
              "bold": "Layer 2 (Isolated GDPR & LGPD Data Boundaries):",
              "text": "Route client data through isolated workspaces, private databases (such as Supabase or private storage), and zero-data-retention API tiers so proprietary files never train public models."
            },
            {
              "bold": "Layer 3 (Two bottlenecks first, not twenty):",
              "text": "Pick the two most painful weekly bottlenecks, build them with the actual operators, and measure hours saved every Friday."
            },
            {
              "bold": "Layer 4 (The 2-Pass Anti-Slop Gate):",
              "text": "Pass 1 drafts with your context files; Pass 2 audits against your rubric before any human reviews the final output."
            }
          ]
        },
        {
          "type": "callout",
          "label": "2027 Advantage",
          "text": "Every competitor has access to the exact same frontier models. Your edge comes from owning a clean, private, model-agnostic operating system your team runs every single day."
        }
      ],
      "closingQuestion": "If a better AI model launches next month, could your company switch in 10 minutes without losing a single prompt, SOP, or piece of institutional memory?"
    },
    "pt": {
      "slug": "por-que-90-dos-pilotos-de-ia-morrem-arquitetura-anti-lock-in",
      "title": "Por Que 90% dos Pilotos de IA Morrem em Fevereiro (E a Arquitetura Anti-Lock-In Que Sobrevive)",
      "titleLead": "Por Que 90% dos Pilotos de IA Morrem em Fevereiro",
      "titleAccent": "(E a Arquitetura Anti-Lock-In Que Sobrevive)",
      "seoTitle": "Por Que 90% dos Pilotos de IA Morrem em Fevereiro | XPND",
      "seoDescription": "As 4 falhas estruturais que matam projetos de IA no Q1 e a arquitetura de 4 camadas em Markdown portátil, isolada para LGPD/GDPR e sem vendor lock-in.",
      "excerpt": "Todo janeiro empresas compram licenças de IA e se declaram AI-first. Em fevereiro o time volta às planilhas manuais. Conheça a arquitetura de 4 camadas que sobrevive.",
      "category": "Infraestrutura Privada de IA",
      "readTime": "5 min de leitura",
      "publishedLabel": "25 dez 2026",
      "tags": [
        "Anti-Lock-In",
        "Soberania de Dados",
        "LGPD",
        "GDPR",
        "Markdown",
        "XPND"
      ],
      "leadQuote": "Modelos são utilidades substituíveis; o contexto estruturado e os workflows da sua empresa são ativos permanentes.",
      "blocks": [
        {
          "type": "p",
          "text": "Todo janeiro, founders decretam que este será o ano em que a empresa vira AI-first. Compram 15 licenças de chat, fazem uma demo animada na sexta e compartilham uma lista de prompts genéricos. Na segunda semana de fevereiro, o uso despenca e a única coisa ativa continua sendo a fatura mensal."
        },
        {
          "type": "p",
          "text": "Implementando IA dentro de empresas enxutas (3 a 30 pessoas) na XPND, vi esse padrão se repetir dezenas de vezes. Pilotos não morrem porque os modelos são fracos. Morrem por quatro falhas estruturais."
        },
        {
          "type": "h2",
          "id": "quatro-falhas-estruturais",
          "text": "1. As quatro falhas que matam pilotos de IA no Q1"
        },
        {
          "type": "ordered",
          "items": [
            {
              "bold": "A falácia da aba de chat:",
              "text": "Uma caixa de chat em branco não é um fluxo de trabalho. Sob pressão de prazo, qualquer operador volta ao hábito manual se a IA não estiver conectada a um gatilho real."
            },
            {
              "bold": "Falta de contexto da empresa:",
              "text": "Sem ICP, tabela de preços, tom de voz e lista de termos banidos, o modelo devolve médias genéricas que aumentam o retrabalho."
            },
            {
              "bold": "Aprisionamento em SaaS (lock-in) e risco de dados:",
              "text": "Trancar a memória operacional em bots proprietários trava migrações e expõe contratos de clientes quando o time cola dados sensíveis em contas comuns."
            },
            {
              "bold": "Zero régua de qualidade:",
              "text": "Enviar dois e-mails genéricos para clientes destrói a confiança da liderança e engaveta o projeto inteiro."
            }
          ]
        },
        {
          "type": "h2",
          "id": "arquitetura-anti-lock-in",
          "text": "2. A arquitetura anti-lock-in de 4 camadas que sobrevive"
        },
        {
          "type": "p",
          "text": "Na XPND, construímos sobre uma regra inegociável: modelos são utilidades substituíveis; o contexto e os processos da sua empresa são patrimônio permanente."
        },
        {
          "type": "ordered",
          "items": [
            {
              "bold": "Camada 1 (Contexto portátil em Markdown):",
              "text": "Armazene CONTEXT.md, VOICE.md e SOPS/ em um repositório GitHub privado ou pasta isolada. Qualquer modelo de fronteira lê Markdown na hora, permitindo trocar de provedor em 10 minutos sem perder memória."
            },
            {
              "bold": "Camada 2 (Fronteiras isoladas para LGPD e GDPR):",
              "text": "Roteie dados de clientes por workspaces isolados, bancos privados (como Supabase) e APIs sem retenção para treino, garantindo que dados da empresa nunca treinem modelos públicos."
            },
            {
              "bold": "Camada 3 (Dois gargalos primeiro, não vinte):",
              "text": "Escolha os dois gargalos semanais mais dolorosos, construa com quem executa e meça horas economizadas toda sexta-feira."
            },
            {
              "bold": "Camada 4 (Portão anti-slop em 2 passagens):",
              "text": "O Passo 1 rascunha com o contexto; o Passo 2 audita contra a régua de voz antes da revisão humana final."
            }
          ]
        },
        {
          "type": "callout",
          "label": "Vantagem Real em 2027",
          "text": "Todo concorrente tem acesso aos mesmos modelos de fronteira. Seu diferencial vem de ser dono de um sistema operacional privado, limpo e independente de fornecedor que o time usa todos os dias."
        }
      ],
      "closingQuestion": "Se um modelo melhor lançar na semana que vem, sua empresa consegue migrar em 10 minutos sem perder nenhum prompt, SOP ou memória operacional?"
    }
  },
  {
    id: 'anthropic-claude-bitcoin-quantum-cryptography',
    publishedIso: '2026-12-22',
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
      slug: 'anthropic-claude-bitcoin-quantum-cryptography',
      title: "Anthropic Just Published Claude's Blueprint to Protect Bitcoin From Quantum Attacks",
      titleLead: "Anthropic Just Published Claude's Blueprint",
      titleAccent: 'to Protect Bitcoin From Quantum Attacks',
      seoTitle: "Anthropic Just Published Claude's Blueprint to Protect Bitcoin From Quantum Attacks | XPND",
      seoDescription:
        "Full breakdown of Anthropic's anthropics/crypto-notes (Note 000011-bitcoin-upgrade) written by Claude: SHRINCS, dual-leaf outputs, Lightning cover condition, hardware wallet rules, 90% block-space savings, Lean proofs, and why this catalyst may mark a Bitcoin market bottom.",
      excerpt:
        "Anthropic dropped 223 open-source cryptography notes on GitHub, led by a 17-chapter Claude audit of Bitcoin's post-quantum upgrade with Lean proofs, 156 test vectors, and a 90% block-space cut.",
      category: 'AI & Bitcoin Cryptography',
      readTime: '6 min read',
      publishedLabel: 'Dec 22, 2026',
      tags: ['Anthropic', 'Claude', 'Claude Code', 'Bitcoin', 'Post-Quantum', 'SHRINCS', 'XPND'],
      leadQuote:
        "When the exact AI lab whose research sparked quantum fear turns around and open-sources a formal, Lean-verified blueprint to protect Bitcoin's cryptography, existential FUD dies.",
      blocks: [
        {
          type: 'image',
          src: '/assets/articles/capa-anthropic-bitcoin-quantum-2026.jpg',
          alt: "Editorial Cover: Anthropic Just Published Claude's Blueprint to Protect Bitcoin From Quantum Attacks",
        },
        {
          type: 'p',
          text: "For the past few weeks, crypto's been trading under a heavy cloud of fear. Rumors hit the market that frontier AI models were finding mathematical shortcuts to break modern encryption. Prices sold off, quantum FUD came roaring back, and investors kept asking the same question: what happens to Bitcoin if AI accelerates quantum attacks faster than Bitcoin can upgrade?",
        },
        {
          type: 'p',
          text: "Today, December 22, 2026, Anthropic flipped that narrative completely. Anthropic dropped an open-source GitHub repository called anthropics/crypto-notes with 223 cryptography research notes under dual MIT and CC0 licenses. Right near the top sits Note 000011-bitcoin-upgrade: a 17-chapter technical audit and design study written by Claude focused on hardening Bitcoin's post-quantum cryptography upgrade.",
        },
        {
          type: 'p',
          text: "I want to give full credit to Anthropic here. They didn't lock this research behind closed doors, and they didn't ship vague PR claims. They published open code, runnable scripts (./check.sh, C++, Python), 156 test vectors, formal proofs verified in Lean, and real fixes to attack vectors in Bitcoin's proposed post-quantum design. If you've been watching how Anthropic pushes automated engineering workflows with Claude and Claude Code, this is what that same stack looks like pointed at core cryptography.",
        },
        {
          type: 'h2',
          id: 'what-anthropic-published',
          text: '1. What Anthropic actually published (no hype, just facts)',
        },
        {
          type: 'p',
          text: "Anthropic's note isn't a formal Bitcoin Improvement Proposal (BIP), and it doesn't change Bitcoin consensus rules. What Claude actually did in Note 000011 is dissect the post-quantum Bitcoin output proposal published on Delving Bitcoin by Antoine Poinsot and nine collaborators.",
        },
        {
          type: 'list',
          items: [
            {
              bold: 'ECC leaf (everyday use):',
              text: 'Small, cheap signatures on the elliptic curve P-521 (or a hybrid of P-521 + secp256k1).',
            },
            {
              bold: 'PQC leaf (permanent quantum backup):',
              text: 'A hash-based, quantum-resistant signature scheme called SHRINCS, built directly on SHA-256 (or hybrids combining SHRINCS with P-521 and secp256k1).',
            },
          ],
        },
        {
          type: 'p',
          text: "If quantum computers ever threaten elliptic-curve cryptography, Bitcoin can trigger a soft fork that disables ECC leaves without confiscating anyone's coins, because every migrated wallet already carries a permanent quantum-resistant backup leaf. While unused, that backup adds just one hash to normal spends.",
        },
        {
          type: 'h2',
          id: 'five-major-findings',
          text: "2. Dissecting the 5 major findings in Claude's Bitcoin study",
        },
        {
          type: 'image',
          src: '/assets/articles/chart-02-bitcoin-pq-audit-map.jpg',
          alt: "Exhibit 02: Dual-Leaf Architecture & 5 Audit Fixes from Anthropic's Claude",
          caption: 'Exhibit 02: Dual-leaf output architecture and the 5 critical audit fixes in Note 000011.',
        },
        {
          type: 'h3',
          text: 'A) Payment channels (like Lightning) can freeze funds during a transition',
        },
        {
          type: 'p',
          text: "For two people sharing a payment channel, each side can exit alone only because the other pre-signed an exit transaction for one specific leaf. If both sides only signed for the ECC leaf and a soft fork disables ECC, either side can freeze the other's money. In Chapters 2 and 9, Claude formalizes the cover condition and builds a channel model that survives ECC disabling.",
        },
        {
          type: 'h3',
          text: 'B) The "Tripwire" has a built-in opt-out loophole',
        },
        {
          type: 'p',
          text: "Claude analyzes a loophole originally spotted by Luke Childs: a wallet can put a hybrid SHRINCS + P-521 key inside the permanent PQC leaf and deliberately publish the SHRINCS secret, continuing to spend with P-521 forever at one-sixth the byte size of a stateless backup. Because nodes can't tell a leaked key from a published one, Chapter 3 maps out the exact trade-offs.",
        },
        {
          type: 'h3',
          text: 'C) Hardware wallets are exposed from Day 1',
        },
        {
          type: 'p',
          text: "Nothing forces a backup leaf to wait for ECC disabling before it can spend. If a hardware wallet only checks the everyday ECC leaf, a compromised computer can silently inject its own attacker key into the PQC backup leaf and sweep the wallet on day one. Chapter 4 gives four concrete wallet rules with code and test vectors.",
        },
        {
          type: 'h3',
          text: 'D) The block space math, and how Claude cuts backup size by 90%',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-01-bitcoin-pq-block-space.jpg',
          alt: "Exhibit 01: Bitcoin Post-Quantum Block Space & Claude's 90% Shared Signature Rule",
          caption: 'Exhibit 01: Block capacity impact and the 90% shared-signature compression rule (Chapters 8 & 10).',
        },
        {
          type: 'p',
          text: "A stateless SHRINCS signature takes 5,777 bytes. A Bitcoin block holds ~4,700 Taproot payments today, up to ~3,400 new ECC leaf payments, and just over 300 stateless SHRINCS backups. Meanwhile, lifting Bitcoin's 520-byte script cap naively would let hostile scripts force every node to run 10x more hashing (Chapters 6 and 7).",
        },
        {
          type: 'p',
          text: "Claude's fix in Chapter 10 is a shared signature rule letting one post-quantum signature cover multiple inputs, cutting a 20-input backup spend by 90%. Crucially, Claude proves a later soft fork can't retroactively make old leaves cheaper, so this optimization has to be in the first rules or first wallets.",
        },
        {
          type: 'h3',
          text: 'E) Formal Lean proofs, 24-word seeds, 156 test vectors, and SHRINCS vs. FAEST',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Multi-key security & 24-word seeds:',
              text: 'Proves forging SHRINCS is nearly as hard as brute force even across 100 million wallets, requiring 24-word seed phrases at that scale.',
            },
            {
              bold: 'Solving a 2019 SPHINCS+ conjecture:',
              text: 'Proves an open 2019 conjecture on second-preimage bounds across tweaked targets.',
            },
            {
              bold: 'Formal Lean verification & 156 test vectors:',
              text: 'Core theorems are machine-checked in Lean alongside 156 CSV test vectors for SHRINCS 0.2.0 verifiers.',
            },
            {
              bold: 'SHRINCS vs. FAEST:',
              text: 'FAEST (AES) signs roughly 100x faster than stateless SHRINCS, but verifies 2x to 3x slower on nodes. Hash-based SHRINCS remains the stronger fit for Bitcoin. Claude also implements NAEST watch-only/stealth addresses and repairs a gap in FAEST linked to Cloudflare Research vole-mole.',
            },
          ],
        },
        {
          type: 'h2',
          id: 'market-bottom-thesis',
          text: '3. Why I think this is huge for Bitcoin and why we may be forming a market bottom',
        },
        {
          type: 'p',
          text: "For years, skeptics treated AI and quantum computing as a pair of scissors coming to cut Bitcoin's security model in half. Today proved the opposite: frontier AI is turning into Bitcoin's strongest defensive force multiplier.",
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Defense just got dramatically faster:',
              text: "Anthropic showed that Claude's engineering stack can compress years of formal proofs, test vectors, and wallet/Lightning audits into open-source code.",
            },
            {
              bold: "Bitcoin's open-source model compounds with AI:",
              text: 'Humans and AI systems alike can audit and harden Bitcoin well before a practical quantum computer exists.',
            },
            {
              bold: 'This is how real bottoms form:',
              text: "Bottoms don't form on euphoric headlines. They form when the biggest structural bear thesis of the drawdown gets confronted and solved in public while sentiment's still exhausted.",
            },
          ],
        },
        {
          type: 'callout',
          label: 'XPND · AI Engineering Advantage',
          text: 'At XPND (xpnd.company), we implement private AI systems and train teams inside companies to use frontier models like Claude and Claude Code for real engineering, security review, and operational leverage. Full credit to Anthropic for releasing crypto-notes in the open.',
        },
      ],
      closingQuestion:
        'Does Anthropic turning Claude into an open-source defensive engine for Bitcoin kill the quantum FUD for good?',
    },
    pt: {
      slug: 'anthropic-claude-bitcoin-criptografia-quantica',
      title: 'A Anthropic Publicou o Estudo do Claude para Proteger o Bitcoin Contra Ataques Quânticos',
      titleLead: 'A Anthropic Publicou o Estudo do Claude',
      titleAccent: 'para Proteger o Bitcoin Contra Ataques Quânticos',
      seoTitle: 'A Anthropic Publicou o Estudo do Claude para Proteger o Bitcoin Contra Ataques Quânticos | XPND',
      seoDescription:
        'Análise completa da Nota 000011-bitcoin-upgrade do repositório anthropics/crypto-notes da Anthropic escrita pelo Claude: SHRINCS, Lightning, hardware wallets, corte de 90% no espaço de bloco, provas em Lean e sinais de fundo no Bitcoin.',
      excerpt:
        'A Anthropic abriu 223 notas de criptografia no GitHub, lideradas por uma auditoria de 17 capítulos escrita pelo Claude sobre o upgrade pós-quântico do Bitcoin com provas em Lean, 156 vetores de teste e corte de 90% no backup.',
      category: 'IA & Criptografia do Bitcoin',
      readTime: '6 min de leitura',
      publishedLabel: '22 dez 2026',
      tags: ['Anthropic', 'Claude', 'Claude Code', 'Bitcoin', 'Pós-Quântico', 'SHRINCS', 'XPND'],
      leadQuote:
        'Quando o mesmo laboratório de IA cuja pesquisa disparou o medo quântico publica em código aberto um estudo formal, verificado em Lean, para proteger o Bitcoin, o FUD existencial morre.',
      blocks: [
        {
          type: 'image',
          src: '/assets/articles/capa-anthropic-bitcoin-quantum-2026-PT.jpg',
          alt: 'Capa Editorial: A Anthropic Publicou o Estudo do Claude para Proteger o Bitcoin Contra Ataques Quânticos',
        },
        {
          type: 'p',
          text: 'Nas últimas semanas, o mercado cripto operou debaixo de uma nuvem pesada de medo. Rumores correram o mercado dizendo que modelos de IA de fronteira estavam encontrando atalhos matemáticos para quebrar a criptografia moderna. Os preços caíram e o FUD quântico voltou com força total.',
        },
        {
          type: 'p',
          text: 'Hoje, 22 de dezembro de 2026, a Anthropic virou essa narrativa de cabeça para baixo. A Anthropic publicou o repositório aberto anthropics/crypto-notes no GitHub com 223 notas de pesquisa em criptografia sob licença dupla MIT e CC0. No topo está a Nota 000011-bitcoin-upgrade: um estudo técnico e auditoria de 17 capítulos escrito pelo próprio Claude focado em blindar o caminho pós-quântico do Bitcoin.',
        },
        {
          type: 'p',
          text: 'Eu faço questão de dar crédito total à Anthropic aqui. Eles publicaram código aberto, scripts executáveis (./check.sh, C++, Python), 156 vetores de teste, provas formais verificadas em Lean e correções concretas. Para quem acompanha o avanço da Anthropic com Claude e Claude Code, isso é exatamente esse motor aplicado à criptografia de base.',
        },
        {
          type: 'h2',
          id: 'o-que-a-anthropic-publicou',
          text: '1. O que a Anthropic realmente publicou (sem hype, só fatos)',
        },
        {
          type: 'p',
          text: 'A nota da Anthropic não é um BIP oficial e não altera o consenso do Bitcoin. O Claude dissecou a proposta de novo output pós-quântico apresentada no Delving Bitcoin por Antoine Poinsot e nove colaboradores:',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Folha ECC (uso diário):',
              text: 'Assinaturas pequenas e baratas usando a curva elíptica P-521 (ou híbrido P-521 + secp256k1).',
            },
            {
              bold: 'Folha PQC (backup quântico permanente):',
              text: 'Esquema resistente a ataques quânticos baseado em hash chamado SHRINCS, construído sobre SHA-256.',
            },
          ],
        },
        {
          type: 'h2',
          id: 'cinco-grandes-achados',
          text: '2. Dissecando os 5 grandes achados do estudo do Claude sobre o Bitcoin',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-02-bitcoin-pq-audit-map-PT.jpg',
          alt: 'Exhibit 02: Arquitetura de Duas Folhas e 5 Correções da Auditoria do Claude',
          caption: 'Exhibit 02: Arquitetura de duas folhas e os 5 achados críticos da Nota 000011.',
        },
        {
          type: 'h3',
          text: 'A) Canais de pagamento (como a Lightning) podem travar fundos na transição',
        },
        {
          type: 'p',
          text: 'Em canais compartilhados, as transações de saída pré-assinadas valem apenas para uma folha. Se a folha ECC for desativada sem cobertura PQC, qualquer lado pode congelar os fundos do outro. Nos Capítulos 2 e 9, o Claude formaliza a cover condition e desenha um canal que sobrevive à transição.',
        },
        {
          type: 'h3',
          text: 'B) O "Tripwire" tem uma brecha de opt-out embutida',
        },
        {
          type: 'p',
          text: 'O estudo analisa a brecha levantada por Luke Childs: colocar um híbrido SHRINCS + P-521 na folha permanente e publicar o segredo SHRINCS permite seguir em P-521 ocupando um sexto do tamanho sem que os nós distingam vazamento de publicação intencional (Capítulo 3).',
        },
        {
          type: 'h3',
          text: 'C) Hardware wallets ficam expostas desde o Dia 1',
        },
        {
          type: 'p',
          text: 'Se uma hardware wallet validar apenas a folha ECC diária, um PC infectado pode injetar sua própria chave na folha de backup PQC e drenar os fundos no dia um. O Capítulo 4 entrega quatro regras práticas com código e vetores de teste.',
        },
        {
          type: 'h3',
          text: 'D) Espaço de bloco e como o Claude reduz o backup em 90%',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-01-bitcoin-pq-block-space-PT.jpg',
          alt: 'Exhibit 01: Espaço de Bloco Pós-Quântico e Corte de 90% do Claude',
          caption: 'Exhibit 01: Capacidade por bloco e regra de assinatura compartilhada (-90%, Capítulos 8 e 10).',
        },
        {
          type: 'p',
          text: 'Uma assinatura SHRINCS stateless tem 5.777 bytes. Um bloco comporta ~4.700 pagamentos Taproot hoje, até ~3.400 pela nova folha ECC e pouco mais de 300 backups SHRINCS stateless. Além disso, subir o teto de 520 bytes sem cuidado permitiria ataques de 10x mais hashing nos nós (Capítulos 6 e 7).',
        },
        {
          type: 'p',
          text: 'No Capítulo 10, o Claude propõe assinaturas compartilhadas (uma única assinatura pós-quântica cobrindo múltiplos inputs), reduzindo em 90% um gasto de backup com 20 inputs, e prova que essa economia precisa entrar desde a primeira versão das regras ou carteiras.',
        },
        {
          type: 'h3',
          text: 'E) Provas em Lean, seeds de 24 palavras, 156 vetores e SHRINCS vs. FAEST',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Segurança multi-chave e seeds de 24 palavras:',
              text: 'Prova segurança quase equivalente a força bruta em 100 milhões de carteiras, exigindo seed phrases de 24 palavras nessa escala.',
            },
            {
              bold: 'Conjectura de 2019 do SPHINCS+:',
              text: 'Demonstra a conjectura aberta desde 2019 sobre limites de segunda pré-imagem com múltiplos alvos.',
            },
            {
              bold: 'Verificação formal em Lean e 156 vetores:',
              text: 'Teoremas centrais provados em Lean + 156 vetores CSV para validadores SHRINCS 0.2.0.',
            },
            {
              bold: 'SHRINCS vs. FAEST:',
              text: 'FAEST (AES) assina 100x mais rápido, mas verifica 2x a 3x mais devagar nos nós. SHRINCS segue mais adequado ao Bitcoin. O estudo também implementa NAEST (endereços watch-only/stealth) e corrige lacuna ligada ao vole-mole da Cloudflare.',
            },
          ],
        },
        {
          type: 'h2',
          id: 'tese-fundo-mercado',
          text: '3. Por que eu vejo isso como algo enorme para o Bitcoin e sinal de fundo no mercado',
        },
        {
          type: 'p',
          text: 'Hoje ficou provado que a IA de fronteira está virando o maior multiplicador defensivo do Bitcoin. Em cripto, fundos duradouros se formam quando a maior tese baixista estrutural da queda é enfrentada e resolvida em público enquanto o sentimento ainda está esgotado.',
        },
        {
          type: 'p',
          text: 'Nada no mercado é garantia e isso não é recomendação financeira. Mas quando o mesmo laboratório cuja pesquisa disparou o medo quântico abre um estudo verificado em Lean para blindar o Bitcoin, a probabilidade de estarmos fazendo fundo no mercado sobe muito.',
        },
        {
          type: 'callout',
          label: 'XPND · Vantagem de Engenharia com IA',
          text: 'Na XPND (xpnd.company), implementamos sistemas privados de IA e treinamos times dentro de empresas para usar Claude e Claude Code em engenharia real, segurança e alavancagem operacional. Mérito total para a Anthropic por abrir o crypto-notes.',
        },
      ],
      closingQuestion:
        'A Anthropic colocar o Claude na defesa open-source do Bitcoin encerra de vez o FUD quântico deste ciclo?',
    },
  },
  {
    id: '2027-is-good-taste',
    publishedIso: '2026-12-21',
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
      slug: '2027-is-good-taste',
      title: "The 2026 Word of the Year was Slopaganda. I'm calling 2027's right now: Good Taste.",
      titleLead: 'The 2026 Word of the Year was Slopaganda.',
      titleAccent: "I'm calling 2027's right now: Good Taste.",
      seoTitle: "The 2026 Word of the Year was Slopaganda. 2027 Is Good Taste | XPND",
      seoDescription:
        '2026 AI slop saturation data (Oxford, Pangram, Harris Poll, Kapwing, YouTube, X), neuroscience of training Good Taste (Harvard, UPenn, Max Planck), and the 20/70/10 execution rule.',
      excerpt:
        'Oxford named Slopaganda the 2026 Word of the Year (+1,300%). Mass-produced AI content just hit a brick wall. Here is the data, the neuroscience of training taste, and the 20/70/10 rule.',
      category: 'Brand Taste & AI-First Ops',
      readTime: '7 min read',
      publishedLabel: 'Dec 21, 2026',
      tags: ['Good Taste', 'Slopaganda', 'AI Content', 'Neuroaesthetics', 'XPND'],
      leadQuote:
        'When anyone can generate 100 thumbnails, 50 carousels, and 30 threads before lunch, restraint becomes the rarest signal on the timeline.',
      blocks: [
        {
          type: 'image',
          src: '/assets/articles/capa-good-taste-2027.jpg',
          alt: 'Editorial Cover: 2027 Is Good Taste',
        },
        {
          type: 'p',
          text: "Look at Oxford's last three Words of the Year in sequence: 2024 Brain rot, 2025 Rage bait, 2026 Slopaganda. That three-year timeline tells the entire story of modern social media.",
        },
        {
          type: 'p',
          text: 'Oxford University Press officially defined slopaganda as "low-quality propaganda produced using generative artificial intelligence and widely distributed online, in particular via social media." Usage of the term surged 1,300% in a single year. Mass-produced, copy-paste AI content is hitting a brick wall.',
        },
        {
          type: 'h2',
          id: 'numbers-behind-saturation',
          text: '1. The numbers behind the saturation (2026 data)',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-01-slop-saturation-2026.jpg',
          alt: 'Exhibit 01: Feeds are saturated. Audiences tuned out.',
          caption: 'Exhibit 01: 2026 AI saturation and consumer fatigue data.',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Feeds are flooded with synthetic text:',
              text: '2026 scans of over one million social posts (Pangram) found 25% to over 50% of long-form posts across X, LinkedIn, Threads, and Facebook are AI-written or AI-assisted, with LinkedIn peaking at 78% in September 2026.',
            },
            {
              bold: 'Short-form video is drowning in junk:',
              text: 'A Kapwing study of 15,000 trending YouTube Shorts found roughly 21% served to new users are mass-produced AI slop.',
            },
            {
              bold: 'Platforms are pulling the plug:',
              text: 'YouTube enforced its updated Inauthentic Content Policy and wiped 16 major AI slop channels (4.7 billion views, 35 million subscribers, ~$9.8M annual revenue). Starting Dec 1, 2026, X aggressively paused payouts for non-original aggregation and recycled noise.',
            },
            {
              bold: 'Audiences are completely fatigued:',
              text: 'A June 2026 Harris Poll found 78% of consumers say obvious AI makes ads feel less authentic and 63% are less likely to buy. TRG Datacenters showed consumer excitement about AI fell from 50% down to 19% in two years.',
            },
          ],
        },
        {
          type: 'h2',
          id: 'fatal-mistake',
          text: '2. The fatal mistake brands and creators are making right now',
        },
        {
          type: 'p',
          text: 'Most companies saw a viral format, cloned the editing style, plugged generic prompts into Claude, Gemini, or ChatGPT, and hit publish at 10x volume. The result is the average of the internet. Your audience scrolls past it in half a second because their brain immediately tags it as slopaganda.',
        },
        {
          type: 'h2',
          id: 'what-good-taste-means',
          text: '3. What "Good Taste" actually means',
        },
        {
          type: 'p',
          text: 'Taste is a filtering system built from real-world references, lived friction, and restraint. Look at a 1979 air-cooled Porsche 911, a classic Defender 90, or a 90s Ralph Lauren archive, or Stripe and Linear in software. They endure because every material, proportion, and omission was intentional.',
        },
        {
          type: 'h2',
          id: 'science-of-good-taste',
          text: '4. The science of Good Taste: are you born with it, or can it be trained?',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-03-science-of-taste.jpg',
          alt: 'Research Exhibit: Good taste is not genetic. It is trained.',
          caption: 'Research Exhibit: Empirical aesthetics and neuroscience findings on training taste.',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Environment beats DNA (Harvard / MGH / Wellesley, Current Biology):',
              text: 'Dr. Laura Germine studied 547 identical and 214 fraternal twin pairs. Even identical twins raised in the same home had sharply different visual tastes. Personal taste is built through unique exposure and references.',
            },
            {
              bold: 'Knowledge rewires valuation (University of Pennsylvania, Penn Center for Neuroaesthetics):',
              text: "Dr. Anjan Chatterjee's Aesthetic Triad shows Meaning-Knowledge networks actively modulate Emotion-Valuation. Training visual vocabulary literally changes what feels sharp versus cheap.",
            },
            {
              bold: 'Expertise rewires perception (University of Vienna & Max Planck Institute):',
              text: 'fMRI studies led by Dr. Helmut Leder (VIMAP) show trained eyes use perceptual chunking like chess masters, spotting the 5% structural flaw novices cannot name.',
            },
          ],
        },
        {
          type: 'callout',
          label: 'Cognitive science conclusion',
          text: 'Nature gives you the hardware. Deliberate training writes the software. Good taste is built through curated exposure, analytical deconstruction, and tight critique loops.',
        },
        {
          type: 'h2',
          id: 'the-2027-equation',
          text: '5. The 2027 equation: AI is a multiplier, not a taste engine',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-02-taste-equation-2027.jpg',
          alt: 'Exhibit 02: AI is a multiplier, not a taste engine.',
          caption: 'Exhibit 02: The Slopaganda Trap vs. The 2027 Edge.',
        },
        {
          type: 'p',
          text: 'Zero taste x 100x AI volume = 100x faster flop. Refined taste + clear identity x 10x AI leverage = unfair advantage. Even Adobe December 2026 research across 850 small businesses confirmed brand voice and taste are now the #1 competitive moat.',
        },
        {
          type: 'h2',
          id: 'xpnd-step-by-step',
          text: '6. How to train Good Taste + AI-first execution (the 20 / 70 / 10 rule)',
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Identity & Anti-Pattern Lock:',
              text: 'Lock your visual grammar, tone of voice, timeless references, and explicit anti-patterns before scaling volume.',
            },
            {
              bold: 'Deconstruction Over Gut Reaction:',
              text: 'Train your team to name why a hook, typography pairing, pacing cut, or screen works or feels cheap.',
            },
            {
              bold: 'Tight Critique Loops:',
              text: 'Review outputs side-by-side against high-bar references and cut the 5% generic AI residue every cycle.',
            },
            {
              bold: 'Encode Taste Into Your AI Stack (20 / 70 / 10 Rule):',
              text: '20% human direction (positioning, taste, exact input), 70% AI execution (speed, drafts, variations), and 10% human final review. Most teams run 0% / 100% / 0% and wonder why nobody stops scrolling.',
            },
          ],
        },
      ],
      closingQuestion:
        'What is the most obvious sign of "slopaganda" that makes you instantly scroll past a brand or creator today?',
    },
    pt: {
      slug: '2027-e-bom-gosto',
      title: 'A palavra do ano de 2026 foi Slopaganda. Estou decretando a de 2027 agora: Good Taste.',
      titleLead: 'A palavra do ano de 2026 foi Slopaganda.',
      titleAccent: 'Estou decretando a de 2027 agora: Good Taste.',
      seoTitle: 'A palavra do ano de 2026 foi Slopaganda. 2027 será Good Taste | XPND',
      seoDescription:
        'Dados de saturação de AI slop em 2026 (Oxford, Pangram, Harris Poll, Kapwing, YouTube, X), neurociência do Bom Gosto (Harvard, UPenn, Max Planck) e a regra 20/70/10.',
      excerpt:
        'Oxford elegeu Slopaganda a Palavra do Ano de 2026 (+1.300%). Conteúdo genérico de IA bateu no muro. Veja os dados, a ciência de treinar bom gosto e a regra 20/70/10.',
      category: 'Bom Gosto & Operações AI-First',
      readTime: '7 min de leitura',
      publishedLabel: '21 dez, 2026',
      tags: ['Good Taste', 'Slopaganda', 'Conteúdo IA', 'Neuroestética', 'XPND'],
      leadQuote:
        'Quando qualquer pessoa gera 100 thumbnails, 50 carrosséis e 30 threads antes do almoço, contenção vira o sinal mais raro da timeline.',
      blocks: [
        {
          type: 'image',
          src: '/assets/articles/capa-good-taste-2027-PT.jpg',
          alt: 'Capa Editorial: 2027 é Good Taste',
        },
        {
          type: 'p',
          text: 'Olhe para as últimas três Palavras do Ano de Oxford em sequência: 2024 Brain rot, 2025 Rage bait, 2026 Slopaganda. Essa linha do tempo de três anos conta a história inteira das redes sociais modernas.',
        },
        {
          type: 'p',
          text: 'A Oxford University Press definiu oficialmente slopaganda como "propaganda de baixa qualidade produzida com inteligência artificial generativa e distribuída em larga escala online". O uso do termo explodiu 1.300% em um único ano. Conteúdo de IA em massa no modo copia e cola está batendo em um muro.',
        },
        {
          type: 'h2',
          id: 'numeros-saturacao-2026',
          text: '1. Os números por trás da saturação (dados de 2026)',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-01-slop-saturation-2026-PT.jpg',
          alt: 'Quadro 01: Os feeds saturaram. A audiência desligou.',
          caption: 'Quadro 01: Dados de saturação de IA e fadiga de audiência em 2026.',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Feeds inundados de texto sintético:',
              text: 'Varreduras da Pangram em mais de um milhão de posts mostraram que entre 25% e mais de 50% dos posts longos no X, LinkedIn, Threads e Facebook são assistidos por IA, com o LinkedIn atingindo pico de 78% em setembro de 2026.',
            },
            {
              bold: 'Vídeos curtos afogados em lixo:',
              text: 'Um estudo da Kapwing com 15.000 YouTube Shorts em alta revelou que cerca de 21% dos Shorts entregues a novos usuários são AI slop produzido em massa.',
            },
            {
              bold: 'Plataformas puxando a tomada:',
              text: 'O YouTube removeu 16 grandes canais de AI slop (4,7 bilhões de views, 35M de inscritos e ~US$ 9,8M/ano). Em 1º de dezembro de 2026, o X passou a pausar pagamentos para agregação sem originalidade e ruído reciclado.',
            },
            {
              bold: 'Fadiga total da audiência:',
              text: 'Na Harris Poll de junho de 2026, 78% dos consumidores disseram que IA óbvia torna anúncios menos autênticos e 63% têm menos chance de comprar. A TRG Datacenters mostrou a empolgação com IA cair de 50% para 19% em dois anos.',
            },
          ],
        },
        {
          type: 'h2',
          id: 'erro-fatal',
          text: '2. O erro fatal que marcas e criadores estão cometendo agora',
        },
        {
          type: 'p',
          text: 'A maioria clonou o mesmo formato viral, jogou prompts genéricos no Claude, Gemini ou ChatGPT e publicou em volume 10x maior. O resultado é a média da internet. Sua audiência passa direto em meio segundo porque o cérebro rotula aquilo como slopaganda.',
        },
        {
          type: 'h2',
          id: 'o-que-e-good-taste',
          text: '3. O que "Good Taste" realmente significa',
        },
        {
          type: 'p',
          text: 'Bom gosto é um sistema de filtragem construído a partir de referências reais, fricção vivida e contenção. Olhe para um Porsche 911 de 1979, um Defender 90 clássico ou Stripe e Linear em software. Eles permanecem porque cada material, proporção e omissão foi intencional.',
        },
        {
          type: 'h2',
          id: 'ciencia-do-bom-gosto',
          text: '4. A ciência do Bom Gosto: você nasce com isso ou pode treinar?',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-03-science-of-taste-PT.jpg',
          alt: 'Quadro Científico: Bom gosto não é genético. É treinado.',
          caption: 'Quadro Científico: Estética empírica e neurociência sobre o treino do bom gosto.',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Ambiente vence o DNA (Harvard / MGH / Wellesley, Current Biology):',
              text: 'A Dra. Laura Germine estudou 547 pares de gêmeos idênticos e 214 fraternos. Mesmo gêmeos idênticos na mesma casa desenvolveram gostos visuais muito diferentes, provando que o gosto nasce da exposição e referências.',
            },
            {
              bold: 'Conhecimento molda valor (University of Pennsylvania, Penn Center for Neuroaesthetics):',
              text: 'A Tríade Estética do Dr. Anjan Chatterjee provou que redes de Significado-Conhecimento modulam Emoção-Valoração, mudando o que seu cérebro percebe como afiado versus barato.',
            },
            {
              bold: 'Expertise reconfigura a percepção (Universidade de Viena e Max Planck):',
              text: 'Estudos de fMRI do Dr. Helmut Leder (VIMAP) mostram que olhos treinados operam via chunking perceptual como mestres de xadrez, detectando a falha estrutural de 5% invisível a iniciantes.',
            },
          ],
        },
        {
          type: 'callout',
          label: 'Conclusão da ciência cognitiva',
          text: 'A natureza te dá o hardware. O treino deliberado escreve o software. Bom gosto se constrói com exposição curada, desconstrução analítica e ciclos curtos de crítica.',
        },
        {
          type: 'h2',
          id: 'equacao-2027',
          text: '5. A equação de 2027: IA é um multiplicador, não um motor de bom gosto',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-02-taste-equation-2027-PT.jpg',
          alt: 'Quadro 02: IA é um multiplicador, não um motor de bom gosto.',
          caption: 'Quadro 02: A Armadilha da Slopaganda vs. A Vantagem de 2027.',
        },
        {
          type: 'p',
          text: 'Zero bom gosto x 100x volume de IA = fracasso 100x mais rápido. Gosto refinado + identidade clara x 10x alavancagem de IA = vantagem desleal. A pesquisa da Adobe de dezembro de 2026 com 850 empresas confirmou que voz de marca e bom gosto viraram o fosso nº 1.',
        },
        {
          type: 'h2',
          id: 'passo-a-passo-xpnd',
          text: '6. Como treinar Bom Gosto + execução AI-first (a regra 20 / 70 / 10)',
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Trava de Identidade e Anti-Padrões:',
              text: 'Trave gramática visual, tom de voz, referências atemporais e anti-padrões explícitos antes de escalar volume.',
            },
            {
              bold: 'Desconstrução Acima de Reação Intuitiva:',
              text: 'Treine seu time para nomear por que um gancho, tipografia, corte ou tela funciona ou parece barato.',
            },
            {
              bold: 'Ciclos Curtos de Crítica:',
              text: 'Revise entregas contra referências de barra alta e corte os 5% de resíduo genérico de IA em todo ciclo.',
            },
            {
              bold: 'Codifique o Bom Gosto na Pilha de IA (Regra 20 / 70 / 10):',
              text: '20% direção humana (posicionamento, bom gosto, comando exato), 70% execução de IA (velocidade, rascunhos, variações) e 10% revisão humana final. A maioria roda 0% / 100% / 0% e se pergunta por que ninguém para no feed.',
            },
          ],
        },
      ],
      closingQuestion:
        'Qual é o sinal mais óbvio de "slopaganda" que faz você pular imediatamente uma marca ou criador hoje?',
    },
  },
  {
    id: 'future-of-jobs-2027',
    publishedIso: '2026-12-21',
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
      slug: 'future-of-jobs-2027',
      title: "The Future of Jobs Isn't About AI Tools. It's About What AI Amplifies in You.",
      titleLead: "The Future of Jobs Isn't About AI Tools.",
      titleAccent: "It's About What AI Amplifies in You.",
      seoTitle: "The Future of Jobs Isn't About AI Tools. It's About What AI Amplifies in You. | XPND",
      seoDescription:
        'WEF Future of Jobs 2027, Stanford, Anthropic, Goldman Sachs, McKinsey, and Microsoft WTI 2026 data crossed with the 6 human traits AI amplifies and how companies close the 6% EBIT gap.',
      excerpt:
        '128 million roles are being displaced while 217 million emerge. When everyone runs the same frontier models, the human operating system behind the prompt becomes the only real moat.',
      category: 'Future of Work & AI Ops',
      readTime: '9 min read',
      publishedLabel: 'Dec 21, 2026',
      tags: ['Future of Jobs', 'WEF 2027', 'AI Agents', 'Good Taste', 'Leadership'],
      leadQuote:
        'AI is not replacing real human value. It is stripping away the illusion of busywork, exposing who actually brings sharp human capability to the table, and amplifying that capability by 10x.',
      blocks: [
        {
          type: 'image',
          src: '/assets/articles/capa-future-of-jobs-2027.jpg',
          alt: "Editorial cover: The Future of Jobs Isn't About AI Tools. It's About What AI Amplifies in You.",
        },
        {
          type: 'p',
          text: 'Every time a major labor report drops, the internet splits into the same two camps: panic ("AI will erase every job") or denial ("technology always creates new ones"). Both miss what is actually happening on the ground.',
        },
        {
          type: 'p',
          text: 'The World Economic Forum just released its Future of Jobs Report 2027 (December 2026), surveying more than 1,500 major global employers representing over 24 million workers across 55 economies. Between 2027 and 2032, the global economy is projected to create 217 million new jobs and displace 128 million roles. On paper, that looks like a comforting net gain of 89 million jobs.',
        },
        {
          type: 'p',
          text: 'It is not a comforting number once you look underneath it. Work is not disappearing. What is collapsing is the comfortable middle layer of repetitive cognitive execution.',
        },
        {
          type: 'p',
          text: 'In my previous article, I argued that after Slopaganda defined 2026, Good Taste will define 2027. Generic, copy-paste AI content hit a brick wall because volume stopped being scarce. Now the exact same economic law is hitting careers and companies. Generic office output ("work slop") is losing its market value overnight.',
        },
        {
          type: 'h2',
          id: 'labor-data-2026-2027',
          text: '1. The 2026 and 2027 data most people are misreading',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-01-wef-labor-shift-2027.jpg',
          alt: 'Exhibit 01: Global Labor Shift 2027-2032 (WEF 2027 & Stanford Digital Economy Lab)',
          caption: 'Exhibit 01: Global labor polarization and transition bottleneck (WEF 2027 & Stanford).',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'The labor market is splitting into two poles (WEF Figure 2.3):',
              text: 'Through 2032, the largest absolute growth comes from physical and human-care work (agricultural workers +12M, construction +10M, nurses +8M) alongside specialized AI and data roles. The sharpest declines hit routine clerical work: cashiers (-11M), administrative assistants, data entry, stock clerks, basic customer service, routine payroll/accounting, and operational auditors.',
            },
            {
              bold: 'The transition bottleneck is harsher than headlines admit (WEF 2027):',
              text: 'AI is expected to reshape roughly 79% of all jobs. By 2032, 64 out of every 100 workers will require formal training (31 deep upskilling, 19 full reskilling), yet 14 out of 100 are unlikely to receive it. For shrinking roles, 44% of the most similar alternative jobs are also shrinking.',
            },
            {
              bold: 'The bottom rung of the corporate ladder is eroding (Stanford & Goldman Sachs):',
              text: 'Stanford Digital Economy Lab payroll data shows employment for young professionals (ages 22 to 25) in high-AI-exposure white-collar roles dropped 13% to nearly 20% compared to less-exposed fields, while senior headcount held steady. Goldman Sachs confirms major firms are cutting junior intakes by roughly 10% as AI absorbs boilerplate coding, research, and spreadsheet work.',
            },
            {
              bold: 'Automation is outpacing credentials (Anthropic & WEF):',
              text: 'Anthropic Economic Index API data shows enterprise adoption leans heavily toward full task delegation in coding, writing, and admin workflows. Meanwhile, fewer than 25% of employers still rely primarily on university degrees to evaluate skills.',
            },
          ],
        },
        {
          type: 'h2',
          id: 'six-human-traits',
          text: '2. The real differentiator: the 6 human traits AI amplifies',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-02-human-traits-puzzle-2027.jpg',
          alt: 'Exhibit 02: Six interlocking human traits AI cannot fabricate, only amplify',
          caption: 'Exhibit 02: The six interlocking pieces of the high-agency human operating system.',
        },
        {
          type: 'p',
          text: 'When every company and every worker has access to the exact same frontier models, the model stops being a competitive advantage. With Claude, ChatGPT, Gemini, and Meta Muse already executing most standard cognitive tasks in seconds, independent thinking is becoming the scarcest luxury of 2027.',
        },
        {
          type: 'p',
          text: 'Look at WEF Figure 3.10 (Hard-to-hire skills in 2027): right alongside AI literacy and automation sit creative thinking, analytical and systems thinking, leadership, and social influence. In the Microsoft 2026 Work Trend Index (20,000 workers), 86% to 92% treat AI output as a starting point, naming quality control of AI outputs (50%) and critical thinking (46%) as the top two human skills.',
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Refined Taste (Good Taste):',
              text: 'Your internal filter separating sharp, original work from generic AI slop. Without taste you ship the first average output; with refined taste + AI you spot the weak 5% immediately and iterate 10x faster.',
            },
            {
              bold: 'Analytical Thinking:',
              text: 'Decomposing messy business problems into clear constraints, metrics, and trade-offs instead of accepting confident-sounding shallow answers.',
            },
            {
              bold: 'Creativity:',
              text: 'Bringing cross-domain references and contrarian angles beyond the statistical mean, using AI to prototype concepts that previously required a full studio.',
            },
            {
              bold: 'Curiosity:',
              text: 'Testing new models and workflows on day one, breaking your own processes before the market breaks them for you.',
            },
            {
              bold: 'Resilience:',
              text: 'Adapting fast when last quarter playbook stops working, treating friction as feedback and shipping under uncertainty.',
            },
            {
              bold: 'Leadership & Relational Depth:',
              text: 'Building genuine human trust, navigating high-stakes negotiations, aligning people, coordinating autonomous workflows, and owning the final outcome.',
            },
          ],
        },
        {
          type: 'callout',
          label: 'The 2027 amplification equation',
          text: 'Weak human traits x 100x AI speed = faster irrelevance. Refined taste + analytical rigor + creativity + curiosity + resilience + leadership x AI agents = asymmetric leverage.',
        },
        {
          type: 'h2',
          id: 'for-professionals',
          text: '3. For professionals still operating on the old model',
        },
        {
          type: 'p',
          text: 'Speeding up your old tasks by 20% with a chat window is not safety. Microsoft 2026 Work Trend Index maps four collaboration stages: Author (manual work with isolated AI help), Editor (intent + AI first draft), Director (clear specs delegated to multi-step background agents), and Orchestrator (parallel agent architectures with human judgment on exceptions).',
        },
        {
          type: 'p',
          text: 'Agent usage surged 15x year-over-year overall and 18x inside large enterprises. Among the 16% of workers operating as Frontier Professionals, 80% now produce work they could not have done a year ago. Stop selling hours of execution. Start selling judgment, taste, clear specifications, and outcomes.',
        },
        {
          type: 'h2',
          id: 'for-founders-and-ceos',
          text: '4. For founders and CEOs buying tools without redesigning the machine',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-02-enterprise-gap-2026.jpg',
          alt: 'Exhibit 03: The Enterprise AI Reality 2026 (McKinsey State of AI & Microsoft WTI)',
          caption: 'Exhibit 03: The 6% EBIT Divide (McKinsey 2026) and the 67% Organizational Rule (Microsoft 2026).',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'The 6% EBIT Divide (McKinsey State of AI 2026):',
              text: '88% to 89% of organizations use AI and 80% of workers report individual gains, yet only 37% see measurable EBIT impact and just 6% are AI High Performers (+5% EBIT). Nearly 73% of that top 6% substantially redesigned workflows and operating models (vs. 25% of others). Meanwhile, 40% of $1B+ enterprises are scaling agents (31% scaling coding agents for internal software) vs. 22% of smaller firms, and 39% of executives expect headcount reductions.',
            },
            {
              bold: 'The 67% Organizational Rule (Microsoft WTI 2026):',
              text: 'Individual skill explains only 32% of measured AI impact. Organizational factors explain 67%. In the Transformation Paradox, 65% fear falling behind, 45% stick to legacy goals, and only 13% feel formally rewarded for reinventing work.',
            },
            {
              bold: 'What top managers do differently:',
              text: 'Managers of Frontier Professionals model AI use themselves (85% vs. 64%), set explicit quality standards (83% vs. 57%), create space for experimentation (84% vs. 61%), and push for ambitious work redesign (87% vs. 61%).',
            },
          ],
        },
        {
          type: 'h2',
          id: 'how-we-build-at-xpnd',
          text: '5. How we build this in practice at XPND',
        },
        {
          type: 'p',
          text: 'Real transformation never happens through generic templates or 40-hour recorded courses. That is why at xpnd.company we built our entire model around personalized, individualized, close one-on-one direction with founders, executives, and core teams.',
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Workflow & Operating Model Redesign:',
              text: 'We audit where time, margin, and execution quality leak today and redesign core workflows around human judgment + private AI agents to move your company into the top 6%.',
            },
            {
              bold: 'One-on-One Human Capability Building:',
              text: 'Because 67% of impact is organizational and leadership-driven, we work closely one-on-one with founders and key leaders to sharpen analytical framing, refined taste, quality bars, and Director/Orchestrator habits.',
            },
            {
              bold: 'Practical Implementation That Sticks:',
              text: 'Zero hype, zero shelfware. Real systems, clear specifications, and private AI workflows built for your exact business model.',
            },
          ],
        },
      ],
      closingQuestion:
        'Which of the 6 human traits is your biggest bottleneck right now, and is your company actually redesigning workflows or just buying AI seats?',
    },
    pt: {
      slug: 'futuro-do-trabalho-2027',
      title: 'O Futuro do Trabalho Não É Sobre Ferramentas de IA. É Sobre o Que a IA Amplifica em Você.',
      titleLead: 'O Futuro do Trabalho Não É Sobre Ferramentas de IA.',
      titleAccent: 'É Sobre o Que a IA Amplifica em Você.',
      seoTitle: 'O Futuro do Trabalho Não É Sobre Ferramentas de IA | XPND',
      seoDescription:
        'WEF Future of Jobs 2027, Stanford, Anthropic, Goldman Sachs, McKinsey e Microsoft WTI 2026 cruzados com os 6 atributos humanos que a IA amplifica e como empresas fecham o abismo dos 6% de EBIT.',
      excerpt:
        '128 milhões de funções estão sendo deslocadas enquanto 217 milhões surgem. Quando todo mundo roda os mesmos modelos de ponta, o sistema operacional humano por trás do comando vira o único fosso real.',
      category: 'Futuro do Trabalho & Operações de IA',
      readTime: '9 min de leitura',
      publishedLabel: '21 dez, 2026',
      tags: ['Futuro do Trabalho', 'WEF 2027', 'Agentes de IA', 'Bom Gosto', 'Liderança'],
      leadQuote:
        'A IA não está substituindo valor humano real. Ela está removendo a ilusão de estar ocupado, expondo quem realmente traz capacidade humana afiada para a mesa e amplificando essa capacidade em 10x.',
      blocks: [
        {
          type: 'image',
          src: '/assets/articles/capa-future-of-jobs-2027-PT.jpg',
          alt: 'Capa editorial: O Futuro do Trabalho Não É Sobre Ferramentas de IA. É Sobre o Que a IA Amplifica em Você.',
        },
        {
          type: 'p',
          text: 'Toda vez que sai um grande relatório sobre o mercado de trabalho, a internet se divide nos mesmos dois extremos: pânico ("a IA vai acabar com todos os empregos") ou negação ("a tecnologia sempre cria novas vagas"). Os dois lados erram o que está acontecendo na prática.',
        },
        {
          type: 'p',
          text: 'O Fórum Econômico Mundial (WEF) publicou o Future of Jobs Report 2027 (dezembro de 2026), ouvindo mais de 1.500 grandes empregadores globais que representam mais de 24 milhões de trabalhadores em 55 economias. Entre 2027 e 2032, a projeção é criar 217 milhões de novos empregos e eliminar 128 milhões de funções, um saldo líquido de +89 milhões de vagas.',
        },
        {
          type: 'p',
          text: 'Mas esse número deixa de ser confortável quando você olha para baixo dele. O trabalho não vai desaparecer. O que está colapsando é a camada confortável do meio: a execução cognitiva repetitiva.',
        },
        {
          type: 'p',
          text: 'No meu último artigo, defendi que depois de Slopaganda definir 2026, o Bom Gosto (Good Taste) vai definir 2027. Agora exatamente a mesma lei econômica chegou às carreiras e às empresas: trabalho genérico de escritório ("work slop") está perdendo valor de mercado da noite para o dia.',
        },
        {
          type: 'h2',
          id: 'dados-2026-2027',
          text: '1. Os dados de 2026 e 2027 que a maioria está lendo errado',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-01-wef-labor-shift-2027-PT.jpg',
          alt: 'Quadro 01: Polarização global do mercado de trabalho 2027-2032 (WEF 2027 e Stanford)',
          caption: 'Quadro 01: Polarização do trabalho e gargalo de transição (WEF 2027 e Stanford).',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'Mercado dividido em dois polos (WEF Figure 2.3):',
              text: 'Até 2032, o maior crescimento em volume vem de funções físicas e de cuidado humano (agricultura +12M, construção civil +10M, enfermeiros +8M) e papéis especializados em IA/dados. As maiores quedas atingem a rotina burocrática de escritório: caixas (-11M), assistentes administrativos, entrada de dados, estoque, atendimento básico, folha/contabilidade rotineira e auditores operacionais.',
            },
            {
              bold: 'Gargalo de transição severo (WEF 2027):',
              text: 'A IA deve redesenhar cerca de 79% de todas as funções. Até 2032, 64 em cada 100 trabalhadores precisarão de treinamento formal (31 upskilling profundo, 19 reskilling completo), mas 14 em cada 100 provavelmente ficarão sem acesso. Entre cargos em queda, 44% das funções alternativas mais próximas também estão encolhendo.',
            },
            {
              bold: 'Erosão do degrau júnior (Stanford e Goldman Sachs):',
              text: 'Dados de folha de pagamento do Stanford Digital Economy Lab mostram queda de 13% a quase 20% no emprego de jovens profissionais (22 a 25 anos) em áreas de escritório expostas à IA, enquanto seniores mantiveram estabilidade. O Goldman Sachs confirma redução de cerca de 10% em entradas juniores à medida que a IA absorve código boilerplate, pesquisa inicial e planilhas.',
            },
            {
              bold: 'Automação superando diplomas (Anthropic e WEF):',
              text: 'O Anthropic Economic Index mostra uso corporativo focado em delegação total de tarefas em código, escrita e rotinas administrativas. Ao mesmo tempo, menos de 25% dos empregadores ainda usam diploma universitário como filtro principal.',
            },
          ],
        },
        {
          type: 'h2',
          id: 'seis-atributos-humanos',
          text: '2. O verdadeiro diferencial: os 6 atributos humanos que a IA amplifica',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-02-human-traits-puzzle-2027-PT.jpg',
          alt: 'Quadro 02: Quebra-cabeça dos 6 atributos humanos amplificados pela IA',
          caption: 'Quadro 02: As seis peças que se encaixam no sistema operacional humano de alta agência.',
        },
        {
          type: 'p',
          text: 'Quando toda empresa e todo profissional têm acesso aos mesmos modelos de ponta, a ferramenta deixa de ser vantagem competitiva. Com Claude, ChatGPT, Gemini e Meta Muse executando rotinas cognitivas padrão em segundos, pensar com independência está se tornando o luxo mais raro de 2027.',
        },
        {
          type: 'p',
          text: 'Na Figure 3.10 do WEF (habilidades mais difíceis de contratar em 2027), lado a lado com letramento em IA estão pensamento criativo, pensamento analítico e sistêmico, liderança e influência social. No Microsoft 2026 Work Trend Index (20.000 trabalhadores), entre 86% e 92% tratam output de IA como rascunho inicial, apontando controle de qualidade (50%) e pensamento crítico (46%) como as duas habilidades humanas nº 1.',
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Bom Gosto (Gosto Refinado):',
              text: 'O filtro interno que separa entregas afiadas de ruído genérico. Sem bom gosto você publica a média; com gosto refinado + IA você corta os 5% fracos na hora e itera 10x mais rápido.',
            },
            {
              bold: 'Pensamento Analítico:',
              text: 'Quebrar problemas complexos em restrições claras, métricas e trade-offs em vez de aceitar respostas rasas bem escritas.',
            },
            {
              bold: 'Criatividade:',
              text: 'Cruzar referências de outros universos e criar ângulos originais além da média estatística, usando IA para prototipar o que antes exigia um estúdio.',
            },
            {
              bold: 'Curiosidade:',
              text: 'Testar novos modelos e fluxos no primeiro dia e quebrar seus próprios processos antes que o mercado quebre por você.',
            },
            {
              bold: 'Resiliência:',
              text: 'Adaptar rápido quando o playbook do trimestre passado para de funcionar, tratando fricção como dado.',
            },
            {
              bold: 'Liderança e Profundidade Relacional:',
              text: 'Construir confiança humana genuína, navegar negociações difíceis, alinhar pessoas, orquestrar fluxos autônomos e assumir a conta do resultado final.',
            },
          ],
        },
        {
          type: 'callout',
          label: 'A equação da amplificação em 2027',
          text: 'Atributos humanos fracos x 100x de velocidade de IA = irrelevância acelerada. Gosto refinado + rigor analítico + criatividade + curiosidade + resiliência + liderança x agentes de IA = alavancagem assimétrica.',
        },
        {
          type: 'h2',
          id: 'para-profissionais',
          text: '3. Para profissionais que ainda operam no modelo antigo',
        },
        {
          type: 'p',
          text: 'Acelerar suas tarefas antigas em 20% com um chat não é segurança. O Microsoft 2026 Work Trend Index mapeia quatro estágios: Author (execução manual com IA isolada), Editor (intenção + primeiro rascunho de IA), Director (especificações claras delegadas a agentes multi-etapa) e Orchestrator (arquitetura de múltiplos agentes em paralelo com julgamento humano nas exceções).',
        },
        {
          type: 'p',
          text: 'O uso de agentes cresceu 15x em um ano no geral e 18x em grandes empresas. Entre os 16% de Frontier Professionals, 80% entregam trabalhos que não conseguiam fazer há um ano. Pare de vender horas de execução e passe a vender critério, bom gosto, especificações claras e resultado.',
        },
        {
          type: 'h2',
          id: 'para-founders-e-ceos',
          text: '4. Para founders e CEOs que compram ferramentas sem redesenhar a máquina',
        },
        {
          type: 'image',
          src: '/assets/articles/chart-02-enterprise-gap-2026-PT.jpg',
          alt: 'Quadro 03: A realidade corporativa de IA em 2026 (McKinsey e Microsoft)',
          caption: 'Quadro 03: O Abismo dos 6% de EBIT (McKinsey 2026) e a Regra dos 67% (Microsoft 2026).',
        },
        {
          type: 'list',
          items: [
            {
              bold: 'O Abismo dos 6% de EBIT (McKinsey State of AI 2026):',
              text: 'Entre 88% e 89% das empresas usam IA e 80% dos trabalhadores relatam ganho individual, mas apenas 37% veem impacto no EBIT e só 6% são AI High Performers (+5% EBIT). Quase 73% desses 6% redesenharam seus workflows e modelos operacionais (contra 25% do resto). Enquanto 40% das grandes corporações ($1B+) já escalam agentes (31% escalando agentes de código para software interno), empresas menores ficaram em 22%, e 39% dos executivos projetam reduzir headcount.',
            },
            {
              bold: 'A Regra Organizacional dos 67% (Microsoft WTI 2026):',
              text: 'Habilidade individual explica apenas 32% do impacto real de IA. Fatores organizacionais explicam 67%. No Paradoxo da Transformação, 65% temem ficar para trás, 45% mantêm metas antigas por segurança e apenas 13% se sentem recompensados por reinventar o trabalho.',
            },
            {
              bold: 'O que gestores de alta performance fazem diferente:',
              text: 'Dão o exemplo usando IA abertamente (85% vs. 64%), definem régua clara de qualidade (83% vs. 57%), criam espaço para experimentação (84% vs. 61%) e pressionam por redesenho ambicioso de processos (87% vs. 61%).',
            },
          ],
        },
        {
          type: 'h2',
          id: 'como-construimos-na-xpnd',
          text: '5. Como construímos isso na prática na XPND',
        },
        {
          type: 'p',
          text: 'Transformação real nunca acontece com template genérico nem curso gravado de 40 horas. É por isso que na xpnd.company construímos todo o nosso modelo em torno de direcionamento personalizado, individualizado e próximo no formato one-on-one com founders, executivos e times-chave.',
        },
        {
          type: 'ordered',
          items: [
            {
              bold: 'Redesenho de Workflows e Modelo Operacional:',
              text: 'Auditamos onde tempo, margem e qualidade vazam hoje e redesenhamos os fluxos centrais combinando critério humano + agentes privados de IA para colocar a empresa no grupo dos 6%.',
            },
            {
              bold: 'Desenvolvimento da Camada Humana no One-on-One:',
              text: 'Como 67% do impacto é organizacional e guiado pela liderança, atuamos próximo e individualmente com founders e líderes para fortalecer pensamento analítico, gosto refinado, régua de qualidade e hábitos de Director/Orchestrator.',
            },
            {
              bold: 'Implementação Prática que Fica de Pé:',
              text: 'Zero hype, zero ferramenta encostada. Sistemas reais, especificações claras e fluxos privados de IA construídos sob medida para o seu modelo de negócio.',
            },
          ],
        },
      ],
      closingQuestion:
        'Qual dos 6 atributos humanos é o seu maior gargalo hoje, e sua empresa está redesenhando workflows ou apenas pagando licenças de IA?',
    },
  },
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
