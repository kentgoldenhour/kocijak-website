import React from "react";
import Link from "next/link";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-[#1C1917]/10 px-4 pt-12 pb-10 sm:px-6">
      <div className="glass-surface mx-auto max-w-7xl rounded-3xl p-8 sm:p-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="seal-stamp h-11 w-11 text-sm">椰城</div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1C1917]">
                  Ikatan Koko Cici Jakarta
                </h3>
                <p className="text-xs font-medium tracking-wider text-[#8B1E24] uppercase">
                  kokocicijakarta.com
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#57534E]">
              Organisasi resmi para duta pariwisata, sosial, dan budaya Tionghoa
              DKI Jakarta sejak 2002. Berkomitmen merawat keberagaman dan
              memajukan wajah Ibu Kota.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Ikatan Koko Cici Jakarta"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-[#1C1917] transition-all hover:border-[#C59B27]/50 hover:text-[#8B1E24]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok Ikatan Koko Cici Jakarta"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-[#1C1917] transition-all hover:border-[#C59B27]/50 hover:text-[#8B1E24]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube Ikatan Koko Cici Jakarta"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-[#1C1917] transition-all hover:border-[#C59B27]/50 hover:text-[#8B1E24]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold tracking-widest text-[#1C1917] uppercase">
              Navigasi Cepat
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#57534E]">
              <li>
                <Link href="/" className="hover:text-[#8B1E24]">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/sejarah" className="hover:text-[#8B1E24]">
                  Tentang &amp; Sejarah
                </Link>
              </li>
              <li>
                <Link href="/pengurus" className="hover:text-[#8B1E24]">
                  Pengurus
                </Link>
              </li>
              <li>
                <Link href="/keanggotaan" className="hover:text-[#8B1E24]">
                  Keanggotaan
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold tracking-widest text-[#1C1917] uppercase">
              Program &amp; Portal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#57534E]">
              <li>
                <Link href="/kegiatan" className="hover:text-[#8B1E24]">
                  Kegiatan
                </Link>
              </li>
              <li>
                <Link href="/pendaftaran" className="hover:text-[#8B1E24]">
                  Pendaftaran
                </Link>
              </li>
              <li>
                <Link href="/voting" className="hover:text-[#8B1E24]">
                  Voting
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold tracking-widest text-[#1C1917] uppercase">
              Kemitraan &amp; Kontak
            </h4>
            <div className="mt-4 space-y-3 text-sm text-[#57534E]">
              <a
                href="mailto:sekretariat@kokocicijakarta.com"
                className="flex items-center gap-2.5 transition-colors hover:text-[#8B1E24]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#8B1E24]" />
                <span className="truncate">sekretariat@kokocicijakarta.com</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C59B27]" />
                <span>DKI Jakarta, Indonesia</span>
              </div>
              <Link
                href="/pendaftaran"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/40 bg-white/75 px-4 py-1.5 text-xs font-semibold text-[#1C1917] transition-all hover:border-[#8B1E24] hover:text-[#8B1E24]"
              >
                <span>Info Pendaftaran</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#1C1917]/10 pt-6 text-xs text-[#57534E] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Ikatan Koko Cici Jakarta. Seluruh hak
            cipta dilindungi.
          </p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C59B27]" />
            <span>Pariwisata • Sosial • Budaya Tionghoa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
