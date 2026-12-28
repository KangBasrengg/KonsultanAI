// Alamat publik situs. Saat domain sendiri sudah disambungkan, isi NEXT_PUBLIC_SITE_URL
// di Vercel (contoh: https://domain-anda.com) lalu deploy ulang.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://konsultan-ai.vercel.app").replace(/\/+$/, "");
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");

// Situs Hoodtech, dipakai untuk tautan di footer.
export const HOODTECH_URL = "https://hoodtech-id.vercel.app";
