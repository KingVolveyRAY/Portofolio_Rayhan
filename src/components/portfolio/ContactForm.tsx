'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { localText } from '@/data/portfolio';
import type { Language } from '@/types';

type Result = 'idle' | 'pending' | 'delivered' | 'failed';

export function ContactForm({ language }: { language: Language }) {
  const [status, setStatus] = useState<Result>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('pending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(14_000),
      });
      const result = await response.json();
      if (!response.ok || result.delivered !== true) {
        setStatus('failed');
        return;
      }
      form.reset();
      setStatus('delivered');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <form className="contact-form surface" onSubmit={submit}>
      <label>{localText(language, 'Nama', 'Name')}<input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
      <label>{localText(language, 'Keperluan', 'Purpose')}
        <select name="purpose" required defaultValue="">
          <option value="" disabled>{localText(language, 'Pilih keperluan', 'Select a purpose')}</option>
          <option value="internship">{localText(language, 'Magang', 'Internship')}</option>
          <option value="freelance">{localText(language, 'Proyek freelance', 'Freelance project')}</option>
          <option value="training">{localText(language, 'Workshop', 'Workshop')}</option>
          <option value="other">{localText(language, 'Lainnya', 'Other')}</option>
        </select>
      </label>
      <label>{localText(language, 'Pesan', 'Message')}<textarea name="message" required minLength={10} maxLength={4000} rows={5} /></label>
      <input name="botField" type="text" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="button button-primary" type="submit" disabled={status === 'pending'}>
        {status === 'pending' ? localText(language, 'Mengirim…', 'Sending…') : localText(language, 'Kirim pesan', 'Send message')}<ArrowUpRight aria-hidden="true" size={17} />
      </button>
      <p className="form-feedback" aria-live="polite">
        {status === 'delivered' && localText(language, 'Pesan diterima oleh server email.', 'The mail server accepted your message.')}
        {status === 'failed' && localText(language, 'Pengiriman gagal. Coba lagi atau gunakan tautan email.', 'Delivery failed. Try again or use the email link.')}
      </p>
    </form>
  );
}
