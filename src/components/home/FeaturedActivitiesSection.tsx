"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { KEGIATAN_ARTICLES } from "@/data/kociData";
import { EditorialCover } from "@/components/EditorialVisual";

export function FeaturedActivitiesSection() {
  const topThree = KEGIATAN_ARTICLES.slice(0, 3);

  return (
    <section className="relative px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="max-w-xl"
          >
            <span className="text-xs font-bold tracking-[0.2em] text-[#8B1E24] uppercase">
              Jurnal &amp; Dokumentasi
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
              Kegiatan &amp; Artikel Terbaru
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              Sorotan aktivitas pengabdian, promosi destinasi, dan gagasan
              budaya terbaru dari keluarga besar Ikatan Koko Cici Jakarta.
            </p>
          </motion.div>

          <Link
            href="/kegiatan"
            className="glass-surface-interactive inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#1C1917]"
          >
            <span>Lihat Semua Kegiatan</span>
            <ArrowRight className="h-4 w-4 text-[#8B1E24]" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="glass-surface-interactive group flex flex-col overflow-hidden rounded-3xl lg:col-span-7"
          >
            <div className="relative h-64 overflow-hidden sm:h-72">
              <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                <EditorialCover
                  hanzi={topThree[0].hanziWatermark}
                  label={topThree[0].location}
                  variant="crimson"
                  className="h-full w-full"
                />
              </div>
              <span className="absolute top-4 left-4 rounded-full bg-[#8B1E24] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                {topThree[0].category}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#57534E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#C59B27]" />
                    {topThree[0].date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#8B1E24]" />
                    {topThree[0].readingTime}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl leading-snug font-bold text-[#1C1917] transition-colors group-hover:text-[#8B1E24] sm:text-3xl">
                  {topThree[0].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  {topThree[0].excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#1C1917]/10 pt-4">
                <div className="flex flex-wrap gap-2">
                  {topThree[0].tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#1C1917]/10 bg-white/60 px-2.5 py-0.5 text-[11px] font-medium text-[#57534E]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/kegiatan"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#8B1E24] hover:underline"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.article>

          <div className="flex flex-col gap-6 lg:col-span-5">
            {topThree.slice(1).map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.1 * (idx + 1) }}
                className="glass-surface-interactive group flex flex-1 flex-col overflow-hidden rounded-3xl sm:flex-row lg:flex-col xl:flex-row"
              >
                <div className="relative h-44 shrink-0 overflow-hidden sm:h-auto sm:w-44 lg:h-40 lg:w-full xl:h-auto xl:w-44">
                  <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                    <EditorialCover
                      hanzi={article.hanziWatermark}
                      variant={idx === 0 ? "gold" : "ink"}
                      className="h-full w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="inline-block rounded-full border border-[#C59B27]/35 bg-[#C59B27]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#9A7616]">
                      {article.category}
                    </span>
                    <h3 className="mt-3 font-serif text-xl leading-snug font-bold text-[#1C1917] transition-colors group-hover:text-[#8B1E24]">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#57534E]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[11px] text-[#57534E]">
                    <span>{article.date}</span>
                    <Link
                      href="/kegiatan"
                      className="inline-flex items-center gap-1 font-bold text-[#8B1E24] hover:underline"
                    >
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
