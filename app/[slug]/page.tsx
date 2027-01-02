import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import {
  KEYWORD_PAGES,
  getKeywordPage,
  getRelatedPages,
} from "@/lib/keywords";

export const instant = false;

export function generateStaticParams() {
  return KEYWORD_PAGES.map((page) => ({ slug: page.slug }));
}

const HREFLANG_PAIRS: Record<string, { id?: string; en?: string }> = {
  "jasa-bongkar-bangunan-bali": { id: "/jasa-bongkar-bangunan-bali", en: "/building-demolition-services-bali" },
  "building-demolition-services-bali": { id: "/jasa-bongkar-bangunan-bali", en: "/building-demolition-services-bali" },
  "bongkar-villa-bali": { id: "/bongkar-villa-bali", en: "/villa-demolition-bali" },
  "villa-demolition-bali": { id: "/bongkar-villa-bali", en: "/villa-demolition-bali" },
  "bongkar-hotel-bali": { id: "/bongkar-hotel-bali", en: "/hotel-demolition-bali" },
  "hotel-demolition-bali": { id: "/bongkar-hotel-bali", en: "/hotel-demolition-bali" },
  "jasa-renovasi-villa-bali": { id: "/jasa-renovasi-villa-bali", en: "/villa-renovation-bali" },
  "villa-renovation-bali": { id: "/jasa-renovasi-villa-bali", en: "/villa-renovation-bali" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getKeywordPage(slug);
  if (!page) return {};

  const pair = HREFLANG_PAIRS[page.slug];

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: `/${page.slug}`,
      ...(pair ? { languages: pair } : {}),
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `https://www.renovabali.com/${page.slug}`,
      type: "article",
    },
  };
}

