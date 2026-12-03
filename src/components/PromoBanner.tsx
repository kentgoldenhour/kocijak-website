"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export function PromoBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (!SITE_CONFIG.showPromoBanner || dismissed) {
    return null;
  }

  const { badge, title, subtitle, ctaText, ctaLink } = SITE_CONFIG.promoBanner;

  return (
    <div className="w-full border-b border-stone-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E24]/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#8B1E24] uppercase">
            <Calendar className="h-3 w-3" />
            {badge}
          </span>
          <span className="font-semibold text-[#1C1917]">{title}</span>
          <span className="hidden text-[#57534E] md:inline">— {subtitle}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href={ctaLink}
            className="inline-flex items-center gap-1 rounded-full border border-[#C59B27]/45 bg-[#FAF8F5] px-3.5 py-1 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24]"
          >
            <span>{ctaText}</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Tutup pengumuman"
            className="rounded-md p-1 text-[#57534E] transition-colors hover:bg-stone-100 hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
