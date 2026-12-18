"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

/**
 * Adegan pintu "Ruang Sidang Utama" dalam kanvas tetap 1440x900 (sama dengan storyboard Figma).
 * Celah pintu sengaja BERLUBANG: foto ruang sidang layar penuh berada di belakang adegan ini,
 * sehingga saat kamera maju menembus pintu, yang terlihat di celah adalah foto yang sama
 * dan perpindahannya tidak terpotong.
 */

type Props = {
  leafAngle: MotionValue<number>; // 0 = tertutup, 75 = terbuka penuh
  lampGlow: MotionValue<number>;
  lightSpill: MotionValue<number>;
};

// Grading warna foto: diredam agar menyatu dengan palet navy-emas.
export const COURT_PHOTO_FILTER = "saturate(0.72) brightness(0.86) contrast(1.1) hue-rotate(-6deg)";

// Geometri pintu (koordinat kanvas). Pusat lengkung di y=440.
export const DOOR = { cx: 720, cy: 480, plaqueY: 125 };

// Dinding diperpanjang jauh ke luar kanvas agar layar potret tetap tertutup.
const WALL = "M-3000 -3000H4440V750H-3000Z M450 750V440A270 270 0 0 1 990 440V750Z";
const CASING = "M450 750V440A270 270 0 0 1 990 440V750Z M490 750V440A230 230 0 0 1 950 440V750Z";
const CASING_OUTER = "M450 750V440A270 270 0 0 1 990 440V750";
const CASING_TRIM = "M468 750V440A252 252 0 0 1 972 440V750";
const OPENING_EDGE = "M490 750V440A230 230 0 0 1 950 440V750";

const WALL_PANELS = [60, 190, 320, 1000, 1130, 1260];

function DoorLeaf({ side, angle }: { side: "left" | "right"; angle: MotionValue<number> }) {
  const left = side === "left";
  // Kedua daun berayun ke arah penonton: kiri berputar negatif, kanan positif.
  const rotateY = useTransform(angle, (v) => (left ? -v : v));
  return (
    <motion.div
      aria-hidden="true"
      className="absolute top-0 h-[540px] w-[230px] overflow-hidden"
      style={{
        left: left ? 0 : 230,
        rotateY,
        transformOrigin: left ? "left center" : "right center",
        borderTopLeftRadius: left ? 230 : 0,
        borderTopRightRadius: left ? 0 : 230,
        background: left ? "linear-gradient(90deg, #4a2a16, #5c351d)" : "linear-gradient(90deg, #5c351d, #4a2a16)",
        boxShadow: "inset 0 0 0 2px #1a0e06",
      }}
    >
      <div
        className="absolute top-10 h-[60px] w-[134px] border border-b-0 border-[#d4af37]/35"
        style={{ left: left ? 54 : 42, borderTopLeftRadius: left ? 67 : 0, borderTopRightRadius: left ? 0 : 67 }}
      />
      <div className="absolute top-[120px] h-[170px] w-[174px] rounded border-[1.5px] border-[#d4af37]/50 bg-[#3a2112]/70" style={{ left: left ? 34 : 22 }} />
      <div className="absolute top-[320px] h-[190px] w-[174px] rounded border-[1.5px] border-[#d4af37]/50 bg-[#3a2112]/70" style={{ left: left ? 34 : 22 }} />
      <div
        className="absolute top-[300px] h-24 w-2.5 rounded-full"
        style={{ left: left ? 206 : 14, background: "linear-gradient(90deg, #aa8c2c, #f3e5ab, #aa8c2c)" }}
      />
    </motion.div>
  );
}

