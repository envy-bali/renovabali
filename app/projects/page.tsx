import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VideoGrid } from "@/components/VideoGrid";

export const metadata: Metadata = {
  title: "Projects & Case Studies — Deconstruction & Renovation Bali",
  description:
    "Project case studies for villa deconstruction, hotel refurbishment, and commercial building clearance across Bali by RenovaBali.",
  alternates: {
    canonical: "/projects",
    languages: {
      id: "/proyek",
      en: "/projects",
    },
  },
};

const CASE_STUDIES = [
  {
    num: "01",
    title: "Villa Teardown & Complete Rebuild",
    location: "Canggu, Badung • 340 m²",
    img: "/images/proyek-bongkar-renovasi-villa-canggu.webp",
    alt: "Villa deconstruction and complete renovation project in Canggu, Badung",
    challenge:
      "Narrow 2.8m gangway access bordered directly by active holiday villas.",
    method:
      "Manual soft strip-out, ironwood timber salvage, mini breaker, and scheduled small-truck hauling.",
    result:
      "Clean site handover in 14 working days with zero neighbor disputes, followed by 4-bedroom rebuild.",
    href: "/villa-demolition-bali",
  },
  {
    num: "02",
    title: "Hotel Wing Refurbishment",
    location: "Nusa Dua, Bali • 24 Guestrooms (1,180 m²)",
    img: "/images/proyek-refurbishment-hotel-nusa-dua.webp",
    alt: "Hotel wing refurbishment project in Nusa Dua, Bali",
    challenge:
      "Operating resort required partial guestroom and bathroom upgrades without full closure.",
    method:
      "Dust-tight acoustic partitions, mock-up room approval, and 24-hour bathroom flood-testing.",
    result:
      "All 24 rooms handed over in phased batches ahead of peak-season reopening.",
    href: "/hotel-refurbishment-bali",
  },
  {
    num: "03",
    title: "Commercial Building Clearance",
    location: "Sunset Road, Kuta • 3-Storey Concrete (650 m²)",
    img: "/images/proyek-pembersihan-gedung-komersial-kuta.webp",
    alt: "3-storey commercial building demolition on Sunset Road, Kuta",
    challenge:
      "High-traffic commercial corridor with active retail units on both sides.",
    method:
      "Top-down demolition, full perimeter hoarding, rebar separation, and off-peak night hauling.",
    result:
      "Sub-grade cleared and compacted ready for new foundation layout.",
    href: "/commercial-building-demolition-bali",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14171A]">
      <Navbar />

      <main className="flex-1">
        <section className="w-full px-6 sm:px-12 lg:px-16 py-16 lg:py-20 bg-white border-b border-neutral-200">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B87333] mb-3">
            CASE STUDIES &amp; DOCUMENTATION
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#14171A]">
            Deconstruction &amp; Renovation Projects in Bali
            <span className="text-[#B87333]">.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
            Summary of site challenges, execution methods, and final outcomes
            across residential, hospitality, and commercial projects.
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
                        <dt className="font-semibold text-[#14171A]">Challenge:</dt>
                        <dd>{cs.challenge}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#14171A]">Method:</dt>
                        <dd>{cs.method}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#14171A]">Result:</dt>
                        <dd>{cs.result}</dd>
                      </div>
                    </dl>
                  </div>
                  <Link
                    href={cs.href}
                    className="pt-4 border-t border-neutral-200 text-xs font-semibold tracking-[0.12em] uppercase text-[#14171A] hover:text-[#B87333]"
                  >
                    View Related Service →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="w-full px-6 sm:px-12 lg:px-16 py-14 bg-white border-t border-neutral-200">
          <h2 className="font-serif text-3xl text-[#14171A] mb-8">
            On-Site Progress Videos
          </h2>
          <VideoGrid lang="en" />
        </section>
      </main>

      <Footer />
    </div>
  );
}
