"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";
import ruangSidang from "@/components/images/ruang-sidang.jpg";

/**
 * Adegan pintu "Ruang Sidang Utama" dalam kanvas tetap 1440x900.
 * Semua ukuran memakai koordinat kanvas ini (sama dengan storyboard di Figma),
 * lalu kanvasnya diskalakan oleh HeroScrollIntro agar menutupi layar.
 */

type Props = {
  leafAngle: MotionValue<number>; // 0 = tertutup, 75 = terbuka penuh
  lampGlow: MotionValue<number>;
  lightSpill: MotionValue<number>;
};

// Grading warna foto: diredam agar menyatu dengan palet navy-emas.
export const COURT_PHOTO_FILTER = "saturate(0.72) brightness(0.86) contrast(1.1) hue-rotate(-6deg)";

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
        background: left
          ? "linear-gradient(90deg, #4a2a16, #5c351d)"
          : "linear-gradient(90deg, #5c351d, #4a2a16)",
        boxShadow: "inset 0 0 0 2px #1a0e06",
        backfaceVisibility: "visible",
      }}
    >
      {/* ornamen lengkung */}
      <div
        className="absolute top-10 h-[60px] w-[134px] border border-[#d4af37]/35"
        style={{
          left: left ? 54 : 42,
          borderTopLeftRadius: left ? 67 : 0,
          borderTopRightRadius: left ? 0 : 67,
          borderBottom: "none",
        }}
      />
      <div
        className="absolute top-[120px] h-[170px] w-[174px] rounded border-[1.5px] border-[#d4af37]/50 bg-[#3a2112]/70"
        style={{ left: left ? 34 : 22 }}
      />
      <div
        className="absolute top-[320px] h-[190px] w-[174px] rounded border-[1.5px] border-[#d4af37]/50 bg-[#3a2112]/70"
        style={{ left: left ? 34 : 22 }}
      />
      {/* gagang */}
      <div
        className="absolute top-[300px] h-24 w-2.5 rounded-full"
        style={{ left: left ? 206 : 14, background: "linear-gradient(90deg, #aa8c2c, #f3e5ab, #aa8c2c)" }}
      />
    </motion.div>
  );
}

export default function CourtDoorScene({ leafAngle, lampGlow, lightSpill }: Props) {
  return (
    <div
      className="absolute inset-0"
      style={{ background: "linear-gradient(180deg, #10223b 0%, #081426 75%, #050d18 100%)" }}
    >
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
      <div aria-hidden="true" className="absolute left-0 top-[740px] h-2.5 w-full bg-[#aa8c2c]/50" />
      {/* lantai */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-[750px] h-[150px] w-full"
        style={{ background: "linear-gradient(180deg, #1a1410, #06111f)" }}
      />

      {/* lampu dinding */}
      {[360, 1080].map((x) => (
        <div key={x} aria-hidden="true">
          <motion.div
            className="absolute top-[250px] h-[280px] w-[280px] rounded-full"
            style={{
              left: x - 140,
              opacity: lampGlow,
              background: "radial-gradient(closest-side, rgba(243,229,171,0.38), rgba(243,229,171,0))",
            }}
          />
          <div
            className="absolute top-[360px] h-[54px] w-5 rounded-full"
            style={{ left: x - 10, background: "linear-gradient(180deg, #f3e5ab, #d4af37)" }}
          />
          <div className="absolute top-[410px] h-2.5 w-9 rounded-sm bg-[#aa8c2c]" style={{ left: x - 18 }} />
        </div>
      ))}

      {/* kusen pintu */}
      <div
        aria-hidden="true"
        className="absolute left-[450px] top-[170px] h-[580px] w-[540px] border-[3px] border-[#d4af37]/85"
        style={{
          borderRadius: "270px 270px 0 0",
          background: "linear-gradient(90deg, #2a170c, #3d2414, #2a170c)",
        }}
      >
        <div
          className="absolute left-[15px] top-[15px] h-[562px] w-[504px] border-[1.5px] border-[#d4af37]/45"
          style={{ borderRadius: "252px 252px 0 0", borderBottom: "none" }}
        />
      </div>

      {/* celah pintu: ruang sidang terlihat di belakang daun pintu */}
      <div
        className="absolute left-[490px] top-[210px] h-[540px] w-[460px] overflow-hidden bg-[#03080f]"
        style={{ borderRadius: "230px 230px 0 0" }}
      >
        <Image
          src={ruangSidang}
          alt=""
          fill
          sizes="460px"
          className="object-cover"
          style={{ objectPosition: "50% 45%", filter: COURT_PHOTO_FILTER }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(11,26,46,0.35), rgba(11,26,46,0.05) 50%, rgba(212,175,55,0.12))" }}
        />
      </div>

      {/* daun pintu (3D) */}
      <div className="absolute left-[490px] top-[210px] h-[540px] w-[460px]" style={{ perspective: 1400 }}>
        <DoorLeaf side="left" angle={leafAngle} />
        <DoorLeaf side="right" angle={leafAngle} />
      </div>

      {/* cahaya dari ruang sidang ke lantai */}
      <motion.div
        aria-hidden="true"
        className="absolute left-[420px] top-[690px] h-[220px] w-[600px] rounded-full"
        style={{
          opacity: lightSpill,
          background: "radial-gradient(closest-side, rgba(243,229,171,0.5), rgba(243,229,171,0))",
        }}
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
