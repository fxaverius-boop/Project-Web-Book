"use client";

import { motion } from "framer-motion";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";
import FragmentedLearning from "@/components/visuals/FragmentedLearning";

interface PanelData {
  num: string;
  title: string;
  description: string;
  iconPath: string;
}

const PANELS: PanelData[] = [
  {
    num: "#01",
    title: "Knowledge tersebar di puluhan platform",
    description:
      "Mahasiswa harus berburu informasi di YouTube, Telegram, blog, forum, buku, dan grup WhatsApp. Tidak ada satu tempat yang menyediakan knowledge tambang berkualitas secara terstruktur dalam Bahasa Indonesia.",
    iconPath:
      "M6,8 L10,4 M14,12 L18,8 M22,16 L26,12 M10,18 L14,14 M18,22 L22,18",
  },
  {
    num: "#02",
    title: "Tidak tahu mana sumber yang bisa dipercaya",
    description:
      "Konten gratis di internet kualitas variabel — bisa outdated, salah, atau bahkan misleading. Fresh graduate sering belajar dari sumber yang justru memberikan informasi yang harus mereka 'lupakan' setelah masuk lapangan.",
    iconPath:
      "M16,6 A8,8 0 1,1 16,5.9 M16,14 L16,18 M16,22 L16,22.1",
  },
  {
    num: "#03",
    title: "Kampus mengajar teori, lapangan butuh praktik",
    description:
      "Kurikulum kampus sering tertinggal dari realitas lapangan. Mahasiswa lulus dengan textbook knowledge, tapi tidak tahu cara baca dispatch report, hitung cycle time, atau memahami dynamic operasional pit.",
    iconPath:
      "M4,20 L12,20 M12,16 L12,20 M20,20 L28,20 M20,16 L20,20 M12,16 L16,12 M20,16 L16,12",
  },
];

export default function Slide3Fragmentation() {
  return (
    <div className="slide paper-grain overflow-y-auto">
      <div className="min-h-full px-8 lg:px-32 pt-20 pb-24 flex flex-col">
        {/* Headline */}
        <motion.h2
          className="text-heading text-navy max-w-[900px] mb-6"
          style={{ fontSize: "clamp(28px, 4vw, 56px)" }}
          {...revealAt(400)}
        >
          Mahasiswa dan fresh graduate tambang Indonesia{" "}
          <em className="text-terracotta">belajar dari ribuan sumber</em> —
          yang berserakan dan tidak terhubung.
        </motion.h2>

        {/* Lead paragraph */}
        <motion.p
          className="text-subhead text-navy max-w-[800px] mx-auto text-center mb-8"
          style={{ fontSize: "clamp(16px, 1.5vw, 22px)" }}
          {...revealAt(800)}
        >
          Generasi muda tambang Indonesia tidak kekurangan informasi.
          <br />
          Mereka kelebihan — tapi semua tersebar tanpa peta.
        </motion.p>

        {/* Hero visual */}
        <motion.div className="mb-8 flex-shrink-0" {...fadeAt(1200)}>
          <FragmentedLearning />
        </motion.div>

        {/* Three problem panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {PANELS.map((panel, i) => (
            <motion.div
              key={i}
              className="bg-card border border-line-subtle rounded p-6 lg:p-8"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                ease: EASE_OUT,
                delay: 3.6 + i * 0.2,
              }}
            >
              {/* Hand-drawn icon */}
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                className="mb-4"
              >
                <path
                  d={panel.iconPath}
                  stroke="var(--accent-terracotta)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>

              <div className="text-mono-label text-gold mb-2">
                {panel.num}
              </div>
              <h3
                className="font-display font-medium text-navy mb-3"
                style={{ fontSize: "20px" }}
              >
                {panel.title}
              </h3>
              <p className="font-body text-navy" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                {panel.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          className="max-w-[800px] mx-auto text-center py-6"
          {...revealAt(4400)}
        >
          <div className="w-16 h-[1px] bg-gold mx-auto mb-6" />
          <p
            className="text-subhead text-navy"
            style={{ fontSize: "clamp(16px, 1.5vw, 22px)" }}
          >
            Ada ribuan jam knowledge tambang berharga di Indonesia.
            <br />
            Yang dibutuhkan bukan{" "}
            <span className="line-through opacity-50">
              lebih banyak konten
            </span>{" "}
            — tapi{" "}
            <span className="text-gold not-italic font-medium">
              satu tempat yang mengkurasi, menyatukan, dan menyajikannya dengan
              baik
            </span>
            .
          </p>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-6" />
        </motion.div>
      </div>
    </div>
  );
}
