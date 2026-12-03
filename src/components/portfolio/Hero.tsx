import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import { localText, profile } from '@/data/portfolio';
import type { Language } from '@/types';
import { HeroScene } from './HeroScene';

export function Hero({ language }: { language: Language }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-label hero-enter"><span /> {localText(language, 'FULL STACK · IoT · ROBOTIKA', 'FULL STACK · IoT · ROBOTICS')}</p>
            <p className="hero-intro hero-enter">{localText(language, 'Halo, saya', 'Hello, I’m')}</p>
            <h1 id="hero-title" aria-label={profile.name} className="hero-title">
              <span className="hero-title-line"><span>Muhammad</span></span>{' '}
              <span className="hero-title-line"><span>Rayhan <span className="hero-accent">Ramadhan</span></span></span>
            </h1>
            <p className="hero-summary hero-enter">{profile.description[language]}</p>
            <div className="hero-actions hero-enter">
              <a href="#projects" className="button button-primary" data-magnet>{localText(language, 'Lihat proyek', 'Explore projects')}<ArrowRight aria-hidden="true" size={18} /></a>
              <a href="#contact" className="button button-secondary" data-magnet>{localText(language, 'Hubungi saya', 'Get in touch')}</a>
            </div>
            <div className="hero-social hero-enter">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            </div>
          </div>
          <div className="hero-visual">
            <HeroScene progressLabel={localText(language, 'Memuat ilustrasi', 'Loading illustration')} />
            <div className="hero-visual-caption" aria-hidden="true">
              <span><i /> {localText(language, 'PERANGKAT FISIK', 'PHYSICAL DEVICES')}</span><span className="visual-connector" /><span>{localText(language, 'SISTEM DIGITAL', 'DIGITAL SYSTEMS')}</span>
            </div>
          </div>
        </div>
        <div className="hero-meta">
          <a href="#about" className="hero-scroll"><span><ArrowDown size={16} aria-hidden="true" /></span>{localText(language, 'JELAJAHI PORTOFOLIO', 'EXPLORE PORTFOLIO')}</a>
          <span className="hero-location"><MapPin size={14} aria-hidden="true" /> Jakarta, Indonesia</span>
        </div>
      </div>
    </section>
  );
}
