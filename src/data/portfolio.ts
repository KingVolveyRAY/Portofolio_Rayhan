import { skillGroups } from '@/data/skills';
import type { Language } from '@/types';

export const languages = ['id', 'en'] as const;
export const isLanguage = (value: string): value is Language => value === 'id' || value === 'en';

export function localText(language: Language, id: string, en: string) {
  return language === 'id' ? id : en;
}

export const profile = {
  name: 'Muhammad Rayhan Ramadhan',
  handle: 'KingVolveyRAY',
  github: 'https://github.com/KingVolveyRAY',
  linkedin: 'https://www.linkedin.com/in/muhammad-rayhan-ramadan/',
  email: 'rayhanramadan402@gmail.com',
  location: 'Jakarta / Tangerang Selatan, Indonesia',
  school: 'UIN Syarif Hidayatullah Jakarta',
  photo: '/images/rayhan.webp',
  description: {
    id: 'Saya membangun aplikasi web dan sistem IoT yang menghubungkan perangkat fisik dengan pengalaman digital.',
    en: 'I build web applications and IoT systems that connect physical devices to digital experiences.',
  },
};

export const navigation = [
  { id: 'home', label: { id: 'Beranda', en: 'Home' } },
  { id: 'about', label: { id: 'Tentang', en: 'About' } },
  { id: 'projects', label: { id: 'Proyek', en: 'Projects' } },
  { id: 'skills', label: { id: 'Keahlian', en: 'Skills' } },
  { id: 'experience', label: { id: 'Pengalaman', en: 'Experience' } },
  { id: 'certifications', label: { id: 'Sertifikasi', en: 'Certifications' } },
  { id: 'contact', label: { id: 'Kontak', en: 'Contact' } },
] as const;

export const ecosystem = [
  { id: 'frontend', label: { id: 'Frontend', en: 'Frontend' }, items: ['React', 'Next.js', 'Tailwind CSS', 'HTML5 Canvas'] },
  { id: 'backend', label: { id: 'Backend', en: 'Backend' }, items: ['Node.js', 'Express', 'NestJS', 'Prisma', 'REST APIs'] },
  { id: 'languages', label: { id: 'Bahasa pemrograman', en: 'Programming languages' }, items: ['TypeScript', 'JavaScript', 'C / C++', 'SQL'] },
  { id: 'database', label: { id: 'Basis data', en: 'Databases' }, items: ['PostgreSQL', 'MySQL', 'Supabase', 'SQLite'] },
  { id: 'iot', label: { id: 'IoT & Sistem Tertanam', en: 'IoT & Embedded' }, items: ['ESP32', 'Arduino', 'MQTT', 'WebSockets', 'ESP32-CAM'] },
  { id: 'robotics', label: { id: 'Robotika', en: 'Robotics' }, items: ['Motor Drivers', 'Encoders', 'Sensor Integration', 'Circuit Prototyping'] },
  { id: 'tools', label: { id: 'Desain & Alat Pengembangan', en: 'Design & Development Tools' }, items: ['Git', 'GitHub', 'Postman', 'Docker', 'Arduino IDE', 'GSAP'] },
] as const;

export const skillNotes: Record<string, { id: string; en: string }> = {
  frontend: skillGroups.find((item) => item.id === 'frontend')!.description,
  backend: skillGroups.find((item) => item.id === 'backend')!.description,
  database: skillGroups.find((item) => item.id === 'database')!.description,
  iot: skillGroups.find((item) => item.id === 'iot-embedded')!.description,
  robotics: { id: 'Integrasi sensor dan aktuator pada prototipe robotika.', en: 'Sensor and actuator integration in robotics prototypes.' },
  languages: { id: 'Bahasa untuk web, mikrokontroler, dan pengolahan data.', en: 'Languages for the web, microcontrollers, and data.' },
  tools: { id: 'Perangkat untuk membuat prototipe, menguji API, dan berkolaborasi pada kode.', en: 'Tools for prototyping, testing APIs, and collaborating on code.' },
};
