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

export const metadata: Metadata = {
  metadataBase: new URL("https://konsultan-ai.com"),
  title: "KonsultanAI - Layanan Legal Admin & Asisten Hukum AI",
  description: "Tim legal admin mengurus pendirian badan usaha, izin OSS, sampai dokumen ekspor-impor dan kelayakan gudang. Punya pertanyaan hukum sehari-hari? Tanyakan dulu ke asisten AI KonsultanAI.",
  keywords: ["Konsultan AI", "KonsultanAI", "AI Legal Assistant", "Konsultasi Hukum AI", "Hukum Indonesia", "Pengacara AI", "Konsultan Hukum Cerdas", "Bantuan Hukum Online"],
  authors: [{ name: "KonsultanAI Team" }],
  creator: "KonsultanAI",
  publisher: "KonsultanAI",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: "KonsultanAI - Layanan Legal Admin & Asisten Hukum AI",
    description: "Pendirian badan usaha, izin OSS, dokumen ekspor-impor, dan asisten AI untuk pertanyaan hukum sehari-hari.",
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
    title: "KonsultanAI - Layanan Legal Admin & Asisten Hukum AI",
    description: "Pendirian badan usaha, izin OSS, dokumen ekspor-impor, dan asisten AI untuk pertanyaan hukum sehari-hari.",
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
              "@type": "Organization",
              "name": "KonsultanAI",
              "alternateName": "Konsultan AI Indonesia",
              "url": "https://konsultan-ai.com",
              "logo": "https://konsultan-ai.com/icon.png",
              "description": "Platform Asisten Hukum AI Pertama di Indonesia yang memberikan analisis kasus, rekomendasi pasal, dan template dokumen hukum secara instan dan cerdas.",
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
