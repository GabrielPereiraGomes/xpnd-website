interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface R2ObjectBody {
  body: ReadableStream | null;
  httpEtag?: string;
}

interface R2BucketBinding {
  get(key: string): Promise<R2ObjectBody | null>;
}

interface KVNamespaceBinding {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

export interface Env {
  ASSETS: AssetsBinding;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  DIAGNOSTIC_TO_EMAIL?: string;
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  PRODUCTS_R2?: R2BucketBinding;
  DOWNLOAD_KV?: KVNamespaceBinding;
}

interface DigitalProduct {
  slug: string;
  locale: 'en' | 'pt';
  r2Key: string;
  filename: string;
  title: string;
}

interface DownloadRecord {
  productSlug: string;
  email: string;
  downloads: number;
  maxDownloads: number;
  createdAt: number;
  expiresAt: number;
}

const MAX_DOWNLOADS_PER_PURCHASE = 3;
const DOWNLOAD_TTL_SECONDS = 48 * 60 * 60; // 48 hours

const DIGITAL_PRODUCTS: Record<string, DigitalProduct> = {
  'starter-kit-en': {
    slug: 'starter-kit-en',
    locale: 'en',
    r2Key: 'xpnd-prompt-workflow-starter-kit-v1-en.pdf',
    filename: 'XPND-Prompt-Workflow-Starter-Kit-EN.pdf',
    title: 'XPND Prompt & Workflow Starter Kit (PDF)',
  },
  'starter-kit-pt': {
    slug: 'starter-kit-pt',
    locale: 'pt',
    r2Key: 'xpnd-prompt-workflow-starter-kit-v1-pt.pdf',
    filename: 'XPND-Kit-Inicial-Prompts-Workflows-PT.pdf',
    title: 'Kit Inicial de Prompts e Workflows XPND (PDF)',
  },
};

const timingSafeEqualHex = (a: string, b: string): boolean => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
};

const verifyStripeSignature = async (
  rawBody: string,
  sigHeader: string | null,
  secret: string
): Promise<boolean> => {
  if (!sigHeader) return false;
  const parts = sigHeader.split(',').map((p) => p.trim());
  const timestampPart = parts.find((p) => p.startsWith('t='));
  const v1Parts = parts.filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!timestampPart || v1Parts.length === 0) return false;

  const timestamp = Number(timestampPart.slice(2));
  if (!Number.isFinite(timestamp)) return false;
  const nowSeconds = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSeconds - timestamp) > 300) return false;

  const signedPayload = `${timestamp}.${rawBody}`;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(signedPayload));
  const expectedHex = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return v1Parts.some((sig) => timingSafeEqualHex(sig, expectedHex));
};

const resolveProductFromSession = (session: Record<string, unknown>): DigitalProduct => {
  const metadata = (session.metadata as Record<string, string> | undefined) || {};
  if (metadata.product_slug && DIGITAL_PRODUCTS[metadata.product_slug]) {
    return DIGITAL_PRODUCTS[metadata.product_slug];
  }
  const currency = typeof session.currency === 'string' ? session.currency.toLowerCase() : 'usd';
  if (currency === 'brl') {
    return DIGITAL_PRODUCTS['starter-kit-pt'];
  }
  return DIGITAL_PRODUCTS['starter-kit-en'];
};

