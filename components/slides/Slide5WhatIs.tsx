"use client";

import { motion } from "framer-motion";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";
import PortalConstellation from "@/components/visuals/PortalConstellation";

export default function Slide5WhatIs() {
  return (
    <div className="slide paper-grain overflow-y-auto">
      <div className="min-h-full px-8 lg:px-32 pt-20 pb-24 flex flex-col">
        {/* Headline */}
        <motion.h2
          className="text-heading text-navy max-w-[1000px] mb-6"
          style={{ fontSize: "clamp(28px, 4.5vw, 64px)" }}
          {...revealAt(400)}
        >
          Satu portal. Semua format.{" "}
          <em className="text-gold">Khusus profesional tambang Indonesia</em>.
        </motion.h2>

        {/* Lead paragraph */}
        <motion.div
          className="max-w-[700px] mx-auto text-center mb-8"
          {...revealAt(800)}
        >
          <p
            className="text-subhead text-navy"
            style={{ fontSize: "clamp(16px, 1.4vw, 20px)" }}
          >
            MineCloud adalah portal terpadu yang menyediakan buku fisik, ebook,
            buku interaktif, audiobook, video course, video tutorial, dan
            aplikasi tambang dalam satu tempat.
          </p>
          <p
            className="text-subhead text-navy mt-4"
            style={{ fontSize: "clamp(16px, 1.4vw, 20px)" }}
          >
            Dirancang untuk profesional tambang Indonesia di setiap tahap karir —
            dari mahasiswa hingga senior.
          </p>
        </motion.div>

        {/* Portal constellation visual */}
        <motion.div className="flex-1 min-h-0 mb-8" {...fadeAt(400)}>
          <PortalConstellation />
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          className="max-w-[800px] mx-auto text-center py-4"
          {...revealAt(3200)}
        >
          <div className="w-16 h-[1px] bg-gold mx-auto mb-5" />
          <p
            className="text-subhead text-navy"
            style={{ fontSize: "clamp(16px, 1.5vw, 22px)" }}
          >
            Yang membuat MineCloud berbeda: bukan satu format dipaksakan ke semua
            orang. Kami sediakan format yang fit dengan cara belajar{" "}
            <span className="text-gold not-italic font-medium">
              masing-masing pengguna
            </span>
            .
          </p>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-5" />
        </motion.div>
      </div>
    </div>
  );
}
