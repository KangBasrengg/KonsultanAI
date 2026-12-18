"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import HeroSection from "@/components/sections/HeroSection";
import CourtDoorScene, { DOOR } from "@/components/sections/CourtDoorScene";
import CourtBackdrop, { COURT_DIM, COURT_FINAL_SCALE } from "@/components/sections/CourtBackdrop";
import heroBg from "@/components/images/BG.jpg";

/**
 * Intro beranda berbasis scroll, dibuat seperti satu gerakan kamera tanpa potongan:
 * 1. Hero, lalu kamera zoom ke papan "Ruang Sidang Utama" di foto BG.
 * 2. Match cut: papan di adegan pintu muncul tepat di posisi & ukuran papan foto, lalu kamera mundur
 *    sehingga pintu ruang sidang terlihat utuh.
 * 3. Pintu terbuka (rotasi 3D), kamera maju menembus celah pintu. Celahnya berlubang dan foto ruang
 *    sidang sudah ada di belakangnya, jadi yang terlihat di celah = ruangan yang kita masuki.
 * 4. Di dalam ruang sidang, foto digelapkan menjadi latar tetap beranda (GlobalBackground).
 * Hanya transform dan opacity, agar ringan di HP.
 */

// Titik papan nama di foto BG (persentase gambar); object-position memakai nilai yang sama
// sehingga titik ini berada di posisi layar yang sama di semua rasio layar.
const PLAQUE_X = 0.8;
const PLAQUE_Y = 0.87;
const PLAQUE = `${PLAQUE_X * 100}% ${PLAQUE_Y * 100}%`;
const BG_ASPECT = 1376 / 768;
const BG_PLAQUE_WIDTH = 0.18; // lebar papan relatif terhadap lebar foto BG
const DOOR_PLAQUE_WIDTH = 450; // lebar papan di kanvas adegan pintu
const STAGE_W = 1440;
const STAGE_H = 900;

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function HeroScrollIntro() {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState(1);
  const [showSkip, setShowSkip] = useState(false);
  // Ukuran layar terkini untuk perhitungan match cut (diisi ResizeObserver).
  const dims = useRef({ w: 1440, h: 900, s: 1, zoom: 2.6, z0: 1.7 });

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  // Progres disalurkan lewat motion value biasa. Tanpa ini, Framer Motion 12 menyerahkan animasi
  // opacity ke ViewTimeline bawaan browser yang rentangnya tidak cocok dengan kontainer sticky ini.
  const p = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => p.set(v));

  // 1. Hero memudar, foto BG zoom ke papan
  const heroOpacity = useTransform(p, [0.03, 0.18], [1, 0]);
  const bgScale = useTransform(p, (v) => 1 + smooth(range(v, 0.05, 0.4)) * (dims.current.zoom - 1));
  const bgOpacity = useTransform(p, [0.36, 0.46], [1, 0]);
  const vignette = useTransform(p, [0.12, 0.38, 0.42, 0.5], [0, 1, 1, 0]);

  // 2. Match cut ke papan pintu, lalu kamera mundur
  const doorOpacity = useTransform(p, [0.36, 0.46, 0.93, 0.98], [0, 1, 1, 0]);
  const matchT = (v: number) => smooth(range(v, 0.4, 0.58));
  const plaqueZoom = useTransform(p, (v) => dims.current.z0 + (1 - dims.current.z0) * matchT(v));
  const offsetX = useTransform(p, (v) => {
    const { w } = dims.current;
    return (PLAQUE_X * w - w / 2) * (1 - matchT(v));
  });
  const offsetY = useTransform(p, (v) => {
    const { h, s } = dims.current;
    const doorPlaqueY = h - (STAGE_H - DOOR.plaqueY) * s;
    return (PLAQUE_Y * h - doorPlaqueY) * (1 - matchT(v));
  });
  const lampGlow = useTransform(p, [0.5, 0.6], [0, 1]);

  // 3. Pintu terbuka, kamera maju menembus celah (makin cepat, seperti melangkah masuk)
  const leafAngle = useTransform(p, [0.6, 0.76], [0, 78]);
  const lightSpill = useTransform(p, [0.6, 0.76], [0, 1]);
  const push = useTransform(p, (v) => {
    const approach = smooth(range(v, 0.58, 0.74)) * 0.08;
    const t = range(v, 0.72, 0.95);
    return 1 + approach + t * t * t * 5;
  });

  // 4. Ruang sidang di belakang celah, mendekat lebih pelan (parallax), lalu diredupkan
  const courtOpacity = useTransform(p, [0.46, 0.5], [0, 1]);
  const courtScale = useTransform(p, [0.6, 1], [1.02, COURT_FINAL_SCALE]);
  const dim = useTransform(p, [0.9, 1], [0, COURT_DIM]);

  useMotionValueEvent(p, "change", (v) => setShowSkip(v > 0.04 && v < 0.92));

  // Kanvas adegan pintu 1440x900 diskalakan menutupi layar; di layar potret mengikuti lebar pintu.
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      const portrait = w / h < 0.9;
      const s = portrait ? Math.max(w / 600, h / 1300) : Math.max(w / STAGE_W, h / STAGE_H);
      const zoom = portrait ? 1.6 : 2.6;
      // Ukuran papan foto BG di layar setelah zoom, supaya papan pintu muncul dengan ukuran yang sama.
      const bgPlaqueOnScreen = BG_PLAQUE_WIDTH * Math.max(w, h * BG_ASPECT) * zoom;
      const z0 = Math.min(Math.max(bgPlaqueOnScreen / (DOOR_PLAQUE_WIDTH * s), 1), 4);
      dims.current = { w, h, s, zoom, z0 };
      setStageScale(s);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Lompat langsung (tanpa smooth scroll); ujung intro sudah gelap, jadi lompatannya tidak terlihat kasar.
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
    <div ref={containerRef} className="relative h-[380vh] md:h-[480vh]">
      <div ref={stickyRef} className="sticky top-0 h-[100svh] overflow-hidden bg-[#10223b]">
        {/* ruang sidang: paling belakang, terlihat lewat celah pintu */}
        <motion.div className="absolute inset-0" style={{ opacity: courtOpacity, scale: courtScale }}>
          <CourtBackdrop />
        </motion.div>

        {/* adegan pintu */}
        <motion.div className="absolute inset-0" style={{ opacity: doorOpacity }}>
          <motion.div className="absolute inset-0" style={{ x: offsetX, y: offsetY }}>
            <div
              className="absolute bottom-0 left-1/2"
              style={{
                width: STAGE_W,
                height: STAGE_H,
                transform: `translateX(-50%) scale(${stageScale})`,
                transformOrigin: "bottom center",
              }}
            >
              <motion.div className="absolute inset-0" style={{ scale: push, transformOrigin: `${DOOR.cx}px ${DOOR.cy}px` }}>
                <motion.div
                  className="absolute inset-0"
                  style={{ scale: plaqueZoom, transformOrigin: `${DOOR.cx}px ${DOOR.plaqueY}px` }}
                >
                  <CourtDoorScene leafAngle={leafAngle} lampGlow={lampGlow} lightSpill={lightSpill} />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* foto BG hero yang di-zoom ke papan nama */}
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
            background: `radial-gradient(ellipse at ${PLAQUE}, rgba(6,17,31,0) 30%, rgba(6,17,31,0.85) 100%)`,
          }}
        />

        {/* di dalam ruang sidang: diredupkan setara latar tetap beranda */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy" style={{ opacity: dim }} />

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

      {/* konten hero ikut tergulir di atas panggung, lalu memudar */}
      <motion.div className="absolute inset-x-0 top-0 z-10" style={{ opacity: heroOpacity }}>
        <HeroSection />
      </motion.div>
    </div>
  );
}
