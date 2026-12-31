// Alamat publik situs. Saat domain sendiri sudah disambungkan, isi NEXT_PUBLIC_SITE_URL
// di Vercel (contoh: https://domain-anda.com) lalu deploy ulang.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://konsultan-ai.vercel.app").replace(/\/+$/, "");
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");

// Label demo tampil selama situs memakai alamat vercel.app, dan hilang sendiri setelah
// NEXT_PUBLIC_SITE_URL diisi domain sendiri.
export const IS_DEMO = SITE_HOST.endsWith(".vercel.app");
// Selama demo, pembayaran baru ditolak di tampilan dan di server. Webhook Midtrans tetap
// aktif agar transaksi yang terlanjur dibuat sebelumnya tetap diproses.
export const PAYMENTS_ENABLED = !IS_DEMO;
export const PAYMENTS_DISABLED_MESSAGE = "Pembayaran belum tersedia di versi demo.";

// Situs Hoodtech, dipakai untuk tautan di footer.
export const HOODTECH_URL = "https://hoodtech-id.vercel.app";