const renderDownloadStatusHtml = (title: string, message: string, locale: 'en' | 'pt'): Response => {
  const homeUrl = locale === 'pt' ? 'https://xpnd.company/pt' : 'https://xpnd.company';
  const ctaLabel = locale === 'pt' ? 'Voltar para XPND' : 'Back to XPND';
  const html = `<!DOCTYPE html>
<html lang="${locale === 'pt' ? 'pt-BR' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>${escapeHtml(title)} · XPND</title>
  <style>
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; background: #F9F8F6; color: #1A1817; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    .card { max-width: 480px; width: 100%; background: #FFFFFF; border: 1px solid #DFDDDA; border-radius: 16px; padding: 28px; }
    .kicker { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #5E4B43; font-weight: 700; margin-bottom: 10px; }
    h1 { font-size: 20px; margin: 0 0 12px; color: #1A1817; }
    p { font-size: 14px; line-height: 1.6; color: #5C5A58; margin: 0 0 20px; }
    a { display: inline-block; background: #1A1817; color: #F9F8F6; text-decoration: none; padding: 10px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <div class="kicker">XPND Digital Delivery</div>
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(message)}</p>
    <a href="${homeUrl}">${escapeHtml(ctaLabel)}</a>
  </div>
</body>
</html>`;
  return new Response(html, {
    status: 403,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};

const sendDigitalDeliveryEmail = async (
  env: Env,
  toEmail: string,
  product: DigitalProduct,
  downloadUrl: string
): Promise<boolean> => {
  if (!env.RESEND_API_KEY || !isValidEmail(toEmail)) return false;
  const fromEmail = sanitize(env.RESEND_FROM_EMAIL, 200) || DEFAULT_FROM_EMAIL;
  const isPt = product.locale === 'pt';

  const subject = isPt
    ? `Seu download XPND: ${product.title}`
    : `Your XPND Download: ${product.title}`;

  const textBody = isPt
    ? [
        `Obrigado pela sua compra na XPND.`,
        ``,
        `Baixe seu material (${product.title}) usando seu link pessoal abaixo:`,
        downloadUrl,
        ``,
        `Importante: este link é exclusivo da sua compra, válido por 48 horas e limitado a ${MAX_DOWNLOADS_PER_PURCHASE} downloads.`,
        `Se precisar de ajuda, responda este e-mail ou escreva para contato@xpnd.company.`,
      ].join('\n')
    : [
        `Thank you for your purchase from XPND.`,
        ``,
        `Download your copy (${product.title}) using your personal link below:`,
        downloadUrl,
        ``,
        `Important: this link is unique to your purchase, valid for 48 hours, and limited to ${MAX_DOWNLOADS_PER_PURCHASE} downloads.`,
        `Need help? Reply to this email or write to contato@xpnd.company.`,
      ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; color: #1A1817; background: #F9F8F6; padding: 24px;">
      <div style="max-width: 540px; margin: 0 auto; background: #FFFFFF; border: 1px solid #DFDDDA; border-radius: 16px; padding: 28px;">
        <p style="font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #5E4B43; font-weight: 700; margin: 0 0 10px;">XPND Digital Delivery</p>
        <h2 style="margin: 0 0 12px; font-size: 20px; color: #1A1817;">${escapeHtml(product.title)}</h2>
        <p style="font-size: 14px; line-height: 1.6; color: #5C5A58; margin: 0 0 20px;">
          ${isPt ? 'Seu pagamento foi confirmado. Clique no botão abaixo para baixar seu PDF oficial.' : 'Your payment is confirmed. Click the button below to download your official PDF.'}
        </p>
        <p style="margin: 0 0 20px;">
          <a href="${escapeHtml(downloadUrl)}" style="display: inline-block; background: #1A1817; color: #F9F8F6; text-decoration: none; padding: 12px 20px; border-radius: 8px; font-size: 14px; font-weight: 600;">
            ${isPt ? 'Baixar PDF agora' : 'Download PDF now'}
          </a>
        </p>
        <p style="font-size: 12px; line-height: 1.5; color: #8B746B; margin: 0;">
          ${isPt ? `Link pessoal e intransferível: válido por 48 horas e limitado a ${MAX_DOWNLOADS_PER_PURCHASE} downloads.` : `Personal non-transferable link: valid for 48 hours and limited to ${MAX_DOWNLOADS_PER_PURCHASE} downloads.`}
        </p>
      </div>
    </div>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject,
      text: textBody,
      html: htmlBody,
      reply_to: DEFAULT_TO_EMAIL,
    }),
  });
  return res.ok;
};

interface DiagnosticPayload {
  name?: string;
  phone?: string;
  company?: string;
  email?: string;
  employees?: string;
  segment?: string;
  bottleneck?: string;
  locale?: string;
  conversion_identifier?: string;
  _gotcha?: string;
}

