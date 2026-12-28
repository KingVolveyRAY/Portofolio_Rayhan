'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { localText, navigation } from '@/data/portfolio';
import type { Language } from '@/types';
import { Monogram } from './Primitives';

export function SiteHeader({ language }: { language: Language }) {
  const path = usePathname();
  const home = '/' + language;
  const onHome = path === home;
  const alternate = language === 'id' ? 'en' : 'id';
  const alternatePath = '/' + alternate + path.slice(home.length);
  const [active, setActive] = useState<string>('home');
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === path;
  const progress = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const syncIndicator = useCallback((targetId: string | null) => {
    const nav = navRef.current;
    const bar = indicatorRef.current;
    if (!nav || !bar) return;
    if (!targetId) {
      bar.style.opacity = '0';
      return;
    }
    const link = nav.querySelector<HTMLAnchorElement>(`a[data-nav-id="${targetId}"]`);
    if (!link) {
      bar.style.opacity = '0';
      return;
    }
    const x = link.offsetLeft + 3;
    const w = Math.max(0, link.offsetWidth - 6);
    bar.style.opacity = '1';
    bar.style.transform = `translate3d(${x}px, 0, 0) scaleX(${w})`;
  }, []);

  useEffect(() => {
    syncIndicator(hovered ?? (onHome ? active : null));
  }, [active, hovered, onHome, language, syncIndicator]);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const distance = Math.max(0, window.scrollY);
      progress.current?.style.setProperty('--scroll-progress', String(max > 0 ? Math.min(1, distance / max) : 0));
      setScrolled(distance > 24);
      let current = 'home';
      if (!onHome) return;
      if (distance > 5) {
        for (const { id } of navigation) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= Math.min(260, window.innerHeight * 0.36)) current = id;
        }
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function onResize() {
      schedule();
      syncIndicator(onHome ? active : null);
    }
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', schedule);
    window.addEventListener('load', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', schedule);
      window.removeEventListener('load', schedule);
    };
  }, [onHome, path, active, syncIndicator]);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuPath(null);
        menuButton.current?.focus();
      }
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = theme;
    setSpinning(true);
    window.setTimeout(() => setSpinning(false), 380);
    try { localStorage.setItem('rayhan_portfolio_theme', theme); } catch {}
  }

  const themeLabel = localText(language, 'Ganti tema warna', 'Toggle color theme');
  return (
    <>
      <a className="skip-link" href="#main-content">{localText(language, 'Ke konten utama', 'Skip to content')}</a>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <header className="site-header" data-scrolled={scrolled}>
        <div className="nav-shell">
          <Link href={home + '#home'} className="brand" aria-label={localText(language, 'Rayhan, beranda', 'Rayhan, home')} onClick={() => setMenuPath(null)}>
            <Monogram /><span>rayhan<span className="brand-dot">.</span></span>
          </Link>
          <nav
            ref={navRef}
            className="desktop-nav"
            aria-label={localText(language, 'Navigasi utama', 'Main navigation')}
            onMouseLeave={() => setHovered(null)}
          >
            <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
            {navigation.map(({ id, label }) => (
              <Link
                key={id}
                data-nav-id={id}
                href={home + '#' + id}
                aria-current={onHome && active === id ? 'location' : undefined}
                onMouseEnter={() => setHovered(id)}
                onFocus={() => setHovered(id)}
                onBlur={() => setHovered(null)}
              >
                {label[language]}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Link className="locale-button" hrefLang={alternate} href={alternatePath} aria-label={alternate === 'en' ? 'Read in English' : 'Baca dalam bahasa Indonesia'}>
              {alternate.toUpperCase()}
            </Link>
            <button
              className="icon-button theme-button"
              data-spinning={spinning}
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
            >
              <Sun className="theme-sun" aria-hidden="true" size={18} /><Moon className="theme-moon" aria-hidden="true" size={18} />
            </button>
            <Link className="nav-cv" href={home + '/cv'}>CV <ArrowUpRight aria-hidden="true" size={13} /></Link>
            <button
              ref={menuButton} className="icon-button menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation"
              onClick={() => setMenuPath(menuOpen ? null : path)}
              aria-label={menuOpen ? localText(language, 'Tutup menu', 'Close menu') : localText(language, 'Buka menu', 'Open menu')}
            >
              {menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
            </button>
          </div>
        </div>
        <nav id="mobile-navigation" className="mobile-nav" aria-label={localText(language, 'Navigasi seluler', 'Mobile navigation')} hidden={!menuOpen}>
          {navigation.map(({ id, label }) => (
            <Link onClick={() => setMenuPath(null)} key={id} href={home + '#' + id} aria-current={onHome && active === id ? 'location' : undefined}>
              {label[language]}<ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
          <Link onClick={() => setMenuPath(null)} href={home + '/cv'}>CV<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </nav>
      </header>
    </>
  );
}
