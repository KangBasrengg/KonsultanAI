"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Warehouse, Anchor, FileBadge2, ClipboardList, Factory, Ship, ArrowRight } from "lucide-react";

// Kartu pertama dibuat lebih besar: kelayakan gudang adalah keahlian utama legal admin kami.
const services = [
  {
    title: "Verifikasi & Kelayakan Gudang",
    desc: "Menyiapkan dokumen dan kondisi gudang sebelum inspeksi dari kementerian, supaya tidak tertahan di kunjungan pertama.",
    icon: <Warehouse className="w-6 h-6" />,
  },
  {
    title: "Registrasi Kepabeanan",
    desc: "Akses kepabeanan Bea Cukai untuk importir dan eksportir baru.",
    icon: <Anchor className="w-6 h-6" />,
  },
  {
    title: "Persetujuan Impor & Pertek",
    desc: "Pengajuan PI lewat Inatrade/SINSW beserta pertimbangan teknis kementerian terkait.",
    icon: <FileBadge2 className="w-6 h-6" />,
  },
  {
    title: "Tanda Daftar Gudang",
    desc: "Pendaftaran gudang usaha lewat OSS.",
    icon: <ClipboardList className="w-6 h-6" />,
  },
  {
    title: "Kawasan Berikat & PLB",
    desc: "Pendampingan perizinan fasilitas kepabeanan untuk gudang dan pabrik.",
    icon: <Factory className="w-6 h-6" />,
  },
];

export default function EksporImporSection() {
  return (
    <section id="ekspor-impor" className="py-24 relative z-10 scroll-mt-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <div className="flex-1 space-y-6 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold"
            >
              <Ship className="w-7 h-7" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-2xl lg:text-4xl font-bold text-putih leading-tight"
            >
              Ekspor-Impor & <br />
              <span className="text-gold">Kelayakan Gudang</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-putih/60 text-sm md:text-base leading-relaxed max-w-lg"
            >
              Izin impor sering tertahan karena satu syarat kecil: KBLI tidak cocok, pertek belum terbit, atau gudang belum
              diverifikasi. Admin kami memetakan syaratnya sesuai komoditas Anda, lalu mendampingi pengurusannya di setiap instansi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/chat" className="btn-primary group inline-flex">
                Diskusikan Kebutuhan Impor
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-5">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`p-6 rounded-2xl border transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-[0_15px_30px_-10px_rgba(212,175,55,0.2)] ${
                  idx === 0
                    ? "sm:col-span-2 bg-gold/5 border-gold/30 hover:border-gold/50"
                    : "bg-navy-light/30 border-gold/10 hover:border-gold/30 hover:bg-gold/5"
                }`}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-gold mb-4 bg-gold/10 group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className={`font-bold mb-2 text-putih ${idx === 0 ? "text-lg md:text-xl" : "text-base"}`}>{service.title}</h3>
                <p className="text-putih/60 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
