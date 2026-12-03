import { profile } from '@/data/portfolio';

type Copy = { id: string; en: string };
export type ProjectCategory = 'web' | 'iot' | 'robotics';
export type ProjectVisual = 'kelola' | 'robolab' | 'portfolio' | 'vegiwash' | 'pawsense' | 'garden';

interface ProjectMedia {
  src: string;
  type: 'screenshot' | 'illustration';
  alt: Copy;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  repo: string;
  revision: string;
  category: ProjectCategory;
  visual: ProjectVisual;
  summary: Copy;
  problem: Copy;
  solution: Copy;
  features: Copy[];
  stack: string[];
  architecture: string[];
  challenge: Copy;
  status: Copy;
  accessRequired?: boolean;
  cover?: ProjectMedia;
  detailCover?: ProjectMedia;
}

const copy = (id: string, en: string): Copy => ({ id, en });

export const categories: Record<ProjectCategory, Copy> = {
  web: copy('Aplikasi Web', 'Web Applications'),
  iot: copy('Sistem IoT', 'IoT Systems'),
  robotics: copy('Robotika', 'Robotics'),
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'kelola-umkm',
    title: 'Kelola',
    repo: 'umkm-management-tools',
    revision: '5d66c92cbd4ceaf954b73582c3b61bc64dda527f',
    category: 'web',
    visual: 'kelola',
    summary: copy('Dashboard operasional dan kasir untuk pemilik usaha dengan beberapa outlet.', 'An operations dashboard and point of sale for businesses with multiple outlets.'),
    problem: copy('Pemilik usaha perlu melihat penjualan, inventaris, dan kehadiran karyawan di beberapa outlet dalam satu ruang kerja.', 'Business owners need a single workspace for sales, inventory, and staff attendance across outlets.'),
    solution: copy('Kelola memisahkan ruang kerja pemilik dan karyawan. Pemilik berpindah antar-outlet, sedangkan karyawan menggunakan kasir dan absensi untuk outlet mereka.', 'Kelola separates owner and employee workspaces. Owners switch between outlets, while employees use the point of sale and attendance tools for their own outlet.'),
    features: [
      copy('Ringkasan penjualan, target pendapatan, laporan laba rugi, dan ekspor laporan', 'Sales summaries, revenue targets, profit and loss, and report exports'),
      copy('Kasir dengan struk cetak serta pilihan QRIS statis atau integrasi Midtrans', 'Point of sale with printable receipts and static QRIS or Midtrans integration'),
      copy('Katalog produk, harga pokok produksi, promo, dan kehadiran per outlet', 'Product catalog, cost of goods, promotions, and attendance per outlet'),
    ],
    stack: ['React', 'Vite', 'Express', 'SQLite', 'PostgreSQL', 'GSAP'],
    architecture: ['React + Vite', 'Express / Vercel Functions', 'SQLite / Neon PostgreSQL'],
    challenge: copy('Data historis perlu tetap terhubung ketika outlet pertama dibuat. Dokumentasi juga menjelaskan verifikasi notifikasi pembayaran di server sebelum status kasir diperbarui.', 'Historical data needs to stay attached when the first outlet is created. The documentation also describes server-side payment notification verification before the point of sale updates.'),
    status: copy('Kode dan panduan deploy Vercel tersedia di repositori. Pratinjau menampilkan data contoh pada instalasi lokal.', 'The repository contains the source code and a Vercel deployment guide. The preview shows sample data in a local installation.'),
    cover: { src: '/images/projects/kelola.webp', type: 'screenshot', alt: copy('Dashboard Kelola pada instalasi lokal dengan outlet contoh', 'Kelola dashboard in a local installation with a sample outlet') },
  },
  {
    slug: 'robolab-inventory',
    title: 'RoboLab',
    repo: 'Robotic-inventory-club',
    revision: 'c3225829bdd9de76afd4209191cc759723f7053e',
    category: 'robotics',
    visual: 'robolab',
    summary: copy('Sistem inventaris dan peminjaman alat untuk klub robotik Mandala.', 'An equipment inventory and borrowing system for Mandala’s robotics club.'),
    problem: copy('Anggota perlu mengetahui alat yang siap dipinjam, sementara pengurus perlu mengelola stok, persetujuan, dan kondisi alat yang dikembalikan.', 'Members need to see which equipment is available, while organizers need to track stock, approvals, and the condition of returned items.'),
    solution: copy('RoboLab menyatukan katalog peralatan, pengajuan, serah terima, dan pengembalian di satu aplikasi dengan peran anggota dan pengurus.', 'RoboLab brings equipment browsing, requests, handoffs, and returns into a single app with member and organizer roles.'),
    features: [
      copy('Katalog stok, pengajuan alat, dan kit proyek dengan stok yang sama', 'Stock catalog, equipment requests, and project kits that share the same inventory'),
      copy('Persetujuan, pengambilan dan pengembalian dengan daftar periksa kondisi', 'Approvals, pickup, and returns with condition checklists'),
      copy('Label QR inventaris, antrean servis, dan agenda klub', 'Inventory QR labels, repair queues, and club schedules'),
    ],
    stack: ['Node.js', 'Express', 'EJS', 'SQLite', 'PostgreSQL'],
    architecture: ['EJS catalog + panels', 'Express borrowing workflow', 'SQLite / PostgreSQL'],
    challenge: copy('Persetujuan perlu langsung menahan stok. Unit yang dikembalikan dalam kondisi rusak tetap ditahan sampai pengurus menandainya selesai diservis.', 'Approvals immediately reserve stock. Returned equipment that needs repairs stays unavailable until an organizer clears it for use.'),
    status: copy('Repositori menyediakan mode demo lokal, pengujian alur peminjaman, dan panduan produksi.', 'The repository includes a local demo mode, tests for the borrowing workflow, and production setup instructions.'),
    cover: { src: '/images/projects/robolab.webp', type: 'screenshot', alt: copy('Katalog RoboLab pada mode demo lokal', 'RoboLab catalog in local demo mode') },
  },
  {
    slug: 'portfolio-rayhan',
    title: 'Rayhan Portfolio',
    repo: 'Portofolio_Rayhan',
    revision: '5a4ba4e24b002f3fb23c12edd7e8ffbff05a2918',
    category: 'web',
    visual: 'portfolio',
    summary: copy('Portofolio dwibahasa yang mendokumentasikan proyek, proses rekayasa, dan pengalaman.', 'A bilingual portfolio documenting projects, engineering processes, and experience.'),
    problem: copy('Proyek web, robotika, dan sistem tertanam membutuhkan satu tempat untuk menjelaskan konteks, rancangan, dan hasilnya.', 'Work in web development, robotics, and embedded systems needs one place to explain its context, design, and outcomes.'),
    solution: copy('Portofolio mengumpulkan studi kasus, CV siap cetak, profil, dan informasi kontak dalam rute berbahasa Indonesia dan Inggris.', 'The portfolio brings case studies, a printable résumé, a profile, and contact information together in Indonesian and English routes.'),
    features: [
      copy('Konten dwibahasa dengan halaman proyek terpisah', 'Bilingual content with dedicated project pages'),
      copy('CV siap cetak serta tema gelap dan terang', 'Printable résumé and dark and light themes'),
      copy('Konten berbasis kode tanpa database portofolio', 'Code-managed content without a portfolio database'),
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    architecture: ['Typed content', 'Next.js App Router', 'Vercel'],
    challenge: copy('Struktur rute dan isi proyek perlu konsisten di kedua bahasa, termasuk metadata untuk mesin pencari dan tautan lama.', 'Routes and project content need to stay consistent across both languages, including search metadata and existing links.'),
    status: copy('Portofolio versi sebelumnya pernah dideploy ke Vercel. Gambar memperlihatkan versi terdahulu.', 'The previous portfolio was deployed on Vercel. The image shows an earlier release.'),
    cover: { src: '/images/projects/portfolio.webp', type: 'screenshot', alt: copy('Tangkapan layar versi terdahulu portofolio Rayhan', 'Screenshot of an earlier release of Rayhan’s portfolio') },
  },
  {
    slug: 'vegiwash',
    title: 'VegiWash',
    repo: 'VegiWash',
    revision: 'ec26cd128a42e0377ffb684f07aad50a45ea3c9d',
    category: 'iot',
    visual: 'vegiwash',
    summary: copy('Pemantauan kualitas air dan kendali alur pencucian sayuran.', 'Water-quality monitoring and wash-cycle controls for vegetable washing.'),
    problem: copy('Operator membutuhkan pandangan yang sama untuk mengawasi kualitas air dan progres siklus pencucian.', 'Operators need a shared view of water quality and the progress of a washing cycle.'),
    solution: copy('Dashboard React menampilkan telemetri dan sesi pencucian. API FastAPI menerima pembacaan sensor dan menangani kontrol, tahapan, dan riwayat sesi.', 'A React dashboard shows telemetry and washing sessions. The FastAPI backend ingests sensor readings and manages controls, stages, and session history.'),
    features: [
      copy('Pemantauan pH dan kekeruhan dengan konfigurasi ambang', 'pH and turbidity monitoring with configurable thresholds'),
      copy('Tahapan pencucian, kontrol perangkat, dan riwayat sesi', 'Wash stages, device controls, and session history'),
      copy('Simulator untuk menguji alur saat perangkat tidak terhubung', 'A simulator for exercising the workflow without a device connected'),
    ],
    stack: ['React', 'JavaScript', 'Python', 'FastAPI', 'MongoDB'],
    architecture: ['Sensor / simulator', 'FastAPI + MongoDB', 'React dashboard'],
    challenge: copy('Data sensor dan status tahapan harus tetap sinkron. Backend menghentikan mesin ketika kekeruhan melewati ambang yang dikonfigurasi.', 'Sensor readings and cycle state must remain synchronized. The backend stops the machine when turbidity exceeds the configured threshold.'),
    status: copy('Kode dashboard, backend, dan pengujian alur tersedia di repositori.', 'Dashboard code, backend code, and workflow tests are available in the repository.'),
  },
  {
    slug: 'pawsense-cat-feeder',
    title: 'PawSense',
    repo: 'web-smart-cat-feeder',
    revision: 'b671284fa917239b749deb40681c58ac01b0762e',
    category: 'iot',
    visual: 'pawsense',
    summary: copy('Dashboard IoT untuk perangkat pemberi pakan dan air kucing.', 'An IoT dashboard for a connected cat feeder and waterer.'),
    problem: copy('Pengguna perlu melihat status perangkat, mengatur jadwal harian, dan membedakan perintah yang diminta dari tindakan yang sudah dikonfirmasi perangkat.', 'Users need to monitor the device, manage daily schedules, and distinguish requested commands from actions the device has confirmed.'),
    solution: copy('PawSense menghubungkan dashboard Next.js dengan perangkat melalui API HTTPS atau jembatan MQTT, dengan penyimpanan PostgreSQL untuk mode live.', 'PawSense connects a Next.js dashboard to its device over HTTPS or an MQTT bridge, with PostgreSQL storage in live mode.'),
    features: [
      copy('Berat pakan, volume air, status pompa, dan kondisi perangkat', 'Food weight, water volume, pump status, and device state'),
      copy('Jadwal harian WIB serta perintah pakan dan pompa', 'Daily schedules in Jakarta time and feeding and pump commands'),
      copy('Snapshot ESP32-CAM dan grafik konsumsi 7 atau 14 hari', 'ESP32-CAM snapshots and 7- or 14-day consumption charts'),
    ],
    stack: ['Next.js', 'TypeScript', 'ESP32', 'MQTT', 'PostgreSQL', 'Chart.js'],
    architecture: ['ESP32 + sensors', 'HTTPS / MQTT bridge', 'PostgreSQL + dashboard'],
    challenge: copy('Telemetri lama perlu diabaikan, event tidak boleh dihitung dua kali, dan mode simulasi perlu tetap terpisah dari kendali perangkat nyata.', 'Stale telemetry must be ignored, events must be deduplicated, and simulation must stay separate from real device control.'),
    status: copy('Mode demo tersedia di checkout proyek. Mode live membutuhkan perangkat dan konfigurasi deployment tersendiri.', 'The project checkout has a demo mode. Live mode requires separate deployment configuration and a device.'),
    accessRequired: true,
    detailCover: {
      src: '/images/projects/pawsense-dashboard.webp',
      type: 'screenshot',
      alt: copy('Dashboard PawSense dalam mode demo lokal', 'PawSense dashboard in local demo mode'),
    },
    cover: { src: '/images/projects/pawsense.webp', type: 'illustration', alt: copy('Ilustrasi perangkat pemberi pakan PawSense dari repositori proyek', 'PawSense feeder illustration from the project repository') },
  },
  {
    slug: 'smart-monitoring-garden',
    title: 'Smart Monitoring Garden',
    repo: 'Smart-Monitoring-Garden',
    revision: '394c5218ed7382f377652948e2f0f10f56719e13',
    category: 'iot',
    visual: 'garden',
    summary: copy('Aplikasi Android untuk kondisi kebun, telemetri, dan riwayat pengukuran.', 'An Android app for garden conditions, telemetry, and measurement history.'),
    problem: copy('Pemantauan kebun membutuhkan pembacaan sensor terkini serta riwayat untuk melihat perubahan kondisi.', 'Garden monitoring needs current sensor readings and a history for spotting changes over time.'),
    solution: copy('Aplikasi Kotlin menampilkan data dari Firebase Realtime Database atau mode simulasi, lalu menyimpan riwayat lokal dengan Room.', 'The Kotlin app displays readings from Firebase Realtime Database or a simulation mode, then stores local history with Room.'),
    features: [
      copy('Dashboard suhu dan kelembapan dengan indikator kondisi', 'Temperature and moisture dashboard with status indicators'),
      copy('Riwayat lokal, grafik, dan peringatan ambang', 'Local history, charts, and threshold alerts'),
      copy('Rekomendasi opsional dari Gemini untuk konteks budidaya', 'Optional Gemini recommendations for cultivation context'),
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Room', 'Gemini'],
    architecture: ['Telemetry / simulation', 'Firebase + Room', 'Jetpack Compose'],
    challenge: copy('Repository data menggabungkan koneksi live dan mode simulasi sekaligus mencatat riwayat tanpa mengikat dashboard ke salah satu sumber.', 'The data repository combines live and simulated input and logs history without coupling the dashboard to either source.'),
    status: copy('Kode aplikasi Android tersedia di repositori. Demo web publik belum terverifikasi.', 'The repository contains Android app code. A public web demo has yet to be verified.'),
    accessRequired: true,
  },
];

export const projectRepository = (project: FeaturedProject) => profile.github + '/' + project.repo;
export const projectPath = (language: 'id' | 'en', slug?: string) =>
  '/' + language + (language === 'id' ? '/proyek' : '/projects') + (slug ? '/' + slug : '');
