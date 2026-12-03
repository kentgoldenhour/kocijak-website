"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Compass, HeartHandshake, Landmark, ChevronDown } from "lucide-react";
import { EditorialPortrait } from "@/components/EditorialVisual";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yCard1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yCard2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[calc(100vh-6rem)] items-center overflow-hidden px-4 py-12 sm:px-6 lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Column */}
        <motion.div
          style={{ y: yText }}
          className="relative z-10 lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/80 bg-white/70 px-4 py-1.5 shadow-sm backdrop-blur-xl"
          >
            <span className="seal-stamp h-5 w-5 text-[9px]">椰城</span>
            <span className="text-xs font-semibold tracking-wider text-[#8B1E24] uppercase">
              Sejak 2002 • DKI Jakarta
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-6 font-serif text-4xl leading-[1.12] font-bold tracking-tight text-[#1C1917] sm:text-5xl lg:text-6xl"
          >
            Duta Pariwisata, Sosial &amp; Budaya Tionghoa DKI Jakarta
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-lg"
          >
            Wadah generasi muda Tionghoa-Indonesia di Ibu Kota yang aktif
            mempromosikan pariwisata daerah, menggerakkan aksi sosial, dan
            merawat akulturasi budaya Jakarta.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-8 h-px w-32 origin-left bg-gradient-to-r from-[#8B1E24]/60 via-[#C59B27]/60 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/sejarah"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#8B1E24] px-7 py-3.5 text-sm font-semibold text-[#FAF8F5] shadow-[0_10px_28px_rgba(139,30,36,0.28)] ring-1 ring-[#C59B27]/40 transition-all hover:scale-[1.02] hover:bg-[#75171C]"
            >
              <span>Jelajahi Kisah Kami</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/pendaftaran"
              className="glass-surface-interactive inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-[#1C1917]"
            >
              <span>Info Pendaftaran</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Column: Parallax Floating Glass Cards */}
        <div className="relative flex min-h-[420px] items-center justify-center lg:col-span-5 lg:min-h-[520px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="glass-surface-strong relative z-10 w-full max-w-[340px] rounded-3xl p-4"
          >
            <div className="grid grid-cols-2 gap-3">
              <EditorialPortrait
                initials="KK"
                gender="koko"
                accentColor="#8B1E24"
                className="h-56"
                badge="Koko"
              />
              <EditorialPortrait
                initials="CC"
                gender="cici"
                accentColor="#C59B27"
                className="h-56"
                badge="Cici"
              />
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/80 bg-white/60 px-4 py-3">
              <div>
                <p className="font-serif text-base font-bold text-[#1C1917]">
                  Tiga Pilar Utama
                </p>
                <p className="text-xs text-[#57534E]">
                  Pariwisata • Sosial • Budaya Tionghoa
                </p>
              </div>
              <div className="seal-stamp h-8 w-8 text-[10px]">椰城</div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: yCard1 }}
            initial={{ opacity: 0, x: -24, y: 16 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            whileHover={{ y: -4, scale: 1.03 }}
            className="glass-surface-interactive absolute top-2 -left-2 z-20 hidden max-w-[210px] rounded-2xl p-3.5 sm:block lg:-left-8"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8B1E24]/10 text-[#8B1E24]">
                <Landmark className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1C1917]">
                  24+ Tahun Mengabdi
                </p>
                <p className="text-[11px] leading-tight text-[#57534E]">
                  Merawat akulturasi budaya di Ibu Kota sejak 2002
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: yCard2 }}
            initial={{ opacity: 0, x: 24, y: 16 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            whileHover={{ y: -4, scale: 1.03 }}
            className="glass-surface-interactive absolute right-0 -bottom-2 z-20 hidden max-w-[225px] rounded-2xl p-3.5 sm:block lg:-right-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C59B27]/15 text-[#9A7616]">
                <HeartHandshake className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1C1917]">
                  Generasi Duta Muda
                </p>
                <p className="text-[11px] leading-tight text-[#57534E]">
                  Kolaborasi aktif bersama Pemprov DKI Jakarta
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass-surface absolute top-10 right-2 z-20 hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#1C1917] sm:flex"
          >
            <Compass className="h-3.5 w-3.5 text-[#8B1E24]" />
            <span>Jakarta • 2002–2026</span>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#visi-misi"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium text-[#57534E] transition-colors hover:text-[#8B1E24] md:flex"
      >
        <span>Gulir untuk menjelajah</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
