import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VideoGrid } from "@/components/VideoGrid";

export const metadata: Metadata = {
  title: "Proyek & Studi Kasus — Jasa Bongkar & Renovasi Bali",
  description:
    "Dokumentasi proyek dan studi kasus pembongkaran vila, refurbishment hotel, serta pembersihan gedung komersial di Bali oleh RenovaBali.",
  alternates: {
    canonical: "/proyek",
  },
};

const CASE_STUDIES = [
  {
    num: "01",
    title: "Bongkar & Renovasi Total Villa",
    location: "Canggu, Badung • 340 m²",
    img: "/images/proyek-bongkar-renovasi-villa-canggu.webp",
    alt: "Proyek pembongkaran dan renovasi total villa di Canggu, Badung",
    challenge: "Akses gang sempit (2,8 m) yang bersebelahan langsung dengan vila aktif.",
    method: "Soft strip-out manual, penyelamatan kayu ulin, mini breaker, dan angkutan truk engkel terjadwal.",
    result: "Lahan bersih dalam 14 hari kerja tanpa keluhan lingkungan, dilanjutkan renovasi 4 kamar tidur.",
    href: "/bongkar-villa-bali",
  },
  {
    num: "02",
    title: "Refurbishment Sayap Hotel",
    location: "Nusa Dua, Bali • 24 Unit Kamar (1.180 m²)",
    img: "/images/proyek-refurbishment-hotel-nusa-dua.webp",
    alt: "Pekerjaan refurbishment sayap hotel di Nusa Dua, Bali",
    challenge: "Resor tetap beroperasi sebagian selama pekerjaan renovasi kamar mandi dan interior.",
    method: "Partisi kedap debu & akustik, mock-up room approval, serta flood-test waterproofing 24 jam.",
    result: "Seluruh 24 kamar diserahterimakan bertahap sesuai jadwal pra-musim ramai.",
    href: "/hotel-refurbishment-bali",
  },
  {
    num: "03",
    title: "Pembersihan Gedung Komersial",
    location: "Sunset Road, Kuta • 3 Lantai Beton (650 m²)",
    img: "/images/proyek-pembersihan-gedung-komersial-kuta.webp",
    alt: "Pembongkaran gedung komersial 3 lantai di Sunset Road, Kuta",
    challenge: "Lokasi di koridor lalu lintas padat dengan bangunan komersial aktif di sisi kanan-kiri.",
    method: "Top-down demolition, pagar hoarding penuh, pemilahan besi tulangan, dan hauling malam hari.",
    result: "Struktur bersih hingga sub-grade siap untuk pekerjaan pondasi baru.",
    href: "/commercial-building-demolition-bali",
  },
];

export default function ProyekPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14171A]">
      <Navbar />

      <main className="flex-1">
        <section className="w-full px-6 sm:px-12 lg:px-16 py-16 lg:py-20 bg-white border-b border-neutral-200">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B87333] mb-3">
            STUDI KASUS &amp; DOKUMENTASI
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#14171A]">
            Proyek Pembongkaran &amp; Renovasi di Bali
            <span className="text-[#B87333]">.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
            Ringkasan tantangan lapangan, metode kerja, serta hasil akhir dari
            proyek residensial, perhotelan, dan komersial yang kami tangani.
          </p>
        </section>

        <section className="w-full px-6 sm:px-12 lg:px-16 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.num}
                className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="relative h-60 w-full">
                  <Image src={cs.img} alt={cs.alt} fill className="object-cover" />
                  <span className="absolute top-4 left-4 bg-white/95 text-[#14171A] text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md">
                    {cs.num}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B87333]">
                      {cs.location}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl text-[#14171A]">
                      {cs.title}
                    </h2>
                    <dl className="mt-4 space-y-2.5 text-xs text-neutral-600">
                      <div>
                        <dt className="font-semibold text-[#14171A]">Tantangan:</dt>
                        <dd>{cs.challenge}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#14171A]">Metode:</dt>
                        <dd>{cs.method}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#14171A]">Hasil:</dt>
                        <dd>{cs.result}</dd>
                      </div>
                    </dl>
                  </div>
                  <Link
                    href={cs.href}
                    className="pt-4 border-t border-neutral-200 text-xs font-semibold tracking-[0.12em] uppercase text-[#14171A] hover:text-[#B87333]"
                  >
                    Lihat Layanan Terkait →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="w-full px-6 sm:px-12 lg:px-16 py-14 bg-white border-t border-neutral-200">
          <h2 className="font-serif text-3xl text-[#14171A] mb-8">
            Video Dokumentasi Lapangan
          </h2>
          <VideoGrid />
        </section>
      </main>

      <Footer />
    </div>
  );
}
