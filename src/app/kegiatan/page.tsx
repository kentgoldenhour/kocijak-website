"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, X, ArrowRight, User } from "lucide-react";
import {
  KEGIATAN_ARTICLES,
  type ArticleCategory,
  type KegiatanArticle,
} from "@/data/kociData";
import { EditorialCover } from "@/components/EditorialVisual";

const CATEGORIES: ArticleCategory[] = [
  "Semua",
  "Kegiatan Sosial",
  "Promosi Pariwisata",
  "Budaya Tionghoa",
  "Artikel & Wawasan",
];

export default function KegiatanPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ArticleCategory>("Semua");
  const [activeArticle, setActiveArticle] = useState<KegiatanArticle | null>(
    null
  );

  const featuredArticle = useMemo(
    () => KEGIATAN_ARTICLES.find((a) => a.featured) ?? KEGIATAN_ARTICLES[0],
    []
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "Semua") {
      return KEGIATAN_ARTICLES.filter((a) => a.id !== featuredArticle.id);
    }
    return KEGIATAN_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory, featuredArticle.id]);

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
            Publikasi &amp; Dokumentasi
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#1C1917] sm:text-5xl">
            Kegiatan &amp; Artikel
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Laporan kegiatan sosial, promosi pariwisata DKI Jakarta, serta
            tulisan mendalam seputar warisan budaya Tionghoa.
          </p>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <div className="glass-surface relative z-0 inline-flex flex-wrap justify-center gap-1.5 rounded-3xl p-1.5 sm:rounded-full">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative z-10 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-[#FAF8F5]"
                      : "text-[#57534E] hover:text-[#1C1917]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="kegiatan-cat-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#8B1E24] shadow-sm"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {selectedCategory === "Semua" && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            onClick={() => setActiveArticle(featuredArticle)}
            className="glass-surface-interactive group mt-10 grid cursor-pointer overflow-hidden rounded-3xl lg:grid-cols-12"
          >
            <div className="relative h-64 overflow-hidden lg:col-span-6 lg:h-auto lg:min-h-[340px]">
              <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                <EditorialCover
                  hanzi={featuredArticle.hanziWatermark}
                  label={featuredArticle.location}
                  variant="crimson"
                  className="h-full w-full"
                />
              </div>
              <span className="absolute top-4 left-4 rounded-full bg-[#8B1E24] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                Sorotan Utama
              </span>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#57534E]">
                  <span className="rounded-full border border-[#C59B27]/40 bg-[#C59B27]/10 px-3 py-0.5 font-semibold text-[#9A7616]">
                    {featuredArticle.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#8B1E24]" />
                    {featuredArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#C59B27]" />
                    {featuredArticle.readingTime}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-2xl leading-snug font-bold text-[#1C1917] transition-colors group-hover:text-[#8B1E24] sm:text-3xl">
                  {featuredArticle.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#1C1917]/10 pt-4">
                <div className="flex flex-wrap gap-2">
                  {featuredArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/70 px-2.5 py-0.5 text-[11px] font-medium text-[#57534E]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B1E24]">
                  Baca Artikel
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </motion.article>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => setActiveArticle(article)}
              className="glass-surface-interactive group flex cursor-pointer flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                  <EditorialCover
                    hanzi={article.hanziWatermark}
                    label={article.location}
                    variant={idx % 2 === 0 ? "gold" : "ink"}
                    className="h-full w-full"
                  />
                </div>
                <span className="absolute top-3 left-3 rounded-full border border-white/80 bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#1C1917] backdrop-blur-md">
                  {article.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-3 text-[11px] text-[#57534E]">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readingTime}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl leading-snug font-bold text-[#1C1917] transition-colors group-hover:text-[#8B1E24]">
                    {article.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#57534E]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#1C1917]/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/65 px-2 py-0.5 text-[10px] font-medium text-[#57534E]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8B1E24]">
                    Baca Artikel
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/40 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface-strong relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-10"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Tutup"
                className="sticky top-0 float-right flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/85 text-[#1C1917] shadow-sm hover:text-[#8B1E24]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full bg-[#8B1E24]/10 px-3 py-1 text-xs font-bold text-[#8B1E24]">
                {activeArticle.category}
              </span>

              <h2 className="mt-4 font-serif text-3xl leading-tight font-bold text-[#1C1917] sm:text-4xl">
                {activeArticle.title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#57534E]">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-[#8B1E24]" />
                  {activeArticle.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#C59B27]" />
                  {activeArticle.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#8B1E24]" />
                  {activeArticle.readingTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C59B27]" />
                  {activeArticle.location}
                </span>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/80">
                <EditorialCover
                  hanzi={activeArticle.hanziWatermark}
                  label={activeArticle.location}
                  variant="crimson"
                  className="h-52 w-full"
                />
              </div>

              <div className="mt-7 space-y-4 text-sm leading-relaxed text-[#1C1917]/90 sm:text-base">
                {activeArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-[#1C1917]/10 pt-5">
                {activeArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#1C1917]/10 bg-white/70 px-3 py-1 text-xs font-medium text-[#57534E]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
