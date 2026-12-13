import type { LocalizedString } from '@/types';

interface Certification {
  title: string;
  issuer: string;
  topic: LocalizedString;
  issued: string;
  expires?: string;
  credentialUrl?: string;
}

// Titles and dates are from the LinkedIn credential list provided by Rayhan.
export const certifications: Certification[] = [
  {
    title: 'Python Programming with Red Hat (AD141 - RHA) - Ver. 9.0',
    issuer: 'Red Hat',
    topic: { id: 'Python', en: 'Python' },
    issued: '2026-05',
  },
  {
    title: 'Red Hat System Administration II (RH134 - RHA) - Ver. 10',
    issuer: 'Red Hat',
    topic: { id: 'Linux & Ansible', en: 'Linux & Ansible' },
    issued: '2026-03',
    credentialUrl: 'https://www.credly.com/badges/558ee4da-6546-46f1-9180-9fb0d2f0a643/public_url',
  },
  {
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco',
    topic: { id: 'Jaringan', en: 'Networking' },
    issued: '2026-01',
    credentialUrl: 'https://www.credly.com/badges/62f124d3-3aa3-48db-85a5-7f40170e260d/public_url',
  },
  {
    title: 'HCIA-AI V4.0 Course',
    issuer: 'Huawei',
    topic: { id: 'Kecerdasan buatan', en: 'Artificial intelligence' },
    issued: '2026-11',
  },
  {
    title: 'Development and Basic Concepts of Cloud Computing',
    issuer: 'Huawei',
    topic: { id: 'Komputasi cloud', en: 'Cloud computing' },
    issued: '2025-11',
  },
  {
    title: 'Operating System Basics and Practice A Hands-on Approach with openEuler',
    issuer: 'Huawei',
    topic: { id: 'Sistem operasi', en: 'Operating systems' },
    issued: '2026-06',
  },
  {
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    topic: { id: 'Dasar AI', en: 'AI fundamentals' },
    issued: '2025-11',
    expires: '2028-11',
    credentialUrl: 'https://www.dicoding.com/certificates/2VX35V653PYQ',
  },
];
