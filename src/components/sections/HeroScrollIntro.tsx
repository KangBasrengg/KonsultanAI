"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import HeroSection from "@/components/sections/HeroSection";
import CourtDoorScene from "@/components/sections/CourtDoorScene";
import CourtBackdrop, { COURT_DIM, COURT_FINAL_SCALE } from "@/components/sections/CourtBackdrop";
import heroBg from "@/components/images/BG.jpg";

/**
 * Intro beranda berbasis scroll (lihat storyboard di Figma):
 * 01 hero -> 02 zoom ke papan "Ruang Sidang Utama" -> 03 pintu ruang sidang
 * -> 04 pintu terbuka -> 05 masuk ruang sidang, pudar ke navy, konten berikutnya.
 * Hanya memakai transform dan opacity agar ringan di HP.
 */

// Titik papan nama di foto BG (persentase gambar). object-position memakai nilai yang sama
// sehingga titik ini tetap di posisi yang sama di layar lebar maupun HP.
const PLAQUE = "80% 87%";
const STAGE_W = 1440;
const STAGE_H = 900;

export default function HeroScrollIntro() {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState(1);
  const [showSkip, setShowSkip] = useState(false);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  // Progres disalurkan lewat motion value biasa. Tanpa ini, Framer Motion 12 menyerahkan animasi
  // opacity ke ViewTimeline bawaan browser yang rentangnya tidak cocok dengan kontainer sticky ini,
  // sehingga lapisan opacity tertinggal dari lapisan transform.
  const p = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => p.set(v));

  // 01 teks hero memudar
  const heroOpacity = useTransform(p, [0.03, 0.18], [1, 0]);
  // 02 zoom ke papan
  // Layar potret: zoom lebih kecil agar papan nama tetap utuh di layar sempit.
  const zoomTarget = useRef(2.6);
  const bgScale = useTransform(p, (v) => {
    const t = Math.min(Math.max((v - 0.05) / 0.35, 0), 1);
    return 1 + t * (zoomTarget.current - 1);
  });
  const bgOpacity = useTransform(p, [0.36, 0.47], [1, 0]);
  const vignette = useTransform(p, [0.12, 0.4], [0, 1]);
  // 03 adegan pintu
  const doorOpacity = useTransform(p, [0.38, 0.48, 0.8, 0.88], [0, 1, 1, 0]);
  const doorScale = useTransform(p, [0.38, 0.56, 0.6, 0.82], [1.35, 1, 1, 1.18]);
  const lampGlow = useTransform(p, [0.46, 0.58], [0, 1]);
  // 04 pintu terbuka
  const leafAngle = useTransform(p, [0.6, 0.78], [0, 75]);
  const lightSpill = useTransform(p, [0.6, 0.78], [0, 1]);
  // 05 masuk ruang sidang, lalu pudar ke navy
  const courtOpacity = useTransform(p, [0.78, 0.87], [0, 1]);
  const courtScale = useTransform(p, [0.8, 1], [1.15, COURT_FINAL_SCALE]);
  const navyFade = useTransform(p, [0.88, 1], [0, COURT_DIM]);

  useMotionValueEvent(p, "change", (v) => setShowSkip(v > 0.04 && v < 0.92));

  // Kanvas adegan pintu 1440x900 diskalakan menutupi layar.
  // Di layar potret, skalanya mengikuti lebar pintu supaya pintu tetap utuh.
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      const portrait = w / h < 0.9;
      zoomTarget.current = portrait ? 1.6 : 2.6;
      setStageScale(portrait ? Math.max(w / 600, h / 1300) : Math.max(w / STAGE_W, h / STAGE_H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Lompat langsung (tanpa smooth scroll): melewati animasi panjang dengan smooth scroll
  // terasa lambat dan bisa terputus. Ujung intro sudah navy, jadi lompatannya tidak terlihat kasar.
  const skip = () => {
    const next = document.getElementById("pilih-layanan");
    if (!next) return;
    const top = next.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: "instant" });
  };

  // Pengguna yang mengurangi gerakan: hero statis seperti sebelumnya, tanpa scroll panjang.
  if (reduce) {
    return (
      <div className="relative">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image src={heroBg} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: PLAQUE }} />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <HeroSection />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[360vh] md:h-[440vh]">
      {/* Panggung tetap (sticky) tempat semua adegan berlangsung */}
      <div ref={stickyRef} className="sticky top-0 h-[100svh] overflow-hidden bg-[#10223b]">
        {/* 05: ruang sidang penuh layar (paling belakang) */}
        <motion.div className="absolute inset-0" style={{ opacity: courtOpacity, scale: courtScale }}>
          <CourtBackdrop />
        </motion.div>

        {/* 03-04: adegan pintu */}
        <motion.div className="absolute inset-0" style={{ opacity: doorOpacity }}>
          <div
            className="absolute bottom-0 left-1/2"
            style={{
              width: STAGE_W,
              height: STAGE_H,
              transform: `translateX(-50%) scale(${stageScale})`,
              transformOrigin: "bottom center",
            }}
          >
            <motion.div className="absolute inset-0" style={{ scale: doorScale, transformOrigin: "50% 58%" }}>
              <CourtDoorScene leafAngle={leafAngle} lampGlow={lampGlow} lightSpill={lightSpill} />
            </motion.div>
          </div>
        </motion.div>

        {/* 01-02: foto BG hero yang di-zoom ke papan nama */}
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ opacity: bgOpacity, scale: bgScale, transformOrigin: PLAQUE }}
        >
          <Image src={heroBg} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: PLAQUE }} />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: vignette,
            background: "radial-gradient(ellipse at 80% 87%, rgba(6,17,31,0) 30%, rgba(6,17,31,0.85) 100%)",
          }}
        />

        {/* akhir: ruang sidang digelapkan setara latar tetap beranda, lalu konten berikutnya
            mengalir di atas foto yang sama (GlobalBackground) tanpa sambungan */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy" style={{ opacity: navyFade }} />

        {showSkip && (
          <button
            type="button"
            onClick={skip}
            className="absolute bottom-6 right-6 z-20 rounded-full border border-putih/25 bg-navy/70 px-5 py-2.5 text-sm font-medium text-putih/85 backdrop-blur-sm transition-colors hover:border-gold/60 hover:text-putih"
          >
            Lewati animasi
          </button>
        )}
      </div>

      {/* Konten hero ikut tergulir di atas panggung, lalu memudar */}
      <motion.div className="absolute inset-x-0 top-0 z-10" style={{ opacity: heroOpacity }}>
        <HeroSection />
      </motion.div>
    </div>
  );
}
