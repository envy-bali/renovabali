import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14171A]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-28">
        <div className="max-w-lg text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B87333] mb-3">
            404 • HALAMAN TIDAK DITEMUKAN
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#14171A]">
            Halaman Tidak Tersedia
          </h1>
          <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
            Maaf, halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
            Silakan kembali ke beranda atau pilih layanan kami di Bali.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-[#14171A] text-white text-xs font-semibold tracking-[0.14em] uppercase px-6 py-3.5 rounded-md hover:bg-[#B87333] transition-colors"
            >
              Kembali ke Beranda
            </Link>
            <Link
              href="/#keywords"
              className="inline-flex items-center justify-center border border-neutral-300 bg-white text-[#14171A] text-xs font-semibold tracking-[0.14em] uppercase px-6 py-3.5 rounded-md hover:border-[#14171A] transition-colors"
            >
              Lihat Layanan
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
