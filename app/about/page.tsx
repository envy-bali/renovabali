import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppForm } from "@/components/WhatsAppForm";

export const metadata: Metadata = {
  title: "About RenovaBali — Deconstruction & Renovation Contractor in Bali",
  description:
    "Company profile of RenovaBali: controlled deconstruction, site clearing, and villa, hotel, and commercial renovation contractor in Bali.",
  alternates: {
    canonical: "/about",
    languages: {
      id: "/tentang",
      en: "/about",
    },
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14171A]">
      <Navbar />

      <main className="flex-1">
        <section className="w-full px-6 sm:px-12 lg:px-16 py-16 lg:py-24 bg-white border-b border-neutral-200">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B87333] mb-4">
              COMPANY PROFILE
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-[#14171A]">
              One Integrated Contractor from Deconstruction to Transformation
              <span className="text-[#B87333]">.</span>
            </h1>
            <p className="mt-6 text-base text-neutral-600 leading-relaxed">
              Based in Denpasar, Bali (Jalan Glogor Carik Gg Tanjung No 58),
              RenovaBali serves villa owners, hotel operators, and commercial
              developers. We combine controlled deconstruction and structural
              renovation under one technical team so projects transition cleanly
              without vendor delays.
            </p>
          </div>
        </section>

        <section className="w-full border-b border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative overflow-hidden min-h-[380px]">
              <Image
                src="/images/standar-k3-konstruksi-bali.webp"
                alt="RenovaBali safety standards and site supervision in Bali"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 bg-white p-8 sm:p-14 flex flex-col justify-center">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-3">
                OPERATIONAL STANDARDS
              </p>
              <h2 className="font-serif text-3xl text-[#14171A]">
                Documentation, Safety &amp; Service Coverage
              </h2>
              <ul className="mt-6 space-y-4 text-sm text-neutral-600">
                <li>
                  <strong className="text-[#14171A]">Pre-Work Documents:</strong>{" "}
                  Existing-condition survey, written Method Statement, and
                  itemized Bill of Quantities (BOQ) with clear inclusions &amp;
                  exclusions.
                </li>
                <li>
                  <strong className="text-[#14171A]">Safety &amp; Neighbors:</strong>{" "}
                  Perimeter hoarding, dust netting, scheduled water misting, and
                  direct coordination with the local Banjar.
                </li>
                <li>
                  <strong className="text-[#14171A]">Core Service Areas:</strong>{" "}
                  Denpasar, Badung (Canggu, Seminyak, Kuta, Jimbaran, Nusa Dua,
                  Uluwatu), Gianyar (Ubud), and Tabanan. Other regencies are
                  served based on project contract scale.
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#14171A] hover:text-[#B87333]"
                >
                  <span>View Project Case Studies</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="w-full bg-[#14171A] text-white px-6 sm:px-12 lg:px-16 py-16"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D98A2B] mb-2">
                CONTACT OUR ENGINEERING TEAM
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Schedule a Site Survey in Bali
              </h2>
              <p className="mt-3 text-sm text-neutral-300 max-w-lg">
                Jalan Glogor Carik Gg Tanjung No 58, Denpasar • +62 811-2544-8833
              </p>
            </div>
            <WhatsAppForm lang="en" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