const DEFAULT_TO_EMAIL = 'contato@xpnd.company';
const DEFAULT_FROM_EMAIL = 'XPND Diagnostic <onboarding@resend.dev>';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sanitize = (value: unknown, maxLen = 400): string => {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
};

const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return Response.json(
        {
          ok: true,
          service: 'xpnd-diagnostic-api',
          emailConfigured: Boolean(env.RESEND_API_KEY),
          stripeConfigured: Boolean(env.STRIPE_SECRET_KEY),
          r2Configured: Boolean(env.PRODUCTS_R2),
          kvConfigured: Boolean(env.DOWNLOAD_KV),
        },
        {
          headers: { 'Cache-Control': 'no-store' },
        }
      );
    }

    if (url.pathname === '/api/digital/stripe-webhook') {
      if (request.method !== 'POST') {
        return Response.json({ ok: false, error: 'Method not allowed' }, { status: 405 });
      }
      if (!env.STRIPE_WEBHOOK_SECRET) {
        return Response.json({ ok: false, error: 'Webhook secret not configured' }, { status: 503 });
      }
      const rawBody = await request.text();
      const validSig = await verifyStripeSignature(
        rawBody,
        request.headers.get('stripe-signature'),
        env.STRIPE_WEBHOOK_SECRET
      );
      if (!validSig) {
        return Response.json({ ok: false, error: 'Invalid Stripe signature' }, { status: 400 });
      }

      let event: { type?: string; data?: { object?: Record<string, unknown> } };
      try {
        event = JSON.parse(rawBody);
      } catch {
        return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
      }

      if (event.type === 'checkout.session.completed' && event.data?.object) {
        const session = event.data.object;
        const sessionId = typeof session.id === 'string' ? session.id : '';
        const paymentStatus = typeof session.payment_status === 'string' ? session.payment_status : '';

        if (sessionId && paymentStatus === 'paid') {
          const customerDetails = (session.customer_details as { email?: string } | undefined) || {};
          const buyerEmail = sanitize(customerDetails.email || session.customer_email, 160);
          const product = resolveProductFromSession(session);
          const now = Date.now();
          const record: DownloadRecord = {
            productSlug: product.slug,
            email: buyerEmail,
            downloads: 0,
            maxDownloads: MAX_DOWNLOADS_PER_PURCHASE,
            createdAt: now,
            expiresAt: now + DOWNLOAD_TTL_SECONDS * 1000,
          };

          if (env.DOWNLOAD_KV) {
            const existing = await env.DOWNLOAD_KV.get(`dl:${sessionId}`);
            if (!existing) {
              await env.DOWNLOAD_KV.put(`dl:${sessionId}`, JSON.stringify(record), {
                expirationTtl: DOWNLOAD_TTL_SECONDS,
              });
            }
          }

          if (buyerEmail) {
            const downloadUrl = `${url.origin}/api/digital/download?session_id=${encodeURIComponent(sessionId)}`;
            await sendDigitalDeliveryEmail(env, buyerEmail, product, downloadUrl);
          }
        }
      }

      return Response.json({ ok: true, received: true }, { status: 200 });
    }

    if (url.pathname === '/api/digital/download') {
      if (request.method !== 'GET') {
        return Response.json({ ok: false, error: 'Method not allowed' }, { status: 405 });
      }

      const sessionId = sanitize(url.searchParams.get('session_id'), 120);
      if (!/^cs_(live|test)_[a-zA-Z0-9]+$/.test(sessionId)) {
        return renderDownloadStatusHtml(
          'Invalid Download Link',
          'This download link is missing a valid purchase reference. Please check your purchase confirmation email or contact contato@xpnd.company.',
          'en'
        );
      }

      if (!env.PRODUCTS_R2 || !env.DOWNLOAD_KV || !env.STRIPE_SECRET_KEY) {
        return Response.json(
          { ok: false, error: 'Digital delivery bindings are not fully configured yet' },
          { status: 503, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      let record: DownloadRecord | null = null;
      const stored = await env.DOWNLOAD_KV.get(`dl:${sessionId}`);
      if (stored) {
        try {
          record = JSON.parse(stored) as DownloadRecord;
        } catch {
          record = null;
        }
      }

      if (!record) {
        const stripeRes = await fetch(
          `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
          {
            headers: {
              Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
            },
          }
        );

        if (!stripeRes.ok) {
          return renderDownloadStatusHtml(
            'Purchase Not Found',
            'We could not verify this purchase session. If you just completed payment, wait 10 seconds and refresh, or contact contato@xpnd.company.',
            'en'
          );
        }

        const session = (await stripeRes.json()) as Record<string, unknown>;
        if (session.payment_status !== 'paid') {
          return renderDownloadStatusHtml(
            'Payment Pending',
            'Your payment is still being processed. Once confirmed, your download link will be sent automatically to your email.',
            session.currency === 'brl' ? 'pt' : 'en'
          );
        }

        const product = resolveProductFromSession(session);
        const customerDetails = (session.customer_details as { email?: string } | undefined) || {};
        const buyerEmail = sanitize(customerDetails.email || session.customer_email, 160);
        const createdMs =
          typeof session.created === 'number' ? session.created * 1000 : Date.now();
        record = {
          productSlug: product.slug,
          email: buyerEmail,
          downloads: 0,
          maxDownloads: MAX_DOWNLOADS_PER_PURCHASE,
          createdAt: createdMs,
          expiresAt: createdMs + DOWNLOAD_TTL_SECONDS * 1000,
        };
      }

      const product = DIGITAL_PRODUCTS[record.productSlug] || DIGITAL_PRODUCTS['starter-kit-en'];

      if (Date.now() > record.expiresAt) {
        return renderDownloadStatusHtml(
          product.locale === 'pt' ? 'Link Expirado' : 'Download Link Expired',
          product.locale === 'pt'
            ? 'Este link pessoal expirou após 48 horas por segurança. Responda ao e-mail de confirmação (contato@xpnd.company) para solicitar um novo envio.'
            : 'This personal download link expired after 48 hours for security. Reply to your confirmation email (contato@xpnd.company) if you need a fresh link.',
          product.locale
        );
      }

      if (record.downloads >= record.maxDownloads) {
        return renderDownloadStatusHtml(
          product.locale === 'pt' ? 'Limite de Downloads Atingido' : 'Download Limit Reached',
          product.locale === 'pt'
            ? `Esta compra atingiu o limite de segurança de ${record.maxDownloads} downloads. Se precisar de suporte, escreva para contato@xpnd.company.`
            : `This purchase has reached the security limit of ${record.maxDownloads} downloads. If you need assistance, contact contato@xpnd.company.`,
          product.locale
        );
      }

      const object = await env.PRODUCTS_R2.get(product.r2Key);
      if (!object || !object.body) {
        return Response.json(
          { ok: false, error: 'Product file not found in private storage' },
          { status: 404, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      record.downloads += 1;
      const remainingTtl = Math.max(60, Math.floor((record.expiresAt - Date.now()) / 1000));
      await env.DOWNLOAD_KV.put(`dl:${sessionId}`, JSON.stringify(record), {
        expirationTtl: remainingTtl,
      });

      return new Response(object.body, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${product.filename}"`,
          'Cache-Control': 'private, no-store, no-cache, must-revalidate',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }

    if (url.pathname === '/api/diagnostic') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204 });
      }

      if (request.method !== 'POST') {
        return Response.json(
          { ok: false, error: 'Method not allowed' },
          { status: 405, headers: { Allow: 'POST, OPTIONS' } }
        );
      }

      let payload: DiagnosticPayload;
      try {
        payload = (await request.json()) as DiagnosticPayload;
      } catch {
        return Response.json(
          { ok: false, error: 'Invalid JSON payload' },
          { status: 400 }
        );
      }

      // Silent honeypot drop for automated spam
      if (sanitize(payload._gotcha, 100)) {
        return Response.json({ ok: true, filtered: true }, { status: 200 });
      }

      const name = sanitize(payload.name, 140);
      const phone = sanitize(payload.phone, 80);
      const company = sanitize(payload.company, 160);
      const email = sanitize(payload.email, 160);
      const employees = sanitize(payload.employees, 80);
      const segment = sanitize(payload.segment, 160);
      const bottleneck = sanitize(payload.bottleneck, 2000);
      const locale = sanitize(payload.locale, 12) || 'en';

      if (!name || !phone || !company) {
        return Response.json(
          {
            ok: false,
            error: 'Missing required fields: name, phone, company',
          },
          { status: 400 }
        );
      }

      if (!env.RESEND_API_KEY) {
        return Response.json(
          {
            ok: false,
            fallback: true,
            code: 'RESEND_NOT_CONFIGURED',
          },
          { status: 503 }
        );
      }

      const toEmail = sanitize(env.DIAGNOSTIC_TO_EMAIL, 160) || DEFAULT_TO_EMAIL;
      const fromEmail = sanitize(env.RESEND_FROM_EMAIL, 200) || DEFAULT_FROM_EMAIL;
      const replyTo = email && isValidEmail(email) ? email : undefined;

      const subject = `[XPND · ${locale.toUpperCase()}] Diagnostic Request — ${company}`;
      const textBody = [
        `New Diagnostic Request (${locale.toUpperCase()})`,
        '========================================',
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Company: ${company}`,
        `Email: ${email || 'Not provided'}`,
        `Team Size: ${employees || 'Not provided'}`,
        `Industry: ${segment || 'Not provided'}`,
        '',
        'Main Bottleneck:',
        bottleneck || 'Not provided',
      ].join('\n');

      const htmlBody = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; color: #1A1817; background: #F9F8F6; padding: 24px;">
          <div style="max-width: 560px; margin: 0 auto; background: #FFFFFF; border: 1px solid #DFDDDA; border-radius: 16px; padding: 24px;">
            <p style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #5E4B43; font-weight: 700; margin: 0 0 8px;">XPND Diagnostic Intake · ${escapeHtml(locale.toUpperCase())}</p>
            <h2 style="margin: 0 0 16px; font-size: 20px; color: #1A1817;">${escapeHtml(company)} — ${escapeHtml(name)}</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #5C5A58; width: 140px;">Phone / WhatsApp</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(phone)}</td></tr>
              <tr><td style="padding: 8px 0; color: #5C5A58; border-top: 1px solid #F3EFEA;">Work Email</td><td style="padding: 8px 0; border-top: 1px solid #F3EFEA;">${escapeHtml(email || 'Not provided')}</td></tr>
              <tr><td style="padding: 8px 0; color: #5C5A58; border-top: 1px solid #F3EFEA;">Team Size</td><td style="padding: 8px 0; border-top: 1px solid #F3EFEA;">${escapeHtml(employees || 'Not provided')}</td></tr>
              <tr><td style="padding: 8px 0; color: #5C5A58; border-top: 1px solid #F3EFEA;">Industry</td><td style="padding: 8px 0; border-top: 1px solid #F3EFEA;">${escapeHtml(segment || 'Not provided')}</td></tr>
            </table>
            <div style="margin-top: 16px; padding: 14px; background: #F3EFEA; border-radius: 12px; font-size: 14px; line-height: 1.5;">
              <strong style="display: block; font-size: 11px; text-transform: uppercase; color: #5E4B43; margin-bottom: 6px;">Operational Bottleneck</strong>
              ${escapeHtml(bottleneck || 'Not provided').replace(/\n/g, '<br />')}
            </div>
          </div>
        </div>
      `;

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject,
          text: textBody,
          html: htmlBody,
          ...(replyTo ? { reply_to: replyTo } : {}),
        }),
      });

      if (!resendRes.ok) {
        return Response.json(
          {
            ok: false,
            fallback: true,
            code: 'UPSTREAM_DELIVERY_FAILED',
          },
          { status: 502 }
        );
      }

      const resendJson = (await resendRes.json().catch(() => ({}))) as { id?: string };
      return Response.json(
        {
          ok: true,
          id: resendJson.id || 'dispatched',
        },
        { status: 200 }
      );
    }

    return env.ASSETS.fetch(request);
  },
};
