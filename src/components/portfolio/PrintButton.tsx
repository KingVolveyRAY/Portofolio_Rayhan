'use client';

import { Printer } from 'lucide-react';

export function PrintButton({ label }: { label: string }) {
  return <button className="button button-primary" type="button" onClick={() => window.print()}><Printer size={17} aria-hidden="true" />{label}</button>;
}
