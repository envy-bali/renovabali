"use client";

import { useRef } from "react";

const VIDEOS = [
  {
    title: "Bongkar Villa Akses Gang Sempit",
    titleEn: "Narrow-Lane Villa Deconstruction",
    location: "Canggu, Badung",
    src: "/images/video-bongkar-villa-canggu.mp4",
    poster: "/images/proyek-bongkar-renovasi-villa-canggu.webp",
    note: "Mini breaker & truk engkel tanpa mengganggu vila sekitar.",
    noteEn: "Mini breaker & compact dump truck without disturbing neighboring villas.",
  },
  {
    title: "Strip-Out & Refurbishment Hotel",
    titleEn: "Hotel Wing Strip-Out & Refurbishment",
    location: "Nusa Dua, Bali",
    src: "/images/video-refurbishment-hotel-nusa-dua.mp4",
    poster: "/images/proyek-refurbishment-hotel-nusa-dua.webp",
    note: "Isolasi debu & akustik selama renovasi kamar bertahap.",
    noteEn: "Dust and acoustic isolation during phased guestroom renovation.",
  },
  {
    title: "Pembersihan Beton 3 Lantai",
    titleEn: "3-Storey Concrete Structure Clearance",
    location: "Sunset Road, Kuta",
    src: "/images/video-pembersihan-beton-kuta.mp4",
    poster: "/images/proyek-pembersihan-gedung-komersial-kuta.webp",
    note: "Top-down demolition & pemilahan besi beton siap angkut.",
    noteEn: "Top-down demolition & rebar separation ready for haul-away.",
  },
  {
    title: "Waterproofing & Renovasi Kolam",
    titleEn: "Pool Waterproofing & Stone Renovation",
    location: "Ubud, Gianyar",
    src: "/images/video-waterproofing-kolam-ubud.mp4",
    poster: "/images/jasa-renovasi-villa-bali.webp",
    note: "Perbaikan kebocoran struktur dan pemasangan batu alam.",
    noteEn: "Structural leak remediation and natural Bali stone installation.",
  },
];

export function VideoGrid({ lang = "id" }: { lang?: "id" | "en" }) {
  const isEn = lang === "en";
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  function handlePlay(activeIndex: number) {
    videoRefs.current.forEach((video, idx) => {
      if (idx !== activeIndex && video && !video.paused) {
        video.pause();
      }
    });
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
      {VIDEOS.map((vid, idx) => (
        <div
          key={vid.title}
          className="border border-neutral-200 rounded-lg overflow-hidden bg-[#FAF9F6]"
        >
          <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#14171A]">
            <video
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={vid.src}
              poster={vid.poster}
              controls
              playsInline
              preload="metadata"
              onPlay={() => handlePlay(idx)}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6">
            <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#B87333]">
              {vid.location}
            </p>
            <h3 className="mt-1.5 font-serif text-lg text-[#14171A]">
              {isEn ? vid.titleEn : vid.title}
            </h3>
            <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
              {isEn ? vid.noteEn : vid.note}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
