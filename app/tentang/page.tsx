import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppForm } from "@/components/WhatsAppForm";

export const metadata: Metadata = {
  title: "Tentang RenovaBali — Kontraktor Jasa Bongkar & Renovasi Bali",
  description:
    "Profil RenovaBali: kontraktor spesialis pembongkaran terkendali, pembersihan lahan, dan renovasi vila, hotel, serta bangunan komersial di Bali.",
  alternates: {
    canonical: "/tentang",
  },
};

export default function TentangPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14171A]">
      <Navbar />

      <main className="flex-1">
        <section className="w-full px-6 sm:px-12 lg:px-16 py-16 lg:py-24 bg-white border-b border-neutral-200">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B87333] mb-4">
              PROFIL PERUSAHAAN
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-[#14171A]">
              Satu Kontraktor Terpadu dari Pembongkaran hingga Transformasi
              <span className="text-[#B87333]">.</span>
            </h1>
            <p className="mt-6 text-base text-neutral-600 leading-relaxed">
              RenovaBali berbasis di Denpasar, Bali (Jalan Glogor Carik Gg
              Tanjung No 58) dan melayani pemilik vila, manajemen hotel, serta
              developer properti komersial. Kami menggabungkan divisi
              pembongkaran terkendali dan divisi renovasi dalam satu komando
              teknis agar proyek berjalan tanpa jeda antar-vendor.
            </p>
          </div>
        </section>

        <section className="w-full border-b border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative overflow-hidden min-h-[380px]">
              <Image
                src="/images/standar-k3-konstruksi-bali.webp"
                alt="Standar keselamatan K3 dan pengawasan proyek RenovaBali"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 bg-white p-8 sm:p-14 flex flex-col justify-center">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-3">
                STANDAR OPERASIONAL
              </p>
              <h2 className="font-serif text-3xl text-[#14171A]">
                Dokumen Kerja, K3 &amp; Cakupan Wilayah
              </h2>
              <ul className="mt-6 space-y-4 text-sm text-neutral-600">
                <li>
                  <strong className="text-[#14171A]">Dokumen Pra-Kerja:</strong>{" "}
                  Survei kondisi eksisting, Method Statement tertulis, serta
                  Rencana Anggaran Biaya (BOQ) dengan daftar inclusions &amp;
                  exclusions.
                </li>
                <li>
                  <strong className="text-[#14171A]">Keselamatan &amp; Lingkungan:</strong>{" "}
                  Pemasangan pagar pengaman (hoarding), jaring debu, penyiraman
                  berkala, serta koordinasi jam kerja dengan Banjar setempat.
                </li>
                <li>
                  <strong className="text-[#14171A]">Area Layanan Inti:</strong>{" "}
                  Denpasar, Badung (Canggu, Seminyak, Kuta, Jimbaran, Nusa Dua,
                  Uluwatu), Gianyar (Ubud), dan Tabanan. Untuk Karangasem,
                  Buleleng, Klungkung, dan Jembrana dilayani berdasarkan skala
                  kontrak proyek.
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  href="/proyek"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#14171A] hover:text-[#B87333]"
                >
                  <span>Lihat Studi Kasus Proyek</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="w-full bg-[#14171A] text-white px-6 sm:px-12 lg:px-16 py-16">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D98A2B] mb-2">
                HUBUNGI TIM TEKNIS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Jadwalkan Survei Lokasi di Bali
              </h2>
              <p className="mt-3 text-sm text-neutral-300 max-w-lg">
                Jalan Glogor Carik Gg Tanjung No 58, Denpasar • +62 811-2544-8833
              </p>
            </div>
            <WhatsAppForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
