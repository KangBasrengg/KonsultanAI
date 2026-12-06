"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, FilePen, BadgeCheck, FileCheck2, ShieldCheck, ClipboardList, Landmark, ScrollText, ArrowRight } from "lucide-react";

// Daftar layanan legal admin. Harga belum ditampilkan sampai tarifnya dikonfirmasi legal admin.
export default function Features() {
  const services = [
    {
      title: "Pendirian PT, PT Perorangan & CV",
      desc: "Dari pengecekan nama, akta notaris, sampai SK Kemenkumham dan NIB.",
      icon: <Building2 className="w-6 h-6" />
    },
    {
      title: "Yayasan & Perkumpulan",
      desc: "Akta pendirian dan pengesahan badan hukum di Kemenkumham.",
      icon: <Landmark className="w-6 h-6" />
    },
    {
      title: "Akta Perubahan",
      desc: "Ganti direksi atau pemegang saham, tambah KBLI, dan perubahan modal.",
      icon: <FilePen className="w-6 h-6" />
    },
    {
      title: "NIB & Perizinan OSS-RBA",
      desc: "Pemilihan KBLI yang tepat, NIB, sertifikat standar, dan izin usaha.",
      icon: <FileCheck2 className="w-6 h-6" />
    },
    {
      title: "Halal, PIRT, BPOM & SNI",
      desc: "Sertifikasi dan izin edar untuk produk pangan, kosmetik, dan barang wajib SNI.",
      icon: <BadgeCheck className="w-6 h-6" />
    },
    {
      title: "Pendaftaran Merek",
      desc: "Penelusuran merek serupa dan pengajuan permohonan ke DJKI.",
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      title: "Laporan LKPM & Kepatuhan",
      desc: "Laporan penanaman modal tiap triwulan dan pengingat masa berlaku izin.",
      icon: <ClipboardList className="w-6 h-6" />
    },
    {
      title: "Draf Perjanjian Usaha",
      desc: "Perjanjian kerja sama, sewa, jual beli, dan perjanjian kerja.",
      icon: <ScrollText className="w-6 h-6" />
    },
  ];

  return (
    <section id="layanan" className="py-20 relative z-10 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-4xl font-bold mb-3 text-putih">Layanan <span className="text-gold">Legal Admin</span></h2>
          <p className="text-putih/60 text-sm md:text-base">
            Setiap berkas dipegang satu admin dari awal sampai selesai. Biaya dihitung setelah admin memeriksa kebutuhan dan dokumen yang sudah Anda miliki.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="p-5 rounded-xl bg-navy-light/30 border border-gold/10 hover:border-gold/30 hover:-translate-y-1.5 hover:scale-[1.01] hover:bg-gold/5 hover:shadow-[0_15px_30px_-10px_rgba(212,175,55,0.2)] transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-gold mb-3.5 bg-gold/10 group-hover:scale-105 group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-base font-bold mb-1.5 text-putih">{service.title}</h3>
              <p className="text-putih/60 text-xs sm:text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/chat" className="btn-primary group">
            Konsultasikan dengan Admin
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/konsultasi" className="btn-secondary">
            Tanya AI Dulu
          </Link>
        </div>
      </div>
    </section>
  );
}
