"use client";

import { motion } from "framer-motion";
import { ArrowRight, Scale, Building2, Ship } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero-section">
      {/* Background decorations - refined for a less generic look */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="hero-bg-top" />
        <div className="hero-bg-glow" />
      </div>

      <div className="hero-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-content"
        >
          <h1 className="hero-title">
            Urus Legalitas & Izin Usaha Anda <span className="hero-title-highlight">Sampai Beres</span>
          </h1>

          <p className="hero-description">
            Tim legal admin kami mengurus pendirian PT, izin OSS, sampai dokumen ekspor-impor dan kelayakan gudang. Punya masalah hukum sehari-hari? Tanyakan dulu ke asisten AI yang merujuk pada peraturan yang berlaku.
          </p>

          <div className="hero-buttons-wrapper">
            <Link
              href="/chat"
              className="btn-primary group"
            >
              Konsultasikan dengan Admin
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/konsultasi"
              className="btn-secondary"
            >
              Tanya AI Sekarang
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-features-grid"
        >
          {[
            { icon: <Building2 className="w-5 h-5" />, title: "Legalitas & Perizinan", desc: "PT, CV, NIB, OSS, merek, halal" },
            { icon: <Ship className="w-5 h-5" />, title: "Ekspor-Impor & Gudang", desc: "Kepabeanan, PI, kelayakan gudang" },
            { icon: <Scale className="w-5 h-5" />, title: "Asisten Hukum AI", desc: "Tanya masalah hukum kapan saja" },
          ].map((feature, idx) => (
            <div key={idx} className="hero-feature-card">
              <div className="hero-feature-icon">
                {feature.icon}
              </div>
              <h2 className="hero-feature-title">{feature.title}</h2>
              <p className="hero-feature-desc">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

