import 'server-only';

import { profile } from '@/data/portfolio';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getContactSettings() {
  const target = (process.env.CONTACT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL)?.trim();
  const email = target && EMAIL.test(target) ? target : profile.email;
  const user = (process.env.SMTP_USER || process.env.GMAIL_USER)?.trim();
  const password = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const smtp = user && password && Number.isInteger(port) && port > 0 && port <= 65535
    ? { host, port, secure: port === 465, requireTLS: true, auth: { user, pass: password } }
    : null;

  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9]/g, '') || '6285776418145';
  return { email, smtp, whatsapp: 'https://wa.me/' + phone };
}
