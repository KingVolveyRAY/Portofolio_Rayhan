import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getContactSettings } from '@/lib/contact-settings';

export const runtime = 'nodejs';

const purposes: Readonly<Record<string, string>> = {
  internship: 'Magang / Internship',
  freelance: 'Proyek freelance / Freelance project',
  training: 'Workshop',
  other: 'Kolaborasi / Collaboration',
};

export async function POST(request: Request) {
  const text = await request.text();
  if (text.length > 8_000) return NextResponse.json({ delivered: false }, { status: 413 });

  let body: unknown;
  try { body = JSON.parse(text); } catch { return NextResponse.json({ delivered: false }, { status: 400 }); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return NextResponse.json({ delivered: false }, { status: 400 });

  const fields = body as Record<string, unknown>;
  if (fields.botField) return NextResponse.json({ delivered: false }, { status: 422 });
  const name = typeof fields.name === 'string' ? fields.name.trim() : '';
  const from = typeof fields.email === 'string' ? fields.email.trim() : '';
  const message = typeof fields.message === 'string' ? fields.message.trim() : '';
  const purpose = typeof fields.purpose === 'string' && Object.hasOwn(purposes, fields.purpose) ? purposes[fields.purpose] : '';
  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name) || from.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from) || !purpose || message.length < 10 || message.length > 4000) {
    return NextResponse.json({ delivered: false }, { status: 400 });
  }

  const { email, smtp } = getContactSettings();
  if (!smtp) return NextResponse.json({ delivered: false, email }, { status: 503 });

  try {
    const transport = nodemailer.createTransport({ ...smtp, connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 8000 });
    const result = await transport.sendMail({
      from: { name: 'Portfolio Rayhan', address: smtp.auth.user },
      to: email,
      replyTo: { name, address: from },
      subject: '[Portfolio] ' + purpose,
      text: 'From: ' + name + ' (' + from + ')\n\n' + message,
    });

    if (!result.accepted.length || result.rejected.length) {
      return NextResponse.json({ delivered: false, email }, { status: 502 });
    }
    return NextResponse.json({ delivered: true });
  } catch {
    return NextResponse.json({ delivered: false, email }, { status: 502 });
  }
}
