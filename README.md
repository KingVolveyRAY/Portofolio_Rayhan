# Portofolio Muhammad Rayhan Ramadhan

Portofolio dwibahasa untuk memperkenalkan pekerjaan saya di pengembangan web, IoT, sistem tertanam, dan robotika. Halaman utama menyatukan profil, studi kasus, keahlian, aktivitas GitHub, pengalaman, dan kontak. Galeri proyek dan CV memiliki halaman tersendiri.

Portofolio menggunakan Next.js App Router, React, TypeScript, Tailwind CSS, dan Lucide. Space Grotesk, Inter, dan JetBrains Mono disajikan secara lokal. Ilustrasi hero menggunakan WebP dengan orbit dan partikel berperspektif tiga dimensi di Canvas. Modul Canvas dimuat sesuai kemampuan perangkat dan pengaturan gerak. Animasi CSS dan Intersection Observer mengikuti pengaturan gerak perangkat. Data konten tersimpan di repositori, sehingga portofolio dapat dijalankan tanpa database.

## Pengembangan lokal

Gunakan Node.js 24 LTS dan npm dari root repositori.

```bash
npm ci
npm run dev
```

Kunjungi `http://localhost:3000`. Rute utama `/id` dan `/en` menyediakan versi bahasa Indonesia dan Inggris. Galeri tersedia di `/id/proyek` dan `/en/projects`. Rute proyek lama tetap dapat dibuka melalui bagian arsip galeri. CV tersedia di `/id/cv` dan `/en/cv`, dengan tombol cetak atau simpan sebagai PDF melalui peramban.

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

Hentikan server pengembangan terlebih dahulu atau jalankan server produksi pada port lain dengan `npm run start -- --port 3001`.

## Variabel lingkungan

Salin [.env.example](.env.example) ke `.env.local` bila perlu. Pengaturan di bawah bersifat opsional untuk tampilan portofolio.

| Variabel | Penggunaan |
| --- | --- |
| `SITE_URL` | Domain publik untuk canonical URL, Open Graph, dan sitemap. Jika kosong, aplikasi memakai domain produksi Vercel atau domain proyek yang tercatat di GitHub. |
| `GITHUB_TOKEN` | Token server untuk menaikkan batas permintaan API publik GitHub. Permintaan anonim juga didukung. |
| `CONTACT_EMAIL` | Tujuan email dan alamat publik yang ditampilkan. Alamat profil dipakai sebagai bawaan. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Alternatif alamat kontak publik jika `CONTACT_EMAIL` kosong. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Nomor WhatsApp publik dalam format internasional. |
| `SMTP_USER`, `SMTP_PASS` | Akun pengirim dan kredensial SMTP. Formulir tampil ketika keduanya terisi. `GMAIL_USER` dan `GMAIL_APP_PASSWORD` juga didukung. |
| `SMTP_HOST`, `SMTP_PORT` | Server SMTP, dengan bawaan `smtp.gmail.com` dan port `465`. |

Simpan kredensial di pengaturan server. Tanpa SMTP, bagian kontak menggunakan tautan email dan sosial. Jika SMTP aktif, aplikasi menampilkan konfirmasi ketika server email menerima pesan. API GitHub mengambil data publik di server, menyimpan respons selama 30 menit, dan menampilkan snapshot bertanggal jika GitHub tidak dapat dijangkau. Di lingkungan pengembangan yang merutekan HTTPS melalui proxy, jalankan `NODE_USE_ENV_PROXY=1 npm run dev` bila Node perlu memakai proxy yang sudah tersedia.

## Sinkronisasi GitHub

`npm run push` membuat commit dari perubahan yang Git lacak atau dapat tambahkan, lalu mendorongnya ke `origin/main`. `npm run sync` menjalankan proses yang sama setelah berkas berhenti berubah selama lima detik. Jalankan dari branch `main` atau checkout Cloud `work`. Gunakan aturan `.gitignore` untuk berkas lokal yang perlu dikecualikan.

Watcher berjalan selama sesi terminalnya aktif. Jika push gagal, commit tetap ada di checkout. Perubahan berikutnya atau `npm run push` dapat mencoba pengiriman lagi. Integrasi Git pada Vercel dapat menjalankan build setelah push ke branch produksi.

