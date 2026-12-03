"use client";

import { motion } from "framer-motion";

export function AmbientOrbs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        animate={{
          x: [0, 36, -20, 0],
          y: [0, 28, -16, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(139,30,36,0.14) 0%, rgba(139,30,36,0.03) 65%, transparent 100%)",
        }}
      />

      <motion.div
        animate={{
          x: [0, -40, 24, 0],
          y: [0, 32, -24, 0],
          scale: [1, 0.94, 1.08, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-16 -right-32 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(197,155,39,0.14) 0%, rgba(197,155,39,0.04) 65%, transparent 100%)",
        }}
      />

      <motion.div
        animate={{
          x: [0, 28, -28, 0],
          y: [0, -24, 24, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(197,155,39,0.10) 0%, rgba(139,30,36,0.06) 60%, transparent 100%)",
        }}
      />

      <motion.div
        animate={{
          x: [0, -24, 18, 0],
          y: [0, -32, 16, 0],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 right-12 h-[440px] w-[440px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(139,30,36,0.11) 0%, rgba(197,155,39,0.03) 70%, transparent 100%)",
        }}
      />
    </div>
  );
}
