"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const EN_SLUGS = new Set([
  "/about",
  "/projects",
  "/hotel-demolition-bali",
  "/villa-renovation-bali",
  "/hotel-renovation-bali",
  "/commercial-building-renovation-bali",
  "/structural-demolition-bali",
  "/villa-demolition-bali",
  "/villa-complete-renovation-bali",
  "/hotel-refurbishment-bali",
  "/commercial-building-demolition-bali",
]);

export function Footer() {
  const pathname = usePathname();
  const isEn = EN_SLUGS.has(pathname);
  return (
    <footer className="bg-white border-t border-neutral-200 text-[#14171A]">
      <div className="w-full px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-neutral-200">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="32" height="32" rx="6" fill="#14171A" />
                <path
                  d="M8 23V13L16 7L24 13V23"
                  stroke="#D98A2B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 23V16H19V23"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="leading-none">
                <span className="block font-serif text-base font-semibold tracking-tight text-[#14171A]">
                  Renova<span className="text-[#B87333]">Bali</span>
                </span>
                <span className="block text-[8px] font-medium tracking-[0.2em] text-neutral-500 mt-1">
                  {isEn ? "DECONSTRUCTION & RENOVATION" : "JASA BONGKAR & RENOVASI"}
                </span>
              </div>
            </Link>
            <p className="mt-5 text-xs text-neutral-500 leading-relaxed max-w-xs">
              {isEn
                ? "Deconstruction, site clearing, and structural renovation contractor serving villa, hotel, and commercial property owners across Bali."
                : "Kontraktor jasa bongkar bangunan, pembersihan lahan, dan renovasi vila, hotel, serta bangunan komersial di Bali."}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-bold tracking-[0.18em] text-neutral-400 uppercase mb-4">
              {isEn ? "COMPANY" : "JASA BONGKAR (ID)"}
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-700">
              {isEn ? (
                <>
                  <li>
                    <Link href="/about" className="hover:text-[#D98A2B]">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/projects" className="hover:text-[#D98A2B]">
                      Projects &amp; Case Studies
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/jasa-bongkar-bangunan-bali" className="hover:text-[#D98A2B]">
                      Jasa Bongkar Bangunan Bali
                    </Link>
                  </li>
                  <li>
                    <Link href="/jasa-demolition-bali" className="hover:text-[#D98A2B]">
                      Jasa Demolition Bali
                    </Link>
                  </li>
                  <li>
                    <Link href="/bongkar-villa-bali" className="hover:text-[#D98A2B]">
                      Bongkar Villa Bali
                    </Link>
                  </li>
                  <li>
                    <Link href="/bongkar-hotel-bali" className="hover:text-[#D98A2B]">
                      Bongkar Hotel Bali
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-bold tracking-[0.18em] text-neutral-400 uppercase mb-4">
              DEMOLITION (EN)
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-700">
              <li>
                <Link href="/villa-demolition-bali" className="hover:text-[#D98A2B]">
                  Villa Demolition Bali
                </Link>
              </li>
              <li>
                <Link href="/hotel-demolition-bali" className="hover:text-[#D98A2B]">
                  Hotel Demolition Bali
                </Link>
              </li>
              <li>
                <Link href="/structural-demolition-bali" className="hover:text-[#D98A2B]">
                  Structural Demolition Bali
                </Link>
              </li>
              <li>
                <Link href="/commercial-building-demolition-bali" className="hover:text-[#D98A2B]">
                  Commercial Demolition Bali
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-bold tracking-[0.18em] text-neutral-400 uppercase mb-4">
              {isEn ? "RENOVATION" : "RENOVASI"}
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-700">
              <li>
                <Link href="/villa-renovation-bali" className="hover:text-[#D98A2B]">
                  Villa Renovation Bali
                </Link>
              </li>
              <li>
                <Link href="/villa-complete-renovation-bali" className="hover:text-[#D98A2B]">
                  Villa Complete Renovation
                </Link>
              </li>
              <li>
                <Link href="/hotel-renovation-bali" className="hover:text-[#D98A2B]">
                  Hotel Renovation Bali
                </Link>
              </li>
              <li>
                <Link href="/hotel-refurbishment-bali" className="hover:text-[#D98A2B]">
                  Hotel Refurbishment Bali
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-bold tracking-[0.18em] text-neutral-400 uppercase mb-4">
              CONTACT
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-700">
              <li>verzandydanish@gmail.com</li>
              <li>+62 811-2544-8833</li>
              <li>Jalan Glogor Carik Gg Tanjung No 58, Denpasar, Bali, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <p>© 2026 RenovaBali. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>{isEn ? "K3 Safety Standards" : "Standar K3 Proyek"}</span>
            <span>•</span>
            <span>Bali, Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
