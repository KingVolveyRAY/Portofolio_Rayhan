import Image from 'next/image';
import { Activity, Barcode, BriefcaseBusiness, Droplets, Gauge, Leaf, Package, ShoppingBag, Sprout, Thermometer } from 'lucide-react';
import type { FeaturedProject } from '@/data/featured-projects';
import { localText } from '@/data/portfolio';
import type { Language } from '@/types';

const mockups = {
  kelola: { icon: BriefcaseBusiness, metrics: [ShoppingBag, Gauge, Package], labels: ['Penjualan', 'Laba rugi', 'Produk'], interface: 'Kelola / Ringkasan' },
  robolab: { icon: Package, metrics: [Package, Barcode, ShoppingBag], labels: ['Katalog', 'Stok alat', 'Peminjaman'], interface: 'RoboLab / Katalog' },
  vegiwash: { icon: Droplets, metrics: [Droplets, Activity, Gauge], labels: ['pH air', 'Kekeruhan', 'Sesi cuci'], interface: 'VegiWash / WashOps' },
  garden: { icon: Leaf, metrics: [Thermometer, Droplets, Sprout], labels: ['Suhu', 'Kelembapan', 'Tanah'], interface: 'Smart Monitoring Garden' },
};

function InterfacePreview({ visual }: { visual: keyof typeof mockups }) {
  const spec = mockups[visual];
  const Icon = spec.icon;
  return (
    <div className={'mockup mockup-' + visual} aria-hidden="true">
      <header><Icon size={15} /><strong>{spec.interface}</strong><span /><i /><i /><i /></header>
      <div className="mockup-content">
        <div className="mockup-aside"><b /><b /><b /><b /><b /></div>
        <div className="mockup-body">
          <div className="mockup-metrics">
            {spec.metrics.map((MetricIcon, index) => (
              <div key={spec.labels[index]}><MetricIcon size={15} /><span>{spec.labels[index]}</span><i /></div>
            ))}
          </div>
          <div className="mockup-chart">
            <div className="mockup-lines">
              <span /><span /><span /><span /><span />
            </div>
            <div className="mockup-bars">
              {Array.from({ length: 10 }, (_, index) => <b key={index} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ project, language, large = false }: {
  project: FeaturedProject;
  language: Language;
  large?: boolean;
}) {
  const { cover, visual } = project;
  const label = cover?.type === 'screenshot'
    ? localText(language, 'Tangkapan layar proyek', 'Project screenshot')
    : cover
      ? localText(language, 'Ilustrasi proyek', 'Project illustration')
      : localText(language, 'Ilustrasi antarmuka', 'Interface illustration');

  return (
    <div className={'project-visual visual-' + visual + (large ? ' project-visual-large' : '')}>
      <div className="project-visual-design">
        {cover ? (
          <div className="project-cover-image">
            <Image src={cover.src} alt={cover.alt[language]} fill sizes={large ? '(max-width: 760px) 90vw, 920px' : '(max-width: 760px) 90vw, 560px'} />
          </div>
        ) : visual in mockups ? (
          <InterfacePreview visual={visual as keyof typeof mockups} />
        ) : null}
      </div>
      <span className="visual-credit">{label}</span>
    </div>
  );
}