export default async function KeywordServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getKeywordPage(slug);

  if (!page) {
    notFound();
  }

  const related = getRelatedPages(page.relatedSlugs);
  const slugHeroImages: Record<string, string> = {
    "jasa-bongkar-bangunan-bali": "/images/jasa-bongkar-bangunan-bali.webp",
    "jasa-demolition-bali": "/images/jasa-demolition-bali.webp",
    "bongkar-villa-bali": "/images/bongkar-villa-bali.webp",
    "bongkar-hotel-bali": "/images/bongkar-hotel-bali.webp",
    "hotel-demolition-bali": "/images/hotel-demolition-bali.webp",
    "hotel-renovation-bali": "/images/hotel-renovation-bali.webp",
    "jasa-renovasi-villa-bali": "/images/jasa-renovasi-villa-bali.webp",
    "commercial-building-renovation-bali": "/images/commercial-building-renovation-bali.webp",
    "structural-demolition-bali": "/images/structural-demolition-bali.webp",
    "villa-demolition-bali": "/images/villa-demolition-bali.webp",
    "hotel-demolition-contractor-bali": "/images/hotel-demolition-contractor-bali.webp",
    "building-demolition-services-bali": "/images/building-demolition-services-bali.webp",
    "villa-complete-renovation-bali": "/images/villa-complete-renovation-bali.webp",
    "hotel-refurbishment-bali": "/images/hotel-refurbishment-bali.webp",
  };

  const heroImage =
    slugHeroImages[page.slug] ??
    (page.category === "demolition"
      ? "/images/hero-demolition.webp"
      : page.category === "hotel-renovation"
        ? "/images/hero-hotel.webp"
        : page.slug.includes("demolition")
          ? "/images/hero-demolition.webp"
          : "/images/hero-villa.webp");

  const splitImage =
    page.category === "villa-renovation"
      ? "/images/proyek-bongkar-renovasi-villa-canggu.webp"
      : page.category === "hotel-renovation"
        ? "/images/proyek-refurbishment-hotel-nusa-dua.webp"
        : page.category === "commercial"
          ? "/images/proyek-pembersihan-gedung-komersial-kuta.webp"
          : page.slug.includes("villa")
            ? "/images/pembongkaran-villa-bali.webp"
            : "/images/standar-k3-konstruksi-bali.webp";

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.keyword,
    description: page.metaDescription,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: "RenovaBali",
      url: "https://www.renovabali.com",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Bali, Indonesia",
    },
    url: `https://www.renovabali.com/${page.slug}`,
  };

  const faqJsonLd =
    page.faq && page.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: page.lang === "id" ? "Beranda" : "Home",
        item: "https://www.renovabali.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: page.keyword,
        item: `https://www.renovabali.com/${page.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14171A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <Navbar />

      <main className="flex-1">
        {/* HERO FULL-WIDE */}
        <section className="w-full border-b border-neutral-200">
          <div className="relative w-full overflow-hidden min-h-[580px] sm:min-h-[680px] lg:min-h-[720px] flex items-center pt-20">
            <Image
              src={heroImage}
              alt={
                page.lang === "id"
                  ? `Dokumentasi proyek lapangan ${page.keyword} oleh tim RenovaBali`
                  : `On-site project documentation for ${page.keyword} by RenovaBali`
              }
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
              <div className="mb-4 flex items-center gap-2 text-xs text-neutral-600">
                <Link href="/" className="hover:text-[#14171A]">
                  {page.lang === "id" ? "Beranda" : "Home"}
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/#keywords" className="hover:text-[#14171A]">
                  {page.category === "demolition"
                    ? page.lang === "id"
                      ? "Jasa Bongkar"
                      : "Demolition"
                    : page.category === "villa-renovation"
                      ? page.lang === "id"
                        ? "Renovasi Vila"
                        : "Villa Renovation"
                      : page.category === "hotel-renovation"
                        ? "Hotel Renovation"
                        : page.lang === "id"
                          ? "Komersial"
                          : "Commercial"}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#14171A] font-medium">{page.keyword}</span>
              </div>
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B87333] mb-4">
                  {page.eyebrow}
                </p>
                <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.08] text-[#14171A]">
                  {page.heroTitle}{" "}
                  <span className="text-[#B87333]">{page.heroHighlight}</span>
                </h1>
                <p className="mt-5 text-sm sm:text-base text-neutral-700 leading-relaxed max-w-lg">
                  {page.heroSubtitle}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 bg-[#14171A] text-white text-xs font-semibold tracking-[0.14em] uppercase px-7 py-3.5 rounded-md hover:bg-[#B87333] transition-colors"
                  >
                    <span>{page.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <Link
                    href="/#keywords"
                    className="inline-flex items-center gap-2 border border-[#14171A]/25 bg-white/80 backdrop-blur-xs text-[#14171A] text-xs font-semibold tracking-[0.14em] uppercase px-6 py-3.5 rounded-md hover:border-[#14171A] transition-colors"
                  >
                    {page.lang === "id" ? "Semua Layanan" : "All Services"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO PILLARS */}
        <section className="w-full px-6 sm:px-12 lg:px-16 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-white border border-neutral-200 rounded-lg p-7 flex flex-col justify-between min-h-[180px]"
              >
                <span className="text-xs font-mono font-semibold text-[#B87333]">
                  0{idx + 1}
                </span>
                <div className="mt-4">
                  <h2 className="font-serif text-lg text-[#14171A]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FULL-BLEED SPLIT: IMAGE LEFT, OVERVIEW RIGHT (SAME AS HOME) */}
        <section className="w-full border-t border-b border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative overflow-hidden min-h-[400px] lg:min-h-[500px]">
              <Image
                src={splitImage}
                alt={
                  page.lang === "id"
                    ? `Proses teknis dan standar keselamatan ${page.keyword}`
                    : `Technical execution and safety standards for ${page.keyword}`
                }
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="relative z-10 h-full p-7 flex flex-col justify-between">
                <span className="self-start bg-white/95 text-[#14171A] text-[11px] font-semibold tracking-[0.14em] uppercase px-4 py-2 rounded-md">
                  {page.lang === "id" ? "PENDEKATAN TEKNIS" : "TECHNICAL APPROACH"}
                </span>
                <div className="max-w-md text-white">
                  <p className="font-serif text-2xl sm:text-3xl leading-snug">
                    {page.keyword}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white p-8 sm:p-14 lg:p-16 flex flex-col justify-between min-h-[400px] lg:min-h-[500px]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-4">
                  {page.lang === "id" ? "GAMBARAN TEKNIS" : "TECHNICAL OVERVIEW"}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15] text-[#14171A]">
                  {page.overviewTitle}
                </h2>
                <p className="mt-5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {page.overviewBody}
                </p>
              </div>
              <dl className="mt-8 pt-6 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {page.baliSpecs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-[10px] font-semibold tracking-[0.12em] uppercase text-neutral-400">
                      {spec.label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-semibold text-[#14171A]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 4-PHASE EXECUTION */}
        <section className="w-full px-6 sm:px-12 lg:px-16 py-14 border-t border-neutral-200 bg-[#FAF9F6]">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-2">
            {page.lang === "id" ? "METODE KERJA" : "EXECUTION METHOD"}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#14171A] mb-8">
            {page.lang === "id"
              ? "Tahapan Pekerjaan Terukur"
              : "Structured Project Phases"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.phases.map((phase) => (
              <div
                key={phase.step}
                className="bg-white border border-neutral-200 rounded-lg p-6"
              >
                <span className="text-xs font-mono font-semibold text-[#B87333]">
                  {phase.step}
                </span>
                <h3 className="mt-3 font-serif text-xl text-[#14171A]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* DEEP TECHNICAL SECTIONS (WHEN AVAILABLE) */}
        {page.deepSections && page.deepSections.length > 0 && (
          <section className="w-full px-4 sm:px-6 py-10 border-t border-neutral-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {page.deepSections.map((sec) => (
                <div
                  key={sec.title}
                  className="bg-[#FAF9F6] border border-neutral-200 rounded-lg p-6"
                >
                  <h2 className="font-serif text-xl text-[#14171A]">
                    {sec.title}
                  </h2>
                  <p className="mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* COST FACTORS (WHEN AVAILABLE) */}
        {page.costFactors && page.costFactors.length > 0 && (
          <section className="w-full px-4 sm:px-6 py-10 border-t border-neutral-200">
            <h2 className="font-serif text-2xl sm:text-3xl tracking-tight text-[#14171A] mb-6">
              {page.lang === "id"
                ? "Faktor Penentu Biaya"
                : "Key Cost Factors"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {page.costFactors.map((factor) => (
                <div
                  key={factor.title}
                  className="border-l-2 border-[#B87333] pl-4 py-1"
                >
                  <h3 className="text-sm font-semibold text-[#14171A]">
                    {factor.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                    {factor.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQ (WHEN AVAILABLE) */}
        {page.faq && page.faq.length > 0 && (
          <section className="w-full px-4 sm:px-6 py-10 border-t border-neutral-200">
            <h2 className="font-serif text-2xl sm:text-3xl tracking-tight text-[#14171A] mb-6">
              {page.lang === "id"
                ? "Pertanyaan yang Sering Diajukan"
                : "Frequently Asked Questions"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {page.faq.map((item) => (
                <div
                  key={item.q}
                  className="bg-[#F4F4F5] rounded-lg p-6"
                >
                  <h3 className="text-sm font-semibold text-[#14171A]">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* RELATED KEYWORD PAGES */}
        <section className="w-full px-6 sm:px-12 lg:px-16 py-12 bg-white border-t border-neutral-200">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B87333] mb-5">
            {page.lang === "id"
              ? "Layanan Terkait di Bali"
              : "Related Services in Bali"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}`}
                className="group bg-[#FAF9F6] border border-neutral-200 hover:border-[#14171A] hover:bg-[#14171A] rounded-lg p-5 transition-colors flex items-center justify-between"
              >
                <span className="font-serif text-base text-[#14171A] group-hover:text-white transition-colors">
                  {rel.keyword}
                </span>
                <span
                  aria-hidden="true"
                  className="text-neutral-500 group-hover:text-[#D98A2B]"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA BANNER (SAME AS HOME) */}
        <section id="contact" className="relative w-full bg-[#14171A] text-white overflow-hidden">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="slug-cta-diagonal-hatch"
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
            <rect width="100%" height="100%" fill="url(#slug-cta-diagonal-hatch)" />
          </svg>
          <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 py-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D98A2B] mb-2">
                {page.lang === "id" ? "SURVEI & ESTIMASI" : "SITE SURVEY & ESTIMATE"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">
                {page.lang === "id"
                  ? `Siap Memulai ${page.keyword}?`
                  : `Ready to Scope ${page.keyword}?`}
              </h2>
              <p className="mt-3 text-sm text-neutral-300 max-w-lg leading-relaxed">
                {page.lang === "id"
                  ? "Jadwalkan survei lokasi di Bali untuk mendapatkan Method Statement dan estimasi biaya terperinci."
                  : "Book an on-site inspection in Bali to receive a Method Statement and itemized BOQ."}
              </p>
            </div>
            <WhatsAppForm lang={page.lang} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
