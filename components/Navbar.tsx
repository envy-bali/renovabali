"use client";

import { useState } from "react";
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

const NAV_DROPDOWN = [
  {
    heading: "Jasa Bongkar",
    items: [
      { label: "Bangunan", href: "/jasa-bongkar-bangunan-bali" },
      { label: "Villa", href: "/bongkar-villa-bali" },
      { label: "Hotel", href: "/bongkar-hotel-bali" },
      { label: "Umum", href: "/jasa-demolition-bali" },
    ],
  },
  {
    heading: "Deconstruction",
    items: [
      { label: "Villa", href: "/villa-demolition-bali" },
      { label: "Hotel", href: "/hotel-demolition-bali" },
      { label: "Structural", href: "/structural-demolition-bali" },
      { label: "Commercial", href: "/commercial-building-demolition-bali" },
    ],
  },
  {
    heading: "Renovasi",
    items: [
      { label: "Villa", href: "/villa-renovation-bali" },
      { label: "Villa Total", href: "/villa-complete-renovation-bali" },
      { label: "Hotel", href: "/hotel-renovation-bali" },
      { label: "Refurbishment", href: "/hotel-refurbishment-bali" },
      { label: "Komersial", href: "/commercial-building-renovation-bali" },
    ],
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isEn = EN_SLUGS.has(pathname);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200/70">
      <div className="w-full px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 shrink-0"
        >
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
          <span className="font-serif text-lg font-semibold tracking-tight text-[#14171A]">
            Renova<span className="text-[#B87333]">Bali</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
        >
          <Link href="/" className="hover:text-[#14171A] transition-colors">
            {isEn ? "Home" : "Beranda"}
          </Link>
          <Link href={isEn ? "/about" : "/tentang"} className="hover:text-[#14171A] transition-colors">
            {isEn ? "About" : "Tentang"}
          </Link>
          <Link href={isEn ? "/projects" : "/proyek"} className="hover:text-[#14171A] transition-colors">
            {isEn ? "Projects" : "Proyek"}
          </Link>

          {/* Layanan Dropdown */}
          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 py-2 hover:text-[#14171A] transition-colors cursor-pointer"
            >
              <span>{isEn ? "Services" : "Layanan"}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="transition-transform group-hover:rotate-180"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <div className="hidden group-hover:block group-focus-within:block absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[460px]">
              <div
                className={`bg-white border border-neutral-200 rounded-lg shadow-lg p-6 grid gap-6 ${
                  isEn ? "grid-cols-2" : "grid-cols-3"
                }`}
              >
                {NAV_DROPDOWN.filter(
                  (col) => !isEn || col.heading !== "Jasa Bongkar"
                ).map((col) => (
                  <div key={col.heading}>
                    <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-3">
                      {isEn
                        ? col.heading === "Renovasi"
                          ? "Renovation"
                          : "Deconstruction"
                        : col.heading}
                    </p>
                    <ul className="space-y-2">
                      {col.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="block text-xs font-medium text-neutral-700 hover:text-[#B87333] transition-colors"
                          >
                            {isEn && item.label === "Villa Total"
                              ? "Complete Villa"
                              : isEn && item.label === "Komersial"
                                ? "Commercial"
                                : item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Link href="/#videos" className="hover:text-[#14171A] transition-colors">
            {isEn ? "Videos" : "Video"}
          </Link>
          <Link href="/#contact" className="hover:text-[#14171A] transition-colors">
            {isEn ? "Contact" : "Kontak"}
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:inline-flex items-center border border-neutral-200 rounded-md text-[11px] font-semibold overflow-hidden">
            <Link
              href="/jasa-bongkar-bangunan-bali"
              className={`px-2.5 py-2 transition-colors ${
                !isEn
                  ? "bg-[#14171A] text-white"
                  : "bg-white text-neutral-600 hover:text-[#14171A]"
              }`}
              title="Bahasa Indonesia"
            >
              ID
            </Link>
            <Link
              href="/villa-demolition-bali"
              className={`px-2.5 py-2 transition-colors ${
                isEn
                  ? "bg-[#14171A] text-white"
                  : "bg-white text-neutral-600 hover:text-[#14171A]"
              }`}
              title="English"
            >
              EN
            </Link>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center bg-[#14171A] text-white text-xs sm:text-sm font-medium px-4 sm:px-5 py-2.5 rounded-md hover:bg-[#B87333] transition-colors"
          >
            {isEn ? "Get Quote" : "Konsultasi"}
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-neutral-200 rounded-md text-[#14171A] hover:bg-neutral-100 transition-colors"
          >
            {mobileOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-5 py-6 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col space-y-3 text-sm font-medium text-[#14171A]">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              Beranda
            </Link>
            <Link href={isEn ? "/about" : "/tentang"} onClick={() => setMobileOpen(false)}>
              {isEn ? "About" : "Tentang"}
            </Link>
            <Link href={isEn ? "/projects" : "/proyek"} onClick={() => setMobileOpen(false)}>
              {isEn ? "Projects" : "Proyek"}
            </Link>
            <Link href="/#videos" onClick={() => setMobileOpen(false)}>
              {isEn ? "Videos" : "Video"}
            </Link>
            <Link href="/#contact" onClick={() => setMobileOpen(false)}>
              {isEn ? "Contact" : "Kontak"}
            </Link>
          </div>

          <div className="pt-4 border-t border-neutral-200 grid grid-cols-2 gap-6">
            {NAV_DROPDOWN.map((col) => (
              <div key={col.heading}>
                <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-2.5">
                  {col.heading}
                </p>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-xs font-medium text-neutral-700 hover:text-[#B87333]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
