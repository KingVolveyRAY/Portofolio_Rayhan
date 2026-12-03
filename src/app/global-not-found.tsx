import Link from 'next/link';
import { portfolioFonts } from './fonts';
import './portfolio.css';

export default function GlobalNotFound() {
  return (
    <html lang="id" data-theme="dark" className={portfolioFonts}>
      <body>
        <main className="container subpage missing-page">
          <p className="eyebrow">404</p>
          <h1>Halaman tidak ditemukan.</h1>
          <Link className="button button-primary" href="/id">Kembali ke beranda</Link>
          <Link className="button button-secondary" href="/en">English homepage</Link>
        </main>
      </body>
    </html>
  );
}
