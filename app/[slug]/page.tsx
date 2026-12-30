import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  KEYWORD_PAGES,
  getKeywordPage,
  getRelatedPages,
} from "@/lib/keywords";

export function generateStaticParams() {
  return KEYWORD_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getKeywordPage(slug);
  if (!page) return {};

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: `/${page.slug}`,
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

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#14171A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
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
        <section className="w-full">
          <div className="relative w-full overflow-hidden min-h-[580px] sm:min-h-[680px] lg:min-h-[720px] flex items-center pt-20">
            <Image
              src={heroImage}
              alt={page.keyword}
              fill
              priority
              className="object-cover object-bottom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/50 to-transparent" />
            <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-12">
              <div className="mb-4 flex items-center gap-2 text-xs text-neutral-600">
                <Link href="/" className="hover:text-[#14171A]">
                  Beranda
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/#keywords" className="hover:text-[#14171A]">
                  Layanan
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#14171A] font-medium">{page.keyword}</span>
              </div>
              <div className="max-w-xl">
                <span className="inline-block bg-white/90 text-[#14171A] text-[11px] font-medium px-3 py-1 rounded-md mb-4">
                  {page.eyebrow}
                </span>
                <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-[#14171A]">
                  {page.heroTitle} {page.heroHighlight}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-neutral-700 leading-relaxed max-w-md">
                  {page.heroSubtitle}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:projects@renovabali.id?subject=${encodeURIComponent(page.keyword)}`}
                    className="inline-flex items-center justify-center bg-[#14171A] text-white text-sm font-medium px-6 py-3 rounded-md hover:bg-neutral-800 transition-colors"
                  >
                    {page.ctaLabel}
                  </a>
                  <Link
                    href="/#keywords"
                    className="inline-flex items-center justify-center bg-white/90 text-[#14171A] text-sm font-medium px-5 py-3 rounded-md hover:bg-white transition-colors"
                  >
                    {page.lang === "id" ? "Semua Layanan" : "All Services"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO PILLARS */}
        <section className="w-full px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-[#F4F4F5] rounded-lg p-6 flex flex-col justify-between min-h-[170px]"
              >
                <span className="text-xs font-semibold text-neutral-400">
                  0{idx + 1}
                </span>
                <div className="mt-4">
                  <h2 className="text-sm font-semibold text-[#14171A]">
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

        {/* OVERVIEW + BALI SPECS */}
        <section className="w-full px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#14171A]">
                {page.overviewTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                {page.overviewBody}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F4F4F5] rounded-lg p-7">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 pb-3 border-b border-neutral-200">
                {page.lang === "id"
                  ? "Spesifikasi Proyek Bali"
                  : "Bali Site Specifications"}
              </h3>
              <dl className="divide-y divide-neutral-200">
                {page.baliSpecs.map((spec) => (
                  <div key={spec.label} className="py-3 flex flex-col gap-0.5">
                    <dt className="text-[11px] font-medium text-neutral-500">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#14171A]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 4-PHASE EXECUTION */}
        <section className="w-full px-4 sm:px-6 py-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#14171A] mb-6">
            {page.lang === "id"
              ? "Tahapan Pekerjaan Terukur"
              : "Structured Project Phases"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.phases.map((phase) => (
              <div
                key={phase.step}
                className="border border-neutral-200 rounded-lg p-6"
              >
                <span className="inline-block bg-[#F4F4F5] text-[#14171A] text-xs font-semibold px-3 py-1 rounded-full">
                  {phase.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#14171A]">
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
        <section className="w-full px-4 sm:px-6 py-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">
            {page.lang === "id"
              ? "Layanan Terkait di Bali"
              : "Related Services in Bali"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}`}
                className="group bg-[#F4F4F5] hover:bg-[#14171A] rounded-lg p-5 transition-colors flex items-center justify-between"
              >
                <span className="text-sm font-semibold text-[#14171A] group-hover:text-white transition-colors">
                  {rel.keyword}
                </span>
                <span
                  aria-hidden="true"
                  className="text-neutral-500 group-hover:text-white"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA CARD */}
        <section className="w-full px-4 sm:px-6 py-10">
          <div className="bg-[#14171A] text-white rounded-lg p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {page.lang === "id"
                  ? `Siap Memulai ${page.keyword}?`
                  : `Ready to Scope ${page.keyword}?`}
              </h2>
              <p className="mt-2 text-sm text-neutral-300 max-w-lg">
                {page.lang === "id"
                  ? "Jadwalkan survei lokasi di Bali untuk mendapatkan Method Statement dan estimasi biaya terperinci."
                  : "Book an on-site inspection in Bali to receive a Method Statement and itemized BOQ."}
              </p>
            </div>
            <a
              href={`mailto:projects@renovabali.id?subject=${encodeURIComponent(page.keyword)}`}
              className="inline-flex items-center justify-center bg-white text-[#14171A] text-sm font-medium px-6 py-3 rounded-full hover:bg-neutral-200 transition-colors shrink-0"
            >
              {page.ctaLabel}
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
