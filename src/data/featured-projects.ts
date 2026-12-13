import { profile } from '@/data/portfolio';

type Copy = { id: string; en: string };
export type ProjectCategory = 'web' | 'mobile' | 'iot' | 'robotics';
export type ProjectVisual = 'kost' | 'sakuku' | 'woodguard' | 'kelola' | 'robolab' | 'portfolio' | 'vegiwash' | 'pawsense' | 'garden';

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
  demoUrl?: string;
  accessRequired?: boolean;
  cover?: ProjectMedia;
  detailCover?: ProjectMedia;
}

const copy = (id: string, en: string): Copy => ({ id, en });

export const categories: Record<ProjectCategory, Copy> = {
  web: copy('Aplikasi Web', 'Web Applications'),
  mobile: copy('Aplikasi Seluler', 'Mobile Applications'),
  iot: copy('Sistem IoT', 'IoT Systems'),
  robotics: copy('Robotika', 'Robotics'),
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'kost-isnina',
    title: 'Dashboard Kost Isnina',
    repo: 'Dashboard-Kost-Isnina',
    revision: '8682b60ca80db290b2b463b006458cdfb2392c91',
    category: 'web',
    visual: 'kost',
    demoUrl: 'https://dashboard-kost-isnina.vercel.app/',
    summary: copy('Dasbor pengelolaan hunian, okupansi kamar, dan laporan fasilitas Kost Isnina.', 'A management dashboard for room occupancy and facility reports at Kost Isnina.'),
    problem: copy('Pengelola perlu menyatukan data kamar, pengajuan sewa, dan laporan fasilitas sambil membatasi akses sesuai peran pengguna.', 'Managers need one place for room records, rental requests, and facility reports, with access scoped to each user role.'),
    solution: copy('Dasbor menghubungkan denah kamar, penempatan penghuni, dan tiket fasilitas dengan basis data bersama. Pendaftar dapat mengecek status pengajuan secara mandiri.', 'The dashboard combines room plans, resident assignments, and facility tickets in a shared database. Applicants can track their rental requests.'),
    features: [
      copy('Denah kamar, kapasitas, penempatan, mutasi, dan checkout', 'Room plans, capacity, assignments, transfers, and checkout'),
      copy('Pelaporan fasilitas dan WiFi per zona, lengkap dengan status tindak lanjut', 'Facility and Wi-Fi reporting by zone with status tracking'),
      copy('Formulir laporan melalui QR kamar serta pengajuan sewa dengan persetujuan pengelola', 'Room QR codes for filing reports and rental requests with manager approval'),
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'PostgreSQL', 'SQLite'],
    architecture: ['React + Vite', 'Express / Vercel API', 'SQLite / PostgreSQL'],
    challenge: copy('Riwayat penghuni dan laporan harus tetap konsisten saat beberapa perangkat memperbarui status. API menyimpan perubahan di dalam transaksi.', 'Resident records and tickets must stay consistent when multiple devices update status. The API stores changes in transactions.'),
    status: copy('Aplikasi tersedia di Vercel. Fitur operasional memakai akses pengelola atau penghuni.', 'The app is available on Vercel. Operations require manager or resident access.'),
    cover: { src: '/images/projects/kost-isnina.webp', type: 'illustration', alt: copy('Logo Dashboard Kost Isnina', 'Dashboard Kost Isnina logo') },
  },
  {
    slug: 'sakuku',
    title: 'SakuKu',
    repo: 'Sakuku',
    revision: 'a047f65d874f486ecedf12e6f446bbc1e5bb2cc7',
    category: 'mobile',
    visual: 'sakuku',
    demoUrl: 'https://kingvolveyray.github.io/Sakuku/',
    summary: copy('Aplikasi keuangan pribadi untuk mencatat transaksi, target tabungan, dan jadwal kerja secara lokal.', 'An offline-first personal finance app for transactions, savings goals, and work schedules.'),
    problem: copy('Mencatat transaksi rutin harus cepat dan tetap bisa dilakukan saat perangkat sedang offline.', 'Recording recurring transactions should be quick and work when the device is offline.'),
    solution: copy('SakuKu menyediakan template transaksi cepat pada aplikasi Android dan PWA. Data keuangan disimpan pada perangkat pengguna.', 'SakuKu offers quick transaction templates on Android and as a PWA. Financial data is stored locally on the device.'),
    features: [
      copy('Pemasukan, pengeluaran, dan template transaksi yang dapat diedit', 'Income, expenses, and editable transaction templates'),
      copy('Riwayat, dompet, target tabungan, dan kalender jadwal kerja', 'Transaction history, wallets, savings goals, and a work calendar'),
      copy('Aplikasi Android dan PWA yang dapat digunakan secara offline', 'Android app and PWA with offline support'),
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'JavaScript', 'IndexedDB', 'Service Worker'],
    architecture: ['Android / Web PWA', 'Transaksi dan jadwal', 'Room (SQLite) / IndexedDB'],
    challenge: copy('Pola pencatatan perlu tetap konsisten di Android dan web meskipun masing-masing memakai penyimpanan lokal yang berbeda.', 'The recording workflow needs to stay consistent across Android and web while using different local storage systems.'),
    status: copy('Repositori mendokumentasikan versi 3.0.0. PWA tersedia di GitHub Pages.', 'The repository documents version 3.0.0. The PWA is available on GitHub Pages.'),
    cover: { src: '/images/projects/sakuku.webp', type: 'illustration', alt: copy('Materi showcase SakuKu v3.0.0 dengan tampilan aplikasi seluler', 'SakuKu v3.0.0 showcase artwork with mobile app screens') },
  },
  {
    slug: 'robolab-inventory',
    title: 'RoboLab',
    repo: 'Robotic-inventory-club',
    revision: 'c3225829bdd9de76afd4209191cc759723f7053e',
    category: 'robotics',
    visual: 'robolab',
    demoUrl: 'https://web-peminjamanalat-mandala-r-git-5f1137-ryhns-projects-1a34c18a.vercel.app/',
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
    slug: 'pawsense-cat-feeder',
    title: 'PawSense',
    repo: 'web-smart-cat-feeder',
    revision: 'b6f2ce5af3dc0f9de305a4dbbd2a081dc0c3a4a8',
    category: 'iot',
    visual: 'pawsense',
    demoUrl: 'https://web-smart-cat-feeder.vercel.app/',
    summary: copy('Dashboard IoT untuk perangkat pemberi pakan dan air kucing.', 'An IoT dashboard for a connected cat feeder and waterer.'),
    problem: copy('Pengguna perlu melihat status perangkat, mengatur jadwal harian, dan membedakan perintah yang diminta dari tindakan yang sudah dikonfirmasi perangkat.', 'Users need to monitor the device, manage daily schedules, and distinguish requested commands from actions the device has confirmed.'),
    solution: copy('PawSense menghubungkan dashboard Next.js dengan perangkat melalui API HTTPS atau jembatan MQTT, dengan penyimpanan PostgreSQL untuk mode live.', 'PawSense connects a Next.js dashboard to its device over HTTPS or an MQTT bridge, with PostgreSQL storage in live mode.'),
    features: [
      copy('Berat pakan, volume air, status pompa, dan kondisi perangkat', 'Food weight, water volume, pump status, and device state'),
      copy('Jadwal harian WIB serta perintah pakan dan pompa', 'Daily schedules in Jakarta time and feeding and pump commands'),
      copy('Cuplikan kamera, catatan nafsu makan, dan grafik konsumsi 7 atau 14 hari', 'Camera previews, appetite logs, and 7- or 14-day consumption charts'),
    ],
    stack: ['Next.js', 'TypeScript', 'ESP32', 'MQTT', 'PostgreSQL', 'Chart.js'],
    architecture: ['ESP32 + sensors', 'HTTPS / MQTT bridge', 'PostgreSQL + dashboard'],
    challenge: copy('Telemetri lama perlu diabaikan, event tidak boleh dihitung dua kali, dan mode simulasi perlu tetap terpisah dari kendali perangkat nyata.', 'Stale telemetry must be ignored, events must be deduplicated, and simulation must stay separate from real device control.'),
    status: copy('Mode demo tersedia di checkout proyek. Mode live membutuhkan perangkat dan konfigurasi deployment tersendiri.', 'The project checkout has a demo mode. Live mode requires separate deployment configuration and a device.'),
    detailCover: {
      src: '/images/projects/pawsense-dashboard.webp',
      type: 'screenshot',
      alt: copy('Dashboard PawSense dalam mode demo lokal', 'PawSense dashboard in local demo mode'),
    },
    cover: { src: '/images/projects/pawsense.webp', type: 'illustration', alt: copy('Ilustrasi perangkat pemberi pakan PawSense dari repositori proyek', 'PawSense feeder illustration from the project repository') },
  },
  {
    slug: 'kelola-umkm',
    title: 'Kelola',
    repo: 'umkm-management-tools',
    revision: 'd9d7ae7b465ea18c15013eff39f587e81f0a85c0',
    category: 'web',
    visual: 'kelola',
    demoUrl: 'https://umkm-management-tools.vercel.app/',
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
    slug: 'woodguard',
    title: 'WoodGuard 2.0',
    repo: 'WoodGuard2.0',
    revision: 'eb5288abd855c7fdf34ca0d5df68ee0c0666082f',
    category: 'iot',
    visual: 'woodguard',
    summary: copy('Dasbor IoT untuk robot patroli tanaman, pemantauan sensor, dan pengendalian penyiraman.', 'An IoT dashboard for a plant patrol robot, sensor monitoring, and watering controls.'),
    problem: copy('Operator perlu melihat lokasi robot, kondisi tanaman, dan status penyiraman dari satu dasbor.', 'Operators need one dashboard for robot position, plant conditions, and watering status.'),
    solution: copy('WoodGuard menggabungkan telemetri ESP32 dan kamera dengan dasbor Next.js. Mode simulasi membantu menguji alur saat robot belum terhubung.', 'WoodGuard combines ESP32 telemetry and camera previews in a Next.js dashboard. Simulation mode supports testing while the robot is disconnected.'),
    features: [
      copy('Visualisasi rute patroli, kontrol misi, dan riwayat perjalanan', 'Patrol route visualization, mission controls, and mission history'),
      copy('Grafik suhu dan kelembapan, cuplikan kamera, dan galeri deteksi hama', 'Temperature and moisture charts, camera previews, and a pest detection gallery'),
      copy('Pengendalian penyiraman otomatis atau manual dengan interlock', 'Automatic or manual watering with interlocks'),
    ],
    stack: ['Next.js', 'TypeScript', 'ESP32', 'ESP32-CAM', 'PostgreSQL', 'Recharts'],
    architecture: ['ESP32 + ESP32-CAM', 'Next.js REST / SSE', 'Neon PostgreSQL'],
    challenge: copy('Dasbor perlu membedakan keadaan robot, penyiraman, dan mode simulasi agar operator dapat membaca status perangkat dengan jelas.', 'The dashboard needs to distinguish robot state, watering state, and simulation mode so operators can interpret device status.'),
    status: copy('Repositori memuat dasbor, simulator, dan panduan integrasi perangkat.', 'The repository contains the dashboard, a simulator, and device integration documentation.'),
    cover: { src: '/images/projects/woodguard-2.webp', type: 'illustration', alt: copy('Materi showcase robot dan dasbor WoodGuard 2.0', 'WoodGuard 2.0 robot and dashboard showcase artwork') },
  },
  {
    slug: 'vegiwash',
    title: 'VegiWash',
    repo: 'VegiWash',
    revision: '8ae8ae3678dedb35a54316a6528894dc0c2940fe',
    category: 'iot',
    visual: 'vegiwash',
    summary: copy('Dasbor WashOps untuk memantau kualitas air dan mengendalikan siklus pencucian sayuran.', 'A WashOps dashboard for water-quality monitoring and vegetable wash-cycle controls.'),
    problem: copy('Operator perlu melihat kualitas air, status mesin, dan progres pengolahan dari ruang kendali yang sama.', 'Operators need to see water quality, device status, and run progress from one console.'),
    solution: copy('VegiWash menggabungkan dasbor dan API di Next.js. Pembacaan ESP32 serta riwayat sesi disimpan di Neon PostgreSQL.', 'VegiWash combines the dashboard and API in Next.js. ESP32 readings and session history are stored in Neon PostgreSQL.'),
    features: [
      copy('Pemantauan pH dan kekeruhan dengan grafik tren', 'pH and turbidity monitoring with trend charts'),
      copy('Kendali tahapan pencucian, sterilisasi, dan pengeringan', 'Wash, sterilization, and drying stage controls'),
      copy('Riwayat sesi, ekspor CSV, dan simulator telemetri', 'Session history, CSV exports, and telemetry simulation'),
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'Neon PostgreSQL', 'ESP32', 'Recharts'],
    architecture: ['ESP32 / simulator', 'Next.js dashboard + API', 'Neon PostgreSQL'],
    challenge: copy('Data sensor, status perangkat, dan riwayat sesi harus menunjukkan keadaan yang konsisten sepanjang satu siklus.', 'Sensor data, device state, and session history need to stay consistent throughout a run.'),
    status: copy('Repositori memuat dasbor, API, firmware contoh, dan simulator.', 'The repository contains the dashboard, API, sample firmware, and simulator.'),
    cover: { src: '/images/projects/vegiwash.webp', type: 'illustration', alt: copy('Materi showcase VegiWash v2.0 dengan tampilan dasbor dan konsol', 'VegiWash v2.0 showcase artwork with its dashboard and console') },
  },
  {
    slug: 'portfolio-rayhan',
    title: 'Rayhan Portfolio',
    repo: 'Portofolio_Rayhan',
    revision: 'ae55829de7f6fb846e1c74a98fd546126184c3ef',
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
