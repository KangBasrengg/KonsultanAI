import Navbar from "@/components/layout/Navbar";
import HeroScrollIntro from "@/components/sections/HeroScrollIntro";
import { Suspense } from "react";
import AuthTrigger from "@/components/auth/AuthTrigger";
import dynamic from "next/dynamic";
import { HOME_FAQS } from "@/lib/home-faq";

// Lazy-load below-the-fold sections to reduce initial JS bundle
const UserGuideSection = dynamic(() => import("@/components/sections/UserGuideSection"));
const StatsSection = dynamic(() => import("@/components/sections/StatsSection"));
const Features = dynamic(() => import("@/components/sections/Features"));
const EksporImporSection = dynamic(() => import("@/components/sections/EksporImporSection"));
const HowItWorks = dynamic(() => import("@/components/sections/HowItWorks"));
const DemoSection = dynamic(() => import("@/components/sections/DemoSection"));
const PricingSection = dynamic(() => import("@/components/sections/PricingSection"));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection"));
const Footer = dynamic(() => import("@/components/layout/Footer"));

// Data terstruktur FAQPage agar pertanyaan umum bisa dibaca mesin pencari.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Suspense fallback={null}>
        <AuthTrigger />
      </Suspense>
      <Navbar />
      <HeroScrollIntro />
      <UserGuideSection />
      <StatsSection />
      <Features />
      <EksporImporSection />
      <HowItWorks />
      <DemoSection />
      <PricingSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
