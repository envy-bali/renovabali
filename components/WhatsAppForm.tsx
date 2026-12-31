"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "6281125448833";

export function WhatsAppForm({ lang = "id" }: { lang?: "id" | "en" }) {
  const isEn = lang === "en";
  const [service, setService] = useState(
    isEn ? "Villa Demolition" : "Jasa Bongkar Villa"
  );
  const [area, setArea] = useState("Canggu / Seminyak");
  const [size, setSize] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      isEn
        ? "Hello RenovaBali, I would like to inquire about a project:"
        : "Halo RenovaBali, saya ingin konsultasi proyek:",
      `- ${isEn ? "Service" : "Layanan"}: ${service}`,
      `- ${isEn ? "Location" : "Lokasi"}: ${area}`,
      size ? `- ${isEn ? "Estimated Area" : "Estimasi Luas"}: ${size} m²` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md bg-white/5 border border-white/15 rounded-lg p-5 sm:p-6 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="wa-service"
            className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-neutral-400 mb-1.5"
          >
            {isEn ? "Service" : "Layanan"}
          </label>
          <select
            id="wa-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full bg-[#14171A] border border-white/20 rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D98A2B]"
          >
            <option>{isEn ? "Villa Demolition" : "Jasa Bongkar Villa"}</option>
            <option>{isEn ? "Hotel Demolition" : "Jasa Bongkar Hotel"}</option>
            <option>{isEn ? "Building Demolition" : "Jasa Bongkar Bangunan"}</option>
            <option>{isEn ? "Villa Complete Renovation" : "Renovasi Total Villa"}</option>
            <option>{isEn ? "Hotel Refurbishment" : "Refurbishment Hotel"}</option>
            <option>{isEn ? "Commercial Building" : "Bangunan Komersial"}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="wa-area"
            className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-neutral-400 mb-1.5"
          >
            {isEn ? "Bali Area" : "Area Bali"}
          </label>
          <select
            id="wa-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full bg-[#14171A] border border-white/20 rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D98A2B]"
          >
            <option>Canggu / Seminyak</option>
            <option>Ubud / Gianyar</option>
            <option>Uluwatu / Jimbaran</option>
            <option>Nusa Dua / Kuta</option>
            <option>Denpasar / Sanur</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="wa-size"
          className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-neutral-400 mb-1.5"
        >
          {isEn ? "Estimated Area (Optional, m²)" : "Estimasi Luas (Opsional, m²)"}
        </label>
        <input
          id="wa-size"
          type="text"
          placeholder={isEn ? "Example: 350" : "Contoh: 350"}
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="w-full bg-[#14171A] border border-white/20 rounded-md px-3 py-2.5 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#D98A2B]"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-[#D98A2B] text-[#14171A] text-xs font-bold tracking-[0.14em] uppercase px-6 py-3.5 rounded-md hover:bg-[#E8A84C] transition-colors cursor-pointer"
      >
        <span>{isEn ? "Send via WhatsApp" : "Konsultasi via WhatsApp"}</span>
        <span aria-hidden="true">→</span>
      </button>
      <p className="text-[11px] text-neutral-400 leading-relaxed">
        {isEn
          ? "After sending, our technical team responds within 2 business hours to schedule an on-site survey and itemized BOQ."
          : "Setelah mengirim, tim teknik kami merespons < 2 jam kerja untuk menjadwalkan survei lokasi & penyusunan RAB tertulis."}
      </p>
    </form>
  );
}
