import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AmbientOrbs } from "@/components/AmbientOrbs";
import { MinimalCursor } from "@/components/MinimalCursor";
import { Navbar } from "@/components/Navbar";
import { PromoBanner } from "@/components/PromoBanner";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Ikatan Koko Cici Jakarta — Duta Pariwisata, Sosial & Budaya Tionghoa DKI Jakarta",
  description:
    "Portal resmi Ikatan Koko Cici Jakarta (kokocicijakarta.com), duta pariwisata, sosial, dan budaya Tionghoa DKI Jakarta sejak 2002.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#FAF8F5] text-[#1C1917] antialiased">
        <MinimalCursor />
        <AmbientOrbs />
        <Navbar />
        <PromoBanner />
        <main className="relative min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
