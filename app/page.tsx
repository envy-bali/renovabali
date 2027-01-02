import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { VideoGrid } from "@/components/VideoGrid";

const STATS = [
  {
    num: "120+",
    label: "Proyek Selesai",
    desc: "Pembongkaran terkendali & renovasi vila, hotel, dan komersial di seluruh Bali.",
    dark: false,
  },
  {
    num: "15 Thn",
    label: "Pengalaman Lapangan",
    desc: "Menangani proyek konstruksi, pembersihan lahan, dan struktur di kawasan padat.",
    dark: false,
  },
  {
    num: "98%",
    label: "Klien Berkelanjutan",
    desc: "Mempercayakan proyek lanjutan dari tahap bongkar hingga bangun ulang.",
    dark: false,
  },
  {
    num: "100+",
    label: "Tim & Operator Lapangan",
    desc: "Tenaga sipil, operator alat berat, dan pengawas keselamatan K3 proyek.",
    dark: false,
  },
];

const FEATURED_PROJECTS = [
  {
    num: "01",
    title: "Bongkar & Renovasi Total Villa",
    location: "Canggu, Badung",
    scope: "4 Kamar Tidur • 340 m²",
    href: "/bongkar-villa-bali",
    img: "/images/proyek-bongkar-renovasi-villa-canggu.webp",
    alt: "Proyek pembongkaran dan renovasi total villa di Canggu, Badung",
  },
  {
    num: "02",
    title: "Refurbishment Sayap Hotel",
    location: "Nusa Dua, Bali",
    scope: "24 Unit Kamar • 1.180 m²",
    href: "/hotel-refurbishment-bali",
    img: "/images/proyek-refurbishment-hotel-nusa-dua.webp",
    alt: "Pekerjaan refurbishment dan pembaruan sayap hotel di Nusa Dua, Bali",
  },
  {
    num: "03",
    title: "Pembersihan Gedung Komersial",
    location: "Sunset Road, Kuta",
    scope: "3 Lantai Beton • 650 m²",
    href: "/commercial-building-demolition-bali",
    img: "/images/proyek-pembersihan-gedung-komersial-kuta.webp",
    alt: "Pembersihan dan pembongkaran struktur gedung komersial 3 lantai di Sunset Road, Kuta",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "RenovaBali",
    url: "https://www.renovabali.com",
    image: "https://www.renovabali.com/images/hero-demolition.webp",
    description:
      "Kontraktor jasa bongkar bangunan, pembongkaran terkendali, dan renovasi total vila, hotel, serta bangunan komersial di Bali.",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Bali, Indonesia",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jalan Glogor Carik Gg Tanjung No 58",
      addressLocality: "Denpasar",
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    telephone: "+6281125448833",
    email: "heru.mul75@gmail.com",
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14171A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION (FULL-WIDE ARCHITECTURAL) */}
        <section className="w-full border-b border-neutral-200">
          <div className="relative w-full overflow-hidden min-h-[580px] sm:min-h-[680px] lg:min-h-[720px] flex items-center">
            <Image
              src="/images/hero-demolition.webp"
              alt="Proses pembongkaran bangunan dengan excavator dan pengaman proyek di Bali"
              fill
              priority
              unoptimized
              fetchPriority="high"
              sizes="100vw"
              quality={65}
              className="object-cover object-bottom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/95 via-[#FAF9F6]/65 to-transparent" />
            <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 py-20">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B87333] mb-4">
                  BALI • JASA BONGKAR &amp; TRANSFORMASI
                </p>
                <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.08] text-[#14171A]">
                  Jasa Bongkar Bangunan dan Renovasi Villa, Hotel di Bali
                  <span className="text-[#B87333]">.</span>
                </h1>
                <p className="mt-5 text-sm sm:text-base text-neutral-700 leading-relaxed max-w-lg">
                  Dari pembongkaran terkendali hingga transformasi bangunan siap
                  huni—aman, terjadwal, dan bersih total.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-3 bg-[#14171A] text-white text-xs font-semibold tracking-[0.14em] uppercase px-7 py-3.5 rounded-md hover:bg-[#B87333] transition-colors"
                  >
                    <span>Konsultasi Gratis</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/#keywords"
                    className="inline-flex items-center gap-2 border border-[#14171A]/25 bg-white/80 backdrop-blur-xs text-[#14171A] text-xs font-semibold tracking-[0.14em] uppercase px-6 py-3.5 rounded-md hover:border-[#14171A] transition-colors"
                  >
                    Lihat Layanan
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US / FULL-BLEED SPLIT */}
        <section id="about" className="w-full border-b border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left full-bleed architectural photo */}
            <div className="lg:col-span-6 relative overflow-hidden min-h-[400px] lg:min-h-[500px]">
              <Image
                src="/images/pembongkaran-villa-bali.webp"
                alt="Proses pembongkaran terkendali bangunan villa di Bali"
                fill
                className="object-cover object-bottom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="relative z-10 h-full p-7 flex flex-col justify-between">
                <span className="self-start bg-white/95 text-[#14171A] text-[11px] font-semibold tracking-[0.14em] uppercase px-4 py-2 rounded-md">
                  Mengapa Memilih Kami
                </span>
                <div className="max-w-md text-white">
                  <p className="font-serif text-2xl sm:text-3xl leading-snug">
                    Satu kontraktor terpadu dari pembongkaran hingga serah terima
                    bangunan baru.
                  </p>
                </div>
              </div>
            </div>

            {/* Right sambutan / welcome statement */}
            <div className="lg:col-span-6 bg-white p-8 sm:p-14 lg:p-16 flex flex-col justify-between min-h-[400px] lg:min-h-[500px]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-4">
                  SELAMAT DATANG DI RENOVABALI
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15] text-[#14171A]">
                  Membongkar yang Lama, Menyiapkan Ruang untuk Nilai Baru
                  <span className="text-[#B87333]">.</span>
                </h2>
                <p className="mt-5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Di Bali, proyek pembongkaran dan renovasi sering terhambat oleh
                  akses jalan sempit, koordinasi lingkungan, serta vendor yang
                  terpisah antara tim bongkar dan tim bangun.
                </p>
                <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  RenovaBali hadir sebagai satu kontraktor terpadu—menangani
                  pembongkaran vila, hotel, dan bangunan komersial secara
                  terkendali hingga lahan bersih atau siap masuk ke tahap
                  renovasi total.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-neutral-200 flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-500">
                  Berbasis di Denpasar • Area Utama: Badung, Denpasar, Gianyar &amp; Tabanan (Seluruh Bali sesuai skala proyek)
                </span>
                <Link
                  href="/jasa-bongkar-bangunan-bali"
                  className="text-xs font-semibold tracking-[0.12em] uppercase text-[#14171A] hover:text-[#B87333] transition-colors"
                >
                  Pelajari Metode →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ALTERNATING SECTION: TEXT LEFT, FULL-BLEED IMAGE RIGHT */}
        <section className="w-full border-b border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left text panel */}
            <div className="lg:col-span-6 bg-white text-[#14171A] p-8 sm:p-14 lg:p-16 flex flex-col justify-between min-h-[400px] lg:min-h-[500px]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-4">
                  STANDAR KERJA &amp; KESELAMATAN
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15]">
                  Tertib Teknis di Lapangan, Tenang bagi Pemilik Properti
                  <span className="text-[#B87333]">.</span>
                </h2>
                <p className="mt-5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Setiap proyek dilengkapi Method Statement tertulis, pengaman
                  perimeter, pengendalian debu, serta koordinasi langsung dengan
                  Banjar dan pengelola properti sekitar.
                </p>
                <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Pemilik di dalam maupun luar negeri menerima laporan foto dan
                  progres mingguan dalam bahasa Indonesia dan Inggris.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-neutral-200 flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-500">
                  Standar K3 Proyek • Laporan Mingguan ID / EN
                </span>
                <Link
                  href="/villa-complete-renovation-bali"
                  className="text-xs font-semibold tracking-[0.12em] uppercase text-[#14171A] hover:text-[#B87333] transition-colors"
                >
                  Lihat Renovasi Total →
                </Link>
              </div>
            </div>

            {/* Right full-bleed architectural photo */}
            <div className="lg:col-span-6 relative overflow-hidden min-h-[400px] lg:min-h-[500px]">
              <Image
                src="/images/standar-k3-konstruksi-bali.webp"
                alt="Penerapan standar keselamatan K3 dan pengawasan lapangan proyek konstruksi di Bali"
                fill
                className="object-cover object-bottom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="relative z-10 h-full p-7 flex flex-col justify-between">
                <span className="self-start bg-white/95 text-[#14171A] text-[11px] font-semibold tracking-[0.14em] uppercase px-4 py-2 rounded-md">
                  Dokumentasi &amp; Kepatuhan
                </span>
                <div className="max-w-md text-white">
                  <p className="font-serif text-2xl sm:text-3xl leading-snug">
                    Jadwal terukur, RAB transparan, dan serah terima lahan siap
                    bangun.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS BAR (MOVED BELOW) */}
        <section className="w-full px-6 sm:px-12 lg:px-16 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-lg p-7 flex flex-col justify-between min-h-[190px] border ${
                  stat.dark
                    ? "bg-[#14171A] text-white border-[#14171A]"
                    : "bg-white text-[#14171A] border-neutral-200"
                }`}
              >
                <div>
                  <p className="font-serif text-4xl tracking-tight">
                    {stat.num}
                  </p>
                  <p
                    className={`mt-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase ${
                      stat.dark ? "text-[#D98A2B]" : "text-[#B87333]"
                    }`}
                  >
                    {stat.label}
                  </p>
                </div>
                <p
                  className={`mt-4 text-xs leading-relaxed ${
                    stat.dark ? "text-neutral-300" : "text-neutral-600"
                  }`}
                >
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* OUR PROJECTS (FULL-WIDE 3-COLUMN) */}
        <section
          id="projects"
          className="w-full px-6 sm:px-12 lg:px-16 py-14 border-t border-neutral-200 bg-white"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-2">
                PORTOFOLIO LAPANGAN
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#14171A]">
                Proyek Pilihan di Bali
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-sm leading-relaxed">
              Dari pembersihan lahan di gang sempit hingga renovasi resor
              bertingkat dengan standar K3.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_PROJECTS.map((proj) => (
              <Link
                key={proj.title}
                href={proj.href}
                className="group block border border-neutral-200 rounded-lg overflow-hidden bg-[#FAF9F6] hover:border-[#14171A] transition-colors"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={proj.img}
                    alt={proj.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 text-[#14171A] text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md">
                    {proj.num}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-[#14171A] group-hover:text-[#B87333] transition-colors">
                    {proj.title}
                  </h3>
                  <div className="mt-3 pt-3 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-600">
                    <span>{proj.location}</span>
                    <span className="font-medium text-[#14171A]">
                      {proj.scope}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* VIDEO DOKUMENTASI PROYEK (FULL-WIDE) */}
        <section
          id="videos"
          className="w-full px-6 sm:px-12 lg:px-16 py-14 border-t border-neutral-200 bg-white"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-2">
                DOKUMENTASI LAPANGAN
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#14171A]">
                Video Progres &amp; Metode Kerja
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-sm leading-relaxed">
              Rekaman langsung proses pembongkaran terkendali, mobilisasi alat
              berat, hingga serah terima proyek di Bali.
            </p>
          </div>

          <VideoGrid />
        </section>

        {/* 4 CORE SERVICE PILLARS (FULL-WIDE) */}
        <section
          id="keywords"
          className="w-full px-6 sm:px-12 lg:px-16 py-16 border-t border-neutral-200 bg-[#FAF9F6]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-2">
                LAYANAN UTAMA
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#14171A]">
                Dari Pembongkaran hingga Transformasi
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-sm">
              Empat divisi teknis yang menangani proyek properti residensial,
              perhotelan, dan komersial di Bali.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: "01",
                title: "Pembongkaran & Pembersihan Lahan",
                desc: "Bongkar vila di gang sempit, hotel bertingkat, dan pembersihan struktur beton hingga lahan siap bangun.",
                href: "/jasa-bongkar-bangunan-bali",
              },
              {
                num: "02",
                title: "Renovasi Total Villa",
                desc: "Perbaikan struktur, waterproofing kolam & atap, pembaruan MEP, hingga finishing arsitektural tropis.",
                href: "/villa-complete-renovation-bali",
              },
              {
                num: "03",
                title: "Refurbishment Hotel & Resor",
                desc: "Pembaruan kamar tamu, kamar mandi, lobi, dan sistem MEP secara bertahap tanpa mengganggu operasional.",
                href: "/hotel-refurbishment-bali",
              },
              {
                num: "04",
                title: "Bangunan Komersial",
                desc: "Pembongkaran dan renovasi ruko, restoran, kantor, dan gudang dengan manajemen lalu lintas proyek.",
                href: "/commercial-building-renovation-bali",
              },
            ].map((item) => (
              <Link
                key={item.num}
                href={item.href}
                className="group bg-white border border-neutral-200 hover:border-[#14171A] rounded-lg p-7 transition-colors flex flex-col justify-between min-h-[220px]"
              >
                <div>
                  <span className="text-xs font-mono font-semibold text-[#B87333]">
                    {item.num}
                  </span>
                  <h3 className="mt-3 font-serif text-xl text-[#14171A] group-hover:text-[#B87333] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-6 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#14171A] group-hover:text-[#B87333]">
                  Pelajari Layanan →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* TRUST & GARANSI STRIP */}
        <section className="w-full px-6 sm:px-12 lg:px-16 py-12 bg-white border-t border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Kontrak & RAB Tertulis",
                desc: "Rincian biaya per item pekerjaan dengan termin pembayaran berbasis progres nyata di lapangan.",
              },
              {
                title: "Kepatuhan K3 & Banjar",
                desc: "Setiap proyek dilengkapi pengaman perimeter, pengendalian debu, serta koordinasi resmi dengan lingkungan.",
              },
              {
                title: "Garansi Pemeliharaan",
                desc: "Masa retensi dan garansi kebocoran waterproofing serta pekerjaan struktur pasca serah terima.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-l-2 border-[#B87333] pl-5 py-1"
              >
                <h3 className="font-serif text-lg text-[#14171A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA BANNER (FULL-BLEED EDGE-TO-EDGE) */}
        <section id="contact" className="relative w-full bg-[#14171A] text-white overflow-hidden">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="cta-diagonal-hatch"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="16"
                  stroke="#555E68"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-diagonal-hatch)" />
          </svg>
          <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 py-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D98A2B] mb-2">
                SURVEI &amp; ESTIMASI
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">
                Jadwalkan Survei Lokasi di Bali
              </h2>
              <p className="mt-3 text-sm text-neutral-300 max-w-lg leading-relaxed">
                Dapatkan estimasi biaya (RAB) dan rencana kerja tertulis untuk
                proyek bongkar atau renovasi properti Anda.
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