export default function CourtDoorScene({ leafAngle, lampGlow, lightSpill }: Props) {
  return (
    <div className="absolute inset-0">
      {/* dinding + kusen (berlubang di celah pintu) */}
      <svg aria-hidden="true" className="absolute inset-0 overflow-visible" width={1440} height={900} viewBox="0 0 1440 900">
        <defs>
          <linearGradient id="dinding" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#10223b" />
            <stop offset="1" stopColor="#081426" />
          </linearGradient>
          <linearGradient id="kayu" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2a170c" />
            <stop offset="0.5" stopColor="#3d2414" />
            <stop offset="1" stopColor="#2a170c" />
          </linearGradient>
          <linearGradient id="lantai" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a1410" />
            <stop offset="1" stopColor="#06111f" />
          </linearGradient>
        </defs>
        <path d={WALL} fill="url(#dinding)" fillRule="evenodd" />
        <rect x={-3000} y={740} width={7440} height={10} fill="#aa8c2c" opacity={0.5} />
        <rect x={-3000} y={750} width={7440} height={3000} fill="url(#lantai)" />
        <path d={CASING} fill="url(#kayu)" fillRule="evenodd" />
        <path d={CASING_OUTER} fill="none" stroke="#d4af37" strokeOpacity={0.85} strokeWidth={3} />
        <path d={CASING_TRIM} fill="none" stroke="#d4af37" strokeOpacity={0.45} strokeWidth={1.5} />
        <path d={OPENING_EDGE} fill="none" stroke="#120a05" strokeWidth={4} />
      </svg>

      {/* panel dinding */}
      {WALL_PANELS.map((x) => (
        <div
          key={x}
          aria-hidden="true"
          className="absolute top-[260px] h-[470px] w-[110px] rounded-md border border-[#d4af37]/[0.18] bg-[#16263e]/55"
          style={{ left: x }}
        >
          <div className="absolute left-3.5 top-5 h-[180px] w-[82px] rounded border border-[#d4af37]/[0.12] bg-navy/35" />
          <div className="absolute left-3.5 top-[230px] h-[220px] w-[82px] rounded border border-[#d4af37]/[0.12] bg-navy/35" />
        </div>
      ))}

      {/* lampu dinding */}
      {[360, 1080].map((x) => (
        <div key={x} aria-hidden="true">
          <motion.div
            className="absolute top-[250px] h-[280px] w-[280px] rounded-full"
            style={{ left: x - 140, opacity: lampGlow, background: "radial-gradient(closest-side, rgba(243,229,171,0.38), rgba(243,229,171,0))" }}
          />
          <div className="absolute top-[360px] h-[54px] w-5 rounded-full" style={{ left: x - 10, background: "linear-gradient(180deg, #f3e5ab, #d4af37)" }} />
          <div className="absolute top-[410px] h-2.5 w-9 rounded-sm bg-[#aa8c2c]" style={{ left: x - 18 }} />
        </div>
      ))}

      {/* daun pintu (3D) di dalam celah */}
      <div className="absolute left-[490px] top-[210px] h-[540px] w-[460px]" style={{ perspective: 1400 }}>
        <DoorLeaf side="left" angle={leafAngle} />
        <DoorLeaf side="right" angle={leafAngle} />
      </div>

      {/* cahaya dari ruang sidang jatuh ke lantai */}
      <motion.div
        aria-hidden="true"
        className="absolute left-[420px] top-[700px] h-[220px] w-[600px] rounded-full"
        style={{ opacity: lightSpill, background: "radial-gradient(closest-side, rgba(243,229,171,0.5), rgba(243,229,171,0))" }}
      />

      {/* papan nama: teks asli, tetap tajam saat di-zoom */}
      <div className="absolute left-1/2 top-[92px] -translate-x-1/2">
        <p
          className="whitespace-nowrap rounded-md border-2 border-[#7a6420] px-9 py-3.5 font-display text-[30px] font-semibold tracking-[0.08em] text-navy"
          style={{
            background: "linear-gradient(180deg, #f3e5ab, #d4af37 45%, #aa8c2c)",
            boxShadow: "0 8px 18px rgba(0,0,0,0.5), 0 0 30px rgba(212,175,55,0.35)",
          }}
        >
          RUANG SIDANG UTAMA
        </p>
      </div>
    </div>
  );
}
