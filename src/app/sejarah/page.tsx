"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, CheckCircle2 } from "lucide-react";
import { TIMELINE_DATA } from "@/data/kociData";
import { EditorialCover } from "@/components/EditorialVisual";

export default function SejarahPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        {
          rootMargin: "-35% 0px -45% 0px",
          threshold: 0.1,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    const target = sectionRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const activeMilestone = TIMELINE_DATA[activeIndex];

  return (
    <div className="px-4 py-12 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#8B1E24] uppercase">
            Tentang &amp; Sejarah • 2002 – Sekarang
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#1C1917] sm:text-5xl">
            Jejak Langkah &amp; Akulturasi
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Perjalanan lebih dari dua dekade Ikatan Koko Cici Jakarta dalam
            merawat harmoni budaya Tionghoa, kepedulian sosial, dan pariwisata
            Ibu Kota.
          </p>
          <p className="mt-3 text-xs font-medium text-[#9A7616]">
            Pilih tahun di samping atau gulir untuk menelusuri linimasa
          </p>
        </motion.div>

        <div className="sticky top-20 z-30 mt-8 lg:hidden">
          <div className="glass-surface-strong flex items-center justify-between gap-1 overflow-x-auto rounded-full px-3 py-2">
            {TIMELINE_DATA.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => handleDotClick(idx)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition-all ${
                    active
                      ? "bg-[#8B1E24] text-white shadow-sm"
                      : "text-[#57534E] hover:text-[#1C1917]"
                  }`}
                >
                  {item.year}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="glass-surface-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.year}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.32 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-5xl font-bold text-[#8B1E24] sm:text-6xl">
                      {activeMilestone.year}
                    </span>
                    <div className="seal-stamp h-11 w-11 text-base">
                      {activeMilestone.hanziAccent}
                    </div>
                  </div>

                  <p className="mt-2 text-xs font-bold tracking-widest text-[#C59B27] uppercase">
                    {activeMilestone.era}
                  </p>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/80">
                    <EditorialCover
                      hanzi={activeMilestone.hanziAccent}
                      label={`${activeMilestone.year} • ${activeMilestone.location}`}
                      variant={activeIndex % 2 === 0 ? "crimson" : "gold"}
                      className="h-52 w-full"
                    />
                  </div>

                  <h2 className="mt-5 font-serif text-2xl font-bold text-[#1C1917]">
                    {activeMilestone.title}
                  </h2>

                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#57534E]">
                    <MapPin className="h-3.5 w-3.5 text-[#8B1E24]" />
                    <span>{activeMilestone.location}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6">
            {TIMELINE_DATA.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={item.year}
                  ref={(el) => {
                    sectionRefs.current[idx] = el;
                  }}
                  onClick={() => handleDotClick(idx)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5 }}
                  className={`cursor-pointer rounded-3xl p-6 transition-all duration-300 sm:p-8 ${
                    isActive
                      ? "glass-surface-strong border-[#C59B27]/50 ring-1 ring-[#C59B27]/30"
                      : "glass-surface opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-[#8B1E24]/10 px-3.5 py-1 font-serif text-lg font-bold text-[#8B1E24]">
                      {item.year}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-[#9A7616] uppercase">
                      {item.era}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-bold text-[#1C1917]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                    {item.narrative}
                  </p>

                  <div className="mt-5 border-t border-[#1C1917]/10 pt-4">
                    <p className="text-xs font-bold tracking-wider text-[#1C1917] uppercase">
                      Tonggak Penting
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.highlights.map((hl, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2.5 text-sm text-[#57534E]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="hidden lg:sticky lg:top-32 lg:col-span-1 lg:flex lg:flex-col lg:items-center">
            <div className="glass-surface relative flex flex-col items-center gap-5 rounded-full px-2.5 py-5">
              {TIMELINE_DATA.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => handleDotClick(idx)}
                    aria-label={`Tahun ${item.year}`}
                    className="group relative flex flex-col items-center focus:outline-none"
                  >
                    <motion.span
                      animate={{
                        scale: isActive ? 1.35 : 1,
                        backgroundColor: isActive ? "#8B1E24" : "#D6D3D1",
                      }}
                      className="h-3 w-3 rounded-full ring-4 ring-white/70 transition-colors group-hover:bg-[#C59B27]"
                    />
                    <span
                      className={`mt-1 text-[10px] font-bold transition-colors ${
                        isActive ? "text-[#8B1E24]" : "text-[#57534E]"
                      }`}
                    >
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
