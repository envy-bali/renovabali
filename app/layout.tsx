import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.renovabali.com"),
  title: {
    default: "RenovaBali — Jasa Bongkar & Renovasi Villa, Hotel di Bali",
    template: "%s | RenovaBali",
  },
  description:
    "Kontraktor jasa bongkar bangunan, pembongkaran terkendali, dan renovasi total vila, hotel, serta bangunan komersial di Bali.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://www.renovabali.com",
    siteName: "RenovaBali",
    title: "RenovaBali — Jasa Bongkar & Renovasi Villa, Hotel di Bali",
    description:
      "Kontraktor jasa bongkar bangunan, pembongkaran terkendali, dan renovasi total vila, hotel, serta bangunan komersial di Bali.",
    images: [
      {
        url: "/images/hero-demolition.webp",
        width: 1344,
        height: 756,
        alt: "RenovaBali — Jasa Bongkar dan Renovasi Bangunan di Bali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RenovaBali — Jasa Bongkar & Renovasi Villa, Hotel di Bali",
    description:
      "Kontraktor jasa bongkar bangunan dan renovasi total vila, hotel, serta bangunan komersial di Bali.",
    images: ["/images/hero-demolition.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#14171A] font-sans">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
