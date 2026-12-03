"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";

interface RotaryYearDialProps {
  years: number[];
  selectedYear: number;
  onSelectYear: (year: number) => void;
}

/**
 * Right-edge radial spoke year selector.
 * Uses click, pointer drag, and stepper buttons (without hijacking page scroll).
 */
export function RotaryYearDial({
  years,
  selectedYear,
  onSelectYear,
}: RotaryYearDialProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragStartY, setDragStartY] = useState<number | null>(null);
  const [dragStartIdx, setDragStartIdx] = useState<number>(0);

  const count = years.length;
  const selectedIndex = Math.max(0, years.indexOf(selectedYear));

  const width = 220;
  const height = 380;
  const cx = 236;
  const cy = height / 2;
  const innerLineRadius = 80;
  const outerLineRadius = 140;
  const labelRadius = 156;
  const stepDeg = 18;

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    setDragStartY(e.clientY);
    setDragStartIdx(selectedIndex);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragStartY === null) return;
    const deltaY = e.clientY - dragStartY;
    const steps = Math.round(deltaY / 28);
    // Drag ke bawah (deltaY > 0) -> tahun lebih terkini (+steps)
    // Drag ke atas (deltaY < 0) -> tahun lebih lama (-steps)
    const nextIdx = Math.max(0, Math.min(count - 1, dragStartIdx + steps));
    if (years[nextIdx] !== undefined && years[nextIdx] !== selectedYear) {
      onSelectYear(years[nextIdx]);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragStartY !== null) {
      setDragStartY(null);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // ^ (naik) = ke tahun terkini
  const handleNewer = () => {
    const nextIdx = Math.min(count - 1, selectedIndex + 1);
    onSelectYear(years[nextIdx]);
  };

  // v (turun) = ke tahun sebelumnya
  const handleOlder = () => {
    const prevIdx = Math.max(0, selectedIndex - 1);
    onSelectYear(years[prevIdx]);
  };

  return (
    <div className="flex flex-col items-end select-none">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="h-[340px] w-[200px] cursor-grab touch-none active:cursor-grabbing sm:h-[380px] sm:w-[220px]"
        role="slider"
        aria-label="Pemilih Tahun Angkatan"
        aria-valuemin={years[0]}
        aria-valuemax={years[count - 1]}
        aria-valuenow={selectedYear}
      >
        {years.map((year, idx) => {
          const offset = idx - selectedIndex;
          if (Math.abs(offset) > 4) return null;

          const angleDeg = 180 + offset * stepDeg;
          const rad = (angleDeg * Math.PI) / 180;
          const isSelected = offset === 0;

          const x1 = cx + (isSelected ? 40 : innerLineRadius) * Math.cos(rad);
          const y1 = cy + (isSelected ? 40 : innerLineRadius) * Math.sin(rad);
          const x2 = cx + outerLineRadius * Math.cos(rad);
          const y2 = cy + outerLineRadius * Math.sin(rad);
          const lx = cx + labelRadius * Math.cos(rad);
          const ly = cy + labelRadius * Math.sin(rad);

          const opacity = Math.max(0.24, 1 - Math.abs(offset) * 0.2);

          return (
            <motion.g
              key={year}
              initial={false}
              animate={{ opacity }}
              transition={{ duration: 0.22 }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectYear(year);
              }}
              className="cursor-pointer"
            >
              <motion.line
                animate={{ x1, y1, x2, y2 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                stroke={isSelected ? "#8B1E24" : "#A8A29E"}
                strokeWidth={isSelected ? 2.2 : 1.2}
                strokeLinecap="round"
              />
              <motion.text
                animate={{ x: lx, y: ly }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                textAnchor="end"
                dominantBaseline="central"
                className={
                  isSelected
                    ? "fill-[#8B1E24] font-serif text-[26px] font-bold tracking-tight"
                    : "fill-[#78716C] text-[14px] font-medium"
                }
              >
                {year}
              </motion.text>
            </motion.g>
          );
        })}
      </svg>

      {/* Clean Stepper Buttons: ^ = Tahun Terkini, v = Tahun Sebelumnya */}
      <div className="mt-1 flex items-center gap-2 pr-4">
        <button
          type="button"
          onClick={handleNewer}
          disabled={selectedIndex === count - 1}
          aria-label="Ke tahun lebih terkini"
          title="Tahun lebih terkini"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#1C1917] shadow-xs transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24] disabled:opacity-35"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleOlder}
          disabled={selectedIndex === 0}
          aria-label="Ke tahun sebelumnya"
          title="Tahun sebelumnya"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#1C1917] shadow-xs transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24] disabled:opacity-35"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