## Deploy di Vercel

Gunakan project Vercel yang sudah terhubung ke `KingVolveyRAY/Portofolio_Rayhan`, atau impor repositori dari pengaturan Git Vercel. Terapkan preset **Next.js**, root direktori repositori, dan Node.js **24.x**. Gunakan pengaturan build default, atau isi install command `npm ci` dan build command `npm run build`.

Tambahkan `SITE_URL` jika memakai domain publik khusus. Masukkan variabel GitHub atau SMTP di **Settings → Environment Variables** bila integrasinya diperlukan. Penyimpanan database tidak diperlukan untuk deployment portofolio. Periksa kedua bahasa, halaman studi kasus, aset gambar, dan jalur kontak pada deployment pratinjau sebelum mempromosikannya ke Production. Bila SMTP diaktifkan, uji pengiriman menggunakan alamat uji yang Anda kendalikan.

## Struktur dan penyuntingan konten

| Lokasi | Peran |
| --- | --- |
| `src/app/[lang]/` | Halaman dwibahasa, alias URL, galeri, studi kasus, layanan, dan CV. |
| `src/app/api/` | Endpoint aktivitas publik GitHub dan pengiriman kontak. |
| `src/app/portfolio.css`, `src/app/fonts.ts` | Token visual, layout responsif, animasi, mode terang, dan tipografi. |
| `src/components/portfolio/` | Komponen halaman, navigasi, interaksi, visual hero, galeri, dan dialog. |
| `src/data/portfolio.ts` | Profil, kontak publik, dan kelompok teknologi. |
| `src/data/featured-projects.ts` | Studi kasus, kategori, aset, referensi repositori, dan revisi yang diperiksa. |
| `src/data/experience.ts` | Pendidikan, pengalaman, kepemimpinan, dan pencapaian. |
| `src/data/projects.ts`, `src/data/services.ts` | Arsip studi kasus dan layanan. |
| `src/data/github-audit.ts`, `src/lib/github-activity.ts` | Snapshot dari API publik GitHub dan pengambilan data server. |
| `public/images/` | Potret, visual hero, pratinjau proyek, dan Open Graph. |

Untuk menambah proyek, buat entri di `featuredProjects` dengan slug unik, kategori, isi kedua bahasa, tautan repo, dan revisi yang diperiksa. Letakkan media dalam `public/images/projects/`. Tandai jenis media sebagai `screenshot` untuk tangkapan layar atau `illustration` untuk ilustrasi. Galeri, detail, CV, dan sitemap membaca daftar proyek ini.

Ubah `timelineItems` untuk menambah peran atau pencapaian. Gunakan jenis `certificate` untuk pencapaian atau pelatihan. Untuk memperbarui statistik cadangan, ambil data baru dari profil publik, daftar repositori publik, dan endpoint event publik GitHub, lalu catat waktu pembaruan snapshot.

## Bukti studi kasus

Isi studi kasus merujuk pada kode dan dokumentasi proyek pada revisi berikut. Tombol tautan demo eksternal hanya ditampilkan ketika tujuan publiknya dapat diperiksa.

| Proyek | Revisi yang diperiksa |
| --- | --- |
| Kelola | [`5d66c92`](https://github.com/KingVolveyRAY/umkm-management-tools/tree/5d66c92cbd4ceaf954b73582c3b61bc64dda527f) |
| RoboLab | [`c322582`](https://github.com/KingVolveyRAY/Robotic-inventory-club/tree/c3225829bdd9de76afd4209191cc759723f7053e) |
| Portofolio | [`5a4ba4e`](https://github.com/KingVolveyRAY/Portofolio_Rayhan/tree/5a4ba4e24b002f3fb23c12edd7e8ffbff05a2918) |
| VegiWash | [`ec26cd1`](https://github.com/KingVolveyRAY/VegiWash/tree/ec26cd128a42e0377ffb684f07aad50a45ea3c9d) |
| PawSense | [`b671284`](https://github.com/KingVolveyRAY/web-smart-cat-feeder/tree/b671284fa917239b749deb40681c58ac01b0762e) |
| Smart Monitoring Garden | [`394c521`](https://github.com/KingVolveyRAY/Smart-Monitoring-Garden/tree/394c5218ed7382f377652948e2f0f10f56719e13) |
