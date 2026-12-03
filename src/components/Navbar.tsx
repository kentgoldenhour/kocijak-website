"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/sejarah", label: "Tentang & Sejarah" },
  { href: "/pengurus", label: "Pengurus" },
  { href: "/keanggotaan", label: "Keanggotaan" },
  { href: "/kegiatan", label: "Kegiatan" },
  { href: "/voting", label: "Voting" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-[#FAF8F5] shadow-[0_4px_20px_rgba(28,25,23,0.04)]">
      <nav
        aria-label="Navigasi Utama"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="seal-stamp h-9 w-9 text-xs transition-transform duration-300 group-hover:scale-105">
            椰城
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl">
              Koko Cici Jakarta
            </span>
            <span className="hidden text-[10px] font-medium tracking-widest text-[#57534E] uppercase sm:block">
              DKI Jakarta
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#8B1E24]"
                    : "text-[#57534E] hover:text-[#1C1917]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-[#C59B27]/35 bg-white shadow-xs"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            href="/pendaftaran"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#A62930] px-5 py-2 text-sm font-semibold text-[#FAF8F5] shadow-[0_6px_20px_rgba(139,30,36,0.22)] ring-1 ring-[#C59B27]/40 transition-all hover:scale-[1.02]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F6DFA0]" />
            <span>Pendaftaran</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-[#1C1917] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-stone-200/80 bg-[#FAF8F5] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-[#C59B27]/35 bg-white text-[#8B1E24]"
                        : "text-[#1C1917] hover:bg-white/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/pendaftaran"
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#A62930] px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-[#C59B27]/40"
              >
                <Sparkles className="h-4 w-4 text-[#F6DFA0]" />
                <span>Pendaftaran</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
