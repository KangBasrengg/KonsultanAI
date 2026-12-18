"use client";

import { motion } from "framer-motion";
import { Briefcase, Scale, Ship, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function UserGuideSection() {
  const guides = [
    {
      title: "Mau Bikin atau Urus Izin Usaha?",
      desc: "Pendirian PT dan CV, NIB dan KBLI, sertifikat halal, BPOM, sampai pendaftaran merek. Tim legal admin kami yang mengerjakan berkasnya.",
      icon: <Briefcase className="w-5 h-5 md:w-6 md:h-6" />,
      href: "/#layanan",
      cta: "Lihat Layanan Legal Admin",
    },
    {
      title: "Usaha Ekspor-Impor?",
      desc: "Registrasi kepabeanan, persetujuan impor dan pertek, sampai persiapan kelayakan gudang sebelum inspeksi kementerian.",
      icon: <Ship className="w-5 h-5 md:w-6 md:h-6" />,
      href: "/#ekspor-impor",
      cta: "Lihat Layanan Ekspor-Impor",
    },
    {
      title: "Punya Masalah Hukum?",
      desc: "Sengketa, penipuan, gaji ditahan, atau masalah sehari-hari lainnya? Ceritakan ke asisten AI, lalu cari advokat di KonsultanAI bila perlu pendampingan.",
      icon: <Scale className="w-5 h-5 md:w-6 md:h-6" />,
      href: "/konsultasi",
      cta: "Tanya AI Sekarang",
    }
  ];

  return (
    <section id="pilih-layanan" className="py-16 md:py-20 relative z-10 scroll-mt-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-putih">Pilih Layanan <span className="text-gold">Sesuai Kebutuhan</span></h2>
          <p className="text-putih/60 text-sm md:text-base">Dari urusan berkas usaha sampai pertanyaan hukum sehari-hari, pilih jalur yang paling sesuai dengan kebutuhan Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides.map((guide, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <Link href={guide.href} className="block h-full group">
                <div className="flex flex-col h-full p-6 md:p-8 rounded-2xl bg-navy-light/40 border border-gold/10 backdrop-blur-sm transition-all duration-300 transform group-hover:-translate-y-2 group-hover:scale-[1.02] group-hover:bg-gold/5 group-hover:border-gold/30 group-hover:shadow-[0_20px_40px_-15px_rgba(212,175,55,0.25)]">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-gold/10 text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                    {guide.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-putih mb-3">{guide.title}</h3>
                  <p className="text-putih/60 text-sm leading-relaxed mb-6 flex-1">{guide.desc}</p>
                  
                  <div className="flex items-center gap-2 font-semibold text-gold text-sm mt-auto group-hover:text-gold-light transition-colors">
                    {guide.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
