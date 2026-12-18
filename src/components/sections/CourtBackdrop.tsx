import Image from "next/image";
import ruangSidang from "@/components/images/ruang-sidang.jpg";
import { COURT_PHOTO_FILTER } from "@/components/sections/CourtDoorScene";

/**
 * Foto ruang sidang yang sudah di-grading, dipakai di dua tempat dengan tampilan identik:
 * akhir intro scroll (HeroScrollIntro) dan latar tetap beranda (GlobalBackground).
 * Karena keduanya sama persis, pergantian dari panggung intro ke latar tetap tidak terlihat.
 */

// Skala akhir zoom intro; latar tetap memakai skala yang sama.
export const COURT_FINAL_SCALE = 1.25;
// Kegelapan latar di belakang konten agar teks section tetap terbaca.
export const COURT_DIM = 0.72;

export default function CourtBackdrop({ priority = false }: { priority?: boolean }) {
  return (
    <>
      <Image
        src={ruangSidang}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: "50% 45%", filter: COURT_PHOTO_FILTER }}
      />
      <div className="absolute inset-0 bg-navy/30" />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(11,26,46,0.55), rgba(11,26,46,0.1) 35%, rgba(11,26,46,0.7))" }}
      />
    </>
  );
}
