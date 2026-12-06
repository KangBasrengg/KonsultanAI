import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Kunci root project ke folder ini. Tanpa ini Next.js bisa memilih folder induk (ada
  // package-lock.json lain di sana), sehingga hasil standalone untuk cPanel jadi bertingkat
  // dan mengambil node_modules dari luar project.
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hdvuzjabpfqabcxhbbci.supabase.co",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(icon.png|favicon.ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
