interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetsBinding;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  DIAGNOSTIC_TO_EMAIL?: string;
}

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
        },
        {
          headers: { 'Cache-Control': 'no-store' },
        }
      );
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
