"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, HeartHandshake, Sparkles, CheckCircle2 } from "lucide-react";

const PILLARS = [
  {
    key: "pariwisata",
    hanzi: "旅",
    title: "Pariwisata",
    tagline: "Wajah Ramah Destinasi Jakarta",
    description:
      "Mendampingi agenda promosi pariwisata DKI Jakarta, memperkenalkan kawasan bersejarah seperti Glodok Pecinan hingga Kepulauan Seribu kepada wisatawan domestik dan mancanegara.",
    metrics: "50+ Agenda Promosi/Tahun",
    icon: <Compass className="h-5 w-5" />,
  },
  {
    key: "sosial",
    hanzi: "社",
    title: "Sosial",
    tagline: "Kepedulian Tanpa Sekat",
    description:
      "Menghadirkan program bakti sosial, donor darah, edukasi anak, dan tanggap bencana sebagai wujud nyata kontribusi generasi muda bagi warga Jakarta.",
    metrics: "30+ Aksi Kemanusiaan",
    icon: <HeartHandshake className="h-5 w-5" />,
  },
  {
    key: "budaya",
    hanzi: "文",
    title: "Budaya",
    tagline: "Harmoni Tradisi & Modernitas",
    description:
      "Merawat dan mengemas kekayaan budaya Tionghoa-Betawi dalam format modern yang edukatif—dari perayaan Imlek, Cap Go Meh, hingga dialog lintas budaya.",
    metrics: "20+ Program Budaya",
    icon: <Sparkles className="h-5 w-5" />,
  },
];

const MISI_LIST = [
  "Mempromosikan destinasi wisata unggulan, ekonomi kreatif, dan kekayaan akulturasi budaya Jakarta ke tingkat nasional maupun internasional.",
  "Menggerakkan aksi sosial dan kemanusiaan yang inklusif bagi masyarakat Jakarta lintas latar belakang.",
  "Melestarikan nilai luhur, seni, kuliner, dan tradisi Tionghoa Indonesia agar tetap relevan bagi generasi muda.",
  "Membangun jejaring kolaborasi strategis bersama pemerintah daerah, komunitas budaya, dan mitra industri.",
];

export function VisionPillarsSection() {
  const [activeTab, setActiveTab] = useState<"visi" | "misi">("visi");
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);

  return (
    <section id="visi-misi" className="relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#8B1E24] uppercase">
            Visi, Misi &amp; Tiga Pilar
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl lg:text-5xl">
            Landasan Pengabdian Kami
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Setiap langkah Ikatan Koko Cici Jakarta bertumpu pada keseimbangan
            antara pelestarian tradisi, kepedulian sosial, dan daya tarik wisata
            Jakarta.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-surface mx-auto mt-12 max-w-4xl rounded-3xl p-6 sm:p-10"
        >
          <div className="flex justify-center">
            <div className="inline-flex rounded-full border border-white/80 bg-white/55 p-1.5 backdrop-blur-md">
              {(["visi", "misi"] as const).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative rounded-full px-6 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[#FAF8F5]"
                        : "text-[#57534E] hover:text-[#1C1917]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="visi-misi-tab"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#8B1E24] shadow-sm"
                      />
                    )}
                    {tab === "visi" ? "Visi Kami" : "Misi Kami"}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 min-h-[140px]">
            <AnimatePresence mode="wait">
              {activeTab === "visi" ? (
                <motion.div
                  key="visi"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="text-center"
                >
                  <p className="font-serif text-xl leading-relaxed font-medium text-[#1C1917] sm:text-2xl">
                    &ldquo;Menjadi wadah generasi muda Tionghoa Indonesia yang
                    berintegritas, berwawasan global, dan berperan aktif sebagai
                    duta terdepan dalam memajukan pariwisata, kepedulian sosial,
                    serta pelestarian budaya Tionghoa di DKI Jakarta.&rdquo;
                  </p>
                </motion.div>
              ) : (
                <motion.ul
                  key="misi"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-4 sm:grid-cols-2"
                >
                  {MISI_LIST.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/55 p-4 text-sm leading-relaxed text-[#1C1917]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const isHovered = hoveredPillar === pillar.key;
            return (
              <motion.div
                key={pillar.key}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onHoverStart={() => setHoveredPillar(pillar.key)}
                onHoverEnd={() => setHoveredPillar(null)}
                whileHover={{ y: -6 }}
                className={`glass-surface-interactive relative overflow-hidden rounded-3xl p-7 sm:p-8 ${
                  isHovered ? "border-[#C59B27]/45" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -bottom-6 font-serif text-[140px] leading-none font-bold text-[#1C1917] opacity-[0.04] transition-transform duration-500 select-none"
                  style={{
                    transform: isHovered
                      ? "scale(1.08) rotate(-4deg)"
                      : "scale(1)",
                  }}
                >
                  {pillar.hanzi}
                </span>

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C59B27]/30 bg-white/80 text-[#8B1E24] shadow-sm">
                        {pillar.icon}
                      </div>
                      <span className="rounded-full border border-[#C59B27]/30 bg-[#C59B27]/10 px-3 py-1 text-[11px] font-semibold text-[#9A7616]">
                        {pillar.metrics}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-bold text-[#1C1917]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold tracking-wider text-[#8B1E24] uppercase">
                      {pillar.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 h-px w-full bg-gradient-to-r from-[#C59B27]/40 to-transparent" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
