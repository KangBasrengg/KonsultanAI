import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/auth/AuthProvider";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import GlobalBackground from "@/components/layout/GlobalBackground";
import Script from "next/script";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

// Judul besar dan sedang (h1-h3) memakai Playfair Display SemiBold 600.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-playfair",
});

// Daftar layanan untuk data terstruktur (katalog layanan di hasil pencarian).
const LAYANAN_SEO = [
  "Pendirian PT, PT Perorangan, dan CV",
  "Pendirian Yayasan dan Perkumpulan",
  "Akta Perubahan Badan Usaha",
  "NIB dan Perizinan OSS-RBA",
  "Sertifikat Halal, PIRT, BPOM, dan SNI",
  "Pendaftaran Merek",
  "Laporan LKPM dan Kepatuhan",
  "Draf Perjanjian Usaha",
  "Verifikasi dan Kelayakan Gudang",
  "Registrasi Kepabeanan",
  "Persetujuan Impor dan Pertek",
  "Tanda Daftar Gudang",
  "Kawasan Berikat dan PLB",
  "Konsultasi Hukum dengan Asisten AI",
];

export const metadata: Metadata = {
  metadataBase: new URL("https://konsultan-ai.com"),
  title: "Jasa Pendirian PT, Izin Usaha & Ekspor-Impor | KonsultanAI",
  description: "Jasa legal admin untuk pendirian PT dan CV, NIB dan izin OSS, sertifikat halal, BPOM, merek, izin impor, dan kelayakan gudang. Ada asisten hukum AI dan advokat.",
  keywords: [
    "KonsultanAI",
    "jasa legal admin",
    "jasa pendirian PT",
    "jasa pendirian CV",
    "PT Perorangan",
    "pengurusan NIB",
    "izin usaha OSS RBA",
    "sertifikat halal",
    "izin edar BPOM",
    "pendaftaran merek",
    "laporan LKPM",
    "izin impor",
    "persetujuan impor",
    "registrasi kepabeanan",
    "kelayakan gudang",
    "tanda daftar gudang",
    "konsultasi hukum AI",
    "cari advokat",
  ],
  authors: [{ name: "KonsultanAI Team" }],
  creator: "KonsultanAI",
  publisher: "KonsultanAI",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: "Jasa Pendirian PT, Izin Usaha & Ekspor-Impor | KonsultanAI",
    description: "Pendirian PT dan CV, izin OSS, merek, izin ekspor-impor, dan kelayakan gudang, ditambah asisten hukum AI untuk pertanyaan hukum sehari-hari.",
    url: "https://konsultan-ai.com",
    siteName: "KonsultanAI",
    images: [
      {
        url: "https://konsultan-ai.com/icon.png",
        width: 800,
        height: 800,
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Pendirian PT, Izin Usaha & Ekspor-Impor | KonsultanAI",
    description: "Pendirian PT dan CV, izin OSS, merek, izin ekspor-impor, dan kelayakan gudang, ditambah asisten hukum AI untuk pertanyaan hukum sehari-hari.",
    images: ["https://konsultan-ai.com/icon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://hdvuzjabpfqabcxhbbci.supabase.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://hdvuzjabpfqabcxhbbci.supabase.co" />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          <AuthProvider>
            <GlobalBackground />
            {children}
          </AuthProvider>
        </ThemeProvider>
        {/* Structured Data for Google Search (Knowledge Graph / About this result) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LegalService",
              "name": "KonsultanAI",
              "alternateName": "Konsultan AI Indonesia",
              "url": "https://konsultan-ai.com",
              "logo": "https://konsultan-ai.com/icon.png",
              "image": "https://konsultan-ai.com/icon.png",
              "description": "Jasa legal admin untuk pendirian badan usaha, perizinan OSS, sertifikasi produk, pendaftaran merek, izin ekspor-impor, dan kelayakan gudang, dilengkapi asisten hukum AI dan direktori advokat.",
              "areaServed": { "@type": "Country", "name": "Indonesia" },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Layanan KonsultanAI",
                "itemListElement": LAYANAN_SEO.map((name) => ({
                  "@type": "Offer",
                  "itemOffered": { "@type": "Service", "name": name },
                })),
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "muhammadnuril155@gmail.com",
                "contactType": "customer service",
                "availableLanguage": ["Indonesian", "English"]
              },
              "sameAs": [
                "https://konsultan-ai.com"
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "KonsultanAI",
              "url": "https://konsultan-ai.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://konsultan-ai.com/learning?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </body>
    </html>
  );
}
