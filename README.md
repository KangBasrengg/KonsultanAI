# KonsultanAI

**Jasa legal admin untuk pendirian PT dan CV, perizinan usaha OSS, dan izin ekspor-impor, dilengkapi asisten hukum AI dan direktori advokat terverifikasi.**

Situs: [konsultan-ai.vercel.app](https://konsultan-ai.vercel.app)

![Logo KonsultanAI](https://konsultan-ai.vercel.app/icon.png)

---

## Tentang KonsultanAI

KonsultanAI membantu pelaku usaha dan masyarakat di Indonesia menyelesaikan urusan legalitas. Ada tiga layanan yang saling melengkapi:

1. **Layanan legal admin.** Tim legal admin mengerjakan berkas pendirian badan usaha, perizinan, dan dokumen ekspor-impor sampai selesai.
2. **Asisten hukum AI.** Pengguna menceritakan masalah hukumnya lewat chat, lalu mendapat penjelasan awal beserta dasar hukum yang relevan.
3. **Cari advokat.** Untuk perkara yang butuh pendampingan di kepolisian atau pengadilan, pengguna bisa memilih advokat terverifikasi dan memesan sesi konsultasi.

Legal admin mengurus dokumen dan perizinan. Pendampingan perkara hanya dilakukan advokat sesuai UU No. 18 Tahun 2003, dan hasil AI bersifat edukasi awal, bukan pengganti nasihat advokat.

## Layanan

### Legal admin: badan usaha dan perizinan

| Layanan | Cakupan |
| --- | --- |
| Pendirian PT, PT Perorangan, dan CV | Pengecekan nama, akta notaris, SK Kemenkumham, dan NIB |
| Yayasan dan Perkumpulan | Akta pendirian dan pengesahan badan hukum |
| Akta Perubahan | Pergantian direksi atau pemegang saham, penambahan KBLI, perubahan modal |
| NIB dan Perizinan OSS-RBA | Pemilihan KBLI, NIB, sertifikat standar, dan izin usaha |
| Halal, PIRT, BPOM, dan SNI | Sertifikasi dan izin edar produk pangan, kosmetik, dan barang wajib SNI |
| Pendaftaran Merek | Penelusuran merek serupa dan permohonan ke DJKI |
| Laporan LKPM dan Kepatuhan | Laporan penanaman modal tiap triwulan dan pengingat masa berlaku izin |
| Draf Perjanjian Usaha | Perjanjian kerja sama, sewa, jual beli, dan perjanjian kerja |

### Legal admin: ekspor-impor dan gudang

| Layanan | Cakupan |
| --- | --- |
| Verifikasi dan Kelayakan Gudang | Persiapan dokumen dan kondisi gudang sebelum inspeksi kementerian |
| Registrasi Kepabeanan | Akses kepabeanan Bea Cukai untuk importir dan eksportir baru |
| Persetujuan Impor dan Pertek | Pengajuan PI lewat Inatrade/SINSW beserta pertimbangan teknis kementerian |
| Tanda Daftar Gudang | Pendaftaran gudang usaha lewat OSS |
| Kawasan Berikat dan PLB | Pendampingan perizinan fasilitas kepabeanan untuk gudang dan pabrik |

Biaya layanan legal admin dihitung setelah admin memeriksa kebutuhan dan dokumen yang sudah dimiliki klien.

### Asisten hukum AI

- **Konsultasi lewat chat** tentang masalah hukum sehari-hari, dengan rujukan ke peraturan Indonesia seperti KUHP Nasional (UU No. 1/2023), KUH Perdata, UU Ketenagakerjaan, dan UU ITE.
- **LegalKita:** pembuat dokumen hukum dan pemeriksa risiko klausul kontrak dari berkas PDF atau DOCX.
- **Template dokumen hukum** seperti somasi dan surat kuasa.
- **Legal Learning Center** dan portal **Berita Politik** untuk edukasi hukum.
- Paket langganan dan top-up kuota AI, dibayar lewat Midtrans.

### Cari advokat

Direktori advokat terverifikasi dengan profil, spesialisasi, pemesanan sesi, dan live chat antara pengguna dan advokat.

## Untuk Siapa

- **Pendiri usaha dan UMKM** yang perlu mendirikan PT atau CV dan mengurus NIB, izin edar, atau merek.
- **Importir dan eksportir** yang perlu registrasi kepabeanan, persetujuan impor, atau kelayakan gudang.
- **Masyarakat umum** yang ingin memahami posisi hukumnya sebelum mengambil langkah.
- **Advokat** yang ingin menerima klien secara daring.
- **Instansi dan organisasi** yang memakai akun enterprise dan dasbor analitik tren kasus.

## Stack Teknologi

- **Framework:** Next.js 16 (App Router, Turbopack) dengan TypeScript
- **Tampilan:** Tailwind CSS v4 dan Framer Motion. Font Playfair Display untuk judul, Poppins untuk teks.
- **Database dan Auth:** Supabase (PostgreSQL dengan Row Level Security, Realtime)
- **AI:** Google Gemini lewat AI SDK
- **Pembayaran:** Midtrans (Snap dan webhook)
- **Email:** Nodemailer (SMTP)
- **Pengujian:** Playwright E2E

## Menjalankan Secara Lokal

1. Clone repositori ini, lalu pasang dependensi:
   ```bash
   npm install
   ```
2. Buat file `.env.local` dan isi variabel berikut:

   | Variabel | Keterangan |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key Supabase |
   | `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY` | Client key Midtrans |
   | `SUPABASE_SERVICE_ROLE_KEY` | Service role key, hanya dipakai di server |
   | `GEMINI_API_KEY` | API key Google Gemini |
   | `MIDTRANS_SERVER_KEY` | Server key Midtrans |
   | `MIDTRANS_IS_PRODUCTION` | `true` untuk mode produksi Midtrans |
   | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Pengiriman email |
   | `ADMIN_EMAIL` | Alamat tujuan notifikasi admin |
   | `CRON_SECRET` | Pengaman endpoint cron |

3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka [http://localhost:3000](http://localhost:3000).

## Deploy ke Vercel

Situs berjalan di Vercel. Setiap push ke `main` otomatis di-deploy ke produksi, dan branch lain mendapat alamat preview.

1. Isi semua variabel pada tabel di atas di **Project Settings → Environment Variables**, lalu deploy ulang.
2. `NEXT_PUBLIC_SITE_URL` bersifat opsional. Isi jika memakai domain sendiri; bawaannya `https://konsultan-ai.vercel.app`.
3. Di Supabase, **Authentication → URL Configuration**, isi Site URL dengan alamat situs dan tambahkan `https://konsultan-ai.vercel.app/**` ke Redirect URLs.
4. Di Midtrans, arahkan URL notifikasi ke `https://konsultan-ai.vercel.app/api/webhook/midtrans`.
5. Berita politik ditarik tiap hari sekitar 00.00 WIB oleh Vercel Cron (`vercel.json`). `CRON_SECRET` wajib diisi; tanpa itu cron ditolak.

## SEO

- Metadata, Open Graph, dan Twitter Card diatur di `src/app/layout.tsx`, dengan kata kunci layanan legal admin, perizinan usaha, dan ekspor-impor.
- Data terstruktur JSON-LD: `LegalService` beserta katalog layanan, `WebSite`, dan `FAQPage` di beranda.
- `src/app/sitemap.ts` membuat sitemap dinamis untuk halaman statis, template dokumen, materi belajar, dan berita.
- `src/app/robots.ts` menutup halaman akun, chat pribadi, admin, dan API dari mesin pencari.

## Keamanan

- **Operasi database atomik:** pemotongan dan penambahan token serta saldo advokat memakai RPC PostgreSQL dengan locking, untuk mencegah race condition dan double-spending.
- **Otorisasi di middleware:** endpoint API divalidasi lewat sesi cookie Supabase.
- **Webhook Midtrans:** verifikasi `signature_key` SHA-512 dan pencegahan eksekusi ganda.
- **Privasi:** berkas sensitif (`.env*`, `*.pdf`, `*.docx`) dikecualikan dari repositori, dan logging produksi disanitasi.

---

## 📜 Changelog & Versioning History

### [v3.0.0] - 2026-12 - _Perluasan ke Layanan Legal Admin_

- **Scope bisnis:** KonsultanAI kini menawarkan layanan legal admin untuk pendirian badan usaha, perizinan OSS, sertifikasi produk, merek, serta izin ekspor-impor dan kelayakan gudang. Asisten hukum AI dan direktori advokat tetap tersedia.
- **Beranda:** Konten disusun ulang untuk layanan baru, ditambah bagian Ekspor-Impor dan intro scroll masuk ke ruang sidang.
- **Tipografi:** Judul memakai Playfair Display SemiBold.
- **SEO:** Kata kunci, deskripsi, dan data terstruktur (`LegalService`, `FAQPage`) disesuaikan dengan layanan baru.
- **Deploy:** Build `standalone` untuk cPanel Node.js App.

### [v2.1.2] - 2026-11 - _AI Engine Upgrade to Gemini 3.5 Flash-Lite_

- **AI Engine:** Peningkatan seluruh pemanggilan model AI (Kasus Baru/Intake Triage, Konsultasi Chat, LegalKita Chat, Generator Dokumen, dan Review Dokumen) ke **Google Gemini 3.5 Flash-Lite** (`gemini-3.5-flash-lite`) untuk latensi kilat, throughput maksimal, dan ketahanan terhadap tingginya permintaan server.

### [v2.1.1] - 2026-09 - _Security Hardening & Real-time State Concurrency_

- **Fix (Auth & Session):** Memperbaiki _race condition_ pada alur logout pengguna di `AuthProvider` dan `Navbar`, memastikan sesi hancur seketika dan state navigasi beralih ke publik tanpa memerlukan refresh manual (F5).
- **Security (Atomic Token Operations):** Mengimplementasikan fungsi RPC atomik PostgreSQL (`deduct_token`, `add_tokens`, `transfer_tokens`, `add_advocate_earning`) untuk memitigasi celah kerentanan _Time-of-Check to Time-of-Use_ (TOCTOU) saat pengurangan kuota chat, pembuatan kasus, dan _top-up_ saldo.
- **Security (Middleware API Lockdown):** Mengetatkan validasi cookie sesi pada seluruh _sub-routes_ `/api/*` di `middleware.ts` dengan respons JSON 401 terstandarisasi.
- **Security (Admin Endpoint Hardening):** Menyelaraskan otorisasi metode `DELETE` di `/api/admin/users` dengan proteksi _self-delete_ akun admin sendiri.
- **Security (Prompt & AI Auth Guard):** Mengamankan rute `/api/chat` agar mengembalikan 401 saat autentikasi gagal alih-alih mengeksekusi LLM secara gratis.
- **Performance & Headers:** Menambahkan header `Cache-Control: no-store, no-cache, must-revalidate` pada rute sensitif (`/api/profile`, `/api/history`, `/api/admin/users`).
- **Clean Code & Privacy:** Memperbarui aturan `.gitignore` untuk melindungi seluruh dokumen pribadi (`*.pdf`, `*.doc`, `*.docx`) dan membersihkan logging token di konsol produksi.

### [v2.1.0] - 2026-09 - _Enterprise Management & Automated Testing_

- **Test (Playwright E2E):** Menambahkan test suite E2E otomatis (`e2e/app.spec.ts`) yang menguji navigasi, modal autentikasi, render katalog template dokumen, dan responsivitas tata letak mobile.
- **Feature (Enterprise Synchronization):** Integrasi sinkronisasi anggota enterprise dengan alokasi kuota organisasi terpusat.
- **Feature (Auth Recovery):** Implementasi alur lupa kata sandi (_forgot password_) dengan terjemahan pesan kesalahan ramah pengguna dan pengalihan dinamis.
- **SEO:** Optimalisasi sitemap dinamis (`sitemap.xml`) dan pembersihan rute 404 agar terindeks optimal di mesin pencari.

### [v2.0.0] - 2026-08 - _Executive Theme & Architecture Overhaul_

- **UI/UX:** Desain ulang tema eksekutif modern dengan palet warna HSL profesional, tipografi Google Fonts kontras tinggi, dan _glassmorphism_.
- **AI Engine:** Peningkatan model ke Google Gemini 3.1 Flash Lite untuk latensi kilat dan ketahanan terhadap _high demand bottleneck_.
- **Marketplace Advokat:** Direktori advokat terverifikasi, sistem booking konsultasi, alokasi _advocate earnings_, dan obrolan langsung (_live chat_).
- **E-Commerce & Payments:** Integrasi alur checkout Midtrans Snap profesional lengkap dengan verifikasi webhook SHA-512.

### [v1.2.0] - 2026-07 - _Government Analytics & Regional Triage_

- **Feature (Analytics Dashboard):** Dashboard pemetaan analitik hukum untuk kebutuhan instansi pemerintah dan riset demografi kasus hukum.
- **Feature (Regional Intake):** Pemisahan wilayah hukum berbasis hierarki Provinsi dan Kota/Kabupaten untuk akurasi yurisdiksi.
- **Feature (LegalKita Review):** Analisis risiko klausul kontrak dan _red-flag detection_ otomatis berbasis unggah PDF/DOCX.
- **Performance:** Optimasi Core Web Vitals (PageSpeed 95+), eliminasi Total Blocking Time (TBT) pada browser mobile.

### [v1.0.0] - 2026-06 - _Initial Production Release_

- **Core:** Peluncuran MVP KonsultanAI dengan fitur Wizard Intake Kasus Hukum.
- **AI Engine:** Konsultasi hukum AI awal berbasis pasal KUHP, KUHPerdata, dan UU ITE.
- **Database & Auth:** Integrasi Supabase SSR Auth dan PostgreSQL Row Level Security (RLS).
- **Legal Learning Center:** Modul edukasi hukum interaktif dengan artikel dan kuis pemahaman.

---

_Dibangun dengan dedikasi tinggi untuk modernisasi akses hukum Indonesia oleh Hoodtech._
