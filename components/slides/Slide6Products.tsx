"use client";

import { motion } from "framer-motion";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";
import Image from "next/image";

const PRODUCTS = [
  { num: "01", name: "Buku Fisik", desc: "Print-on-demand. Zero inventory risk.", icon: "book" },
  { num: "02", name: "Ebook", desc: "PDF dengan watermark per user.", icon: "doc" },
  { num: "03", name: "Buku Interaktif", desc: "HTML interaktif (model Buku Saku).", icon: "interactive" },
  { num: "04", name: "Audiobook", desc: "Interview praktisi senior.", icon: "headphone" },
  { num: "05", name: "Video Course", desc: "Cohort course terstruktur.", icon: "film" },
  { num: "06", name: "Video Tutorial", desc: "On-demand short-form library.", icon: "search-play" },
  { num: "07", name: "Mining Apps", desc: "Kalkulator, reference, simulator.", icon: "phone" },
];

const BENEFITS = [
  "Supply scaling tanpa kita produksi semua",
  "Network effect — semakin banyak creator, semakin valuable",
  "Monetisasi knowledge senior tambang",
  "Defensible moat yang sulit ditiru kompetitor",
];

function ProductIcon({ type }: { type: string }) {
  const stroke = "var(--accent-navy)";
  switch (type) {
    case "book":
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5">
          <path d="M3 6 L16 4 L29 6 L29 26 L16 24 L3 26 Z" />
          <line x1="16" y1="4" x2="16" y2="24" />
        </svg>
      );
    case "doc":
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5">
          <rect x="6" y="4" width="20" height="24" rx="2" />
          <line x1="10" y1="10" x2="22" y2="10" /><line x1="10" y1="14" x2="22" y2="14" />
          <line x1="10" y1="18" x2="22" y2="18" /><line x1="10" y1="22" x2="18" y2="22" />
        </svg>
      );
    case "interactive":
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5">
          <rect x="4" y="6" width="24" height="20" rx="2" />
          <path d="M13 13 L18 16 L13 19 Z" fill="var(--accent-gold)" stroke="none" />
        </svg>
      );
    case "headphone":
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5">
          <path d="M4 18 Q 4 6 16 6 Q 28 6 28 18" />
          <rect x="3" y="18" width="6" height="10" rx="2" fill={stroke} />
          <rect x="23" y="18" width="6" height="10" rx="2" fill={stroke} />
        </svg>
      );
    case "film":
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5">
          <rect x="3" y="9" width="26" height="16" rx="1" />
          <rect x="6" y="12" width="2" height="2" fill={stroke} stroke="none" />
          <rect x="6" y="20" width="2" height="2" fill={stroke} stroke="none" />
          <rect x="24" y="12" width="2" height="2" fill={stroke} stroke="none" />
          <rect x="24" y="20" width="2" height="2" fill={stroke} stroke="none" />
          <path d="M14 14 L20 17 L14 20 Z" fill="var(--accent-gold)" stroke="none" />
        </svg>
      );
    case "search-play":
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5">
          <circle cx="14" cy="14" r="10" />
          <path d="M11 11 L18 14 L11 17 Z" fill="var(--accent-gold)" stroke="none" />
          <line x1="22" y1="22" x2="28" y2="28" />
        </svg>
      );
    case "phone":
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5">
          <rect x="9" y="3" width="14" height="26" rx="3" />
          <rect x="11" y="6" width="10" height="5" fill={stroke} stroke="none" />
          <circle cx="13" cy="15" r=".8" fill={stroke} />
          <circle cx="16" cy="15" r=".8" fill={stroke} />
          <circle cx="19" cy="15" r=".8" fill={stroke} />
          <circle cx="13" cy="19" r=".8" fill={stroke} />
          <circle cx="16" cy="19" r=".8" fill={stroke} />
          <circle cx="19" cy="19" r=".8" fill="var(--accent-gold)" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Slide6Products() {
  return (
    <div className="slide paper-grain overflow-y-auto">
      <div className="min-h-full px-8 lg:px-32 pt-20 pb-24 flex flex-col">
        {/* Headline */}
        <motion.h2
          className="text-heading text-navy max-w-[1200px] mb-6"
          style={{ fontSize: "clamp(28px, 4vw, 50px)" }}
          {...revealAt(400)}
        >
          Tujuh format produk dalam satu portal. Mulai dari kita.{" "}
          <br />
          Lalu{" "}
          <em className="text-terracotta">kita buka untuk creator lain</em>.
        </motion.h2>

        {/* SECTION 1: 7 product cards */}
        <motion.div {...fadeAt(800)}>
          <div className="text-mono-label text-navy mb-3">
            BULAN 1–6 <span className="text-gold">·</span> KITA BANGUN TUJUH FORMAT
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {PRODUCTS.map((p, i) => (
              <motion.div
                key={i}
                className="bg-card border border-line-subtle rounded p-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT, delay: 1.0 + i * 0.08 }}
              >
                <div className="flex justify-between items-start mb-3">
                  <ProductIcon type={p.icon} />
                  <span className="text-mono-small text-gold">{p.num}</span>
                </div>
                <div className="font-display text-navy font-medium text-[15px] leading-tight">
                  {p.name}
                </div>
                <div className="text-secondary mt-2" style={{ fontSize: "11px", lineHeight: 1.5 }}>
                  {p.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* SECTION 2: Marketplace flow */}
        <motion.div className="mt-8 flex-1" {...fadeAt(1800)}>
          <div className="text-mono-label text-navy mb-3">
            BULAN 6–12 <span className="text-gold">·</span> MARKETPLACE TERBUKA UNTUK CREATOR LAIN
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            {/* Flow diagram */}
            <div className="lg:col-span-3">
              <svg viewBox="0 0 720 280" width="100%" className="max-h-[240px]">
                <defs>
                  <marker id="arr6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0 0 L10 5 L0 10 Z" fill="var(--accent-navy)" />
                  </marker>
                  <marker id="arrG6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0 0 L10 5 L0 10 Z" fill="var(--accent-gold)" />
                  </marker>
                </defs>

                {/* Connection lines */}
                <line x1="140" y1="140" x2="300" y2="140" stroke="var(--accent-navy)" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#arr6)" />
                <line x1="420" y1="140" x2="580" y2="140" stroke="var(--accent-navy)" strokeWidth="1.5" markerEnd="url(#arr6)" />
                <path d="M300 175 Q 220 210 140 175" stroke="var(--accent-gold)" strokeWidth="1.5" fill="none" markerEnd="url(#arrG6)" />

                {/* Labels */}
                <text x="220" y="128" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill="var(--accent-navy)">KONTEN</text>
                <text x="500" y="128" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill="var(--accent-navy)">PRODUK</text>
                <text x="220" y="232" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill="var(--accent-gold)">REVENUE 50–70%</text>

                {/* Node 1: Creator */}
                <g transform="translate(80 140)">
                  <circle r="50" fill="var(--bg-card)" stroke="var(--accent-navy)" strokeWidth="1.5" />
                  <circle cx="0" cy="-10" r="8" fill="none" stroke="var(--accent-navy)" strokeWidth="1.5" />
                  <path d="M-12 14 Q 0 2 12 14" fill="none" stroke="var(--accent-navy)" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="12" y1="-4" x2="18" y2="-10" stroke="var(--accent-gold)" strokeWidth="2" />
                </g>
                <text x="80" y="210" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill="var(--accent-navy)">CREATOR</text>

                {/* Node 2: MineCloud */}
                <g transform="translate(360 140)">
                  <circle r="62" fill="rgba(212,160,74,0.1)" />
                  <circle r="52" fill="var(--bg-card)" stroke="var(--accent-gold)" strokeWidth="2" className="animate-ore-glow" />
                  <image href="/minecloud-logo.png" x="-36" y="-38" width="72" height="72" preserveAspectRatio="xMidYMid meet" />
                </g>
                <text x="360" y="220" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill="var(--accent-navy)">MINECLOUD</text>

                {/* Node 3: Buyers */}
                <g transform="translate(640 140)">
                  <circle r="50" fill="var(--bg-card)" stroke="var(--accent-navy)" strokeWidth="1.5" />
                  <circle cx="-8" cy="-8" r="6" fill="none" stroke="var(--accent-navy)" strokeWidth="1.5" />
                  <circle cx="8" cy="-8" r="6" fill="none" stroke="var(--accent-navy)" strokeWidth="1.5" />
                  <path d="M-18 14 Q -8 4 2 14 Q 10 4 18 14" fill="none" stroke="var(--accent-navy)" strokeWidth="1.5" />
                </g>
                <text x="640" y="210" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill="var(--accent-navy)">PEMBELI</text>
              </svg>
            </div>

            {/* Benefits */}
            <div className="lg:col-span-2">
              <div className="text-mono-label text-navy mb-3">MENGAPA MARKETPLACE PENTING</div>
              <ul className="space-y-3">
                {BENEFITS.map((b, i) => (
                  <motion.li
                    key={i}
                    className="flex gap-3 items-start"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT, delay: 2.4 + i * 0.12 }}
                  >
                    <span className="flex-shrink-0 w-2.5 h-2.5 rounded-full bg-gold mt-1.5" />
                    <span className="text-navy" style={{ fontSize: "14px", lineHeight: 1.55 }}>{b}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom pullquote */}
        <motion.div
          className="mt-8 text-center py-5 border-t border-b border-gold max-w-[900px] mx-auto"
          {...revealAt(3200)}
        >
          <p className="text-subhead text-navy" style={{ fontSize: "clamp(16px, 1.8vw, 22px)" }}>
            MineCloud bukan toko buku tambang.
            <br />
            MineCloud adalah{" "}
            <span className="text-gold not-italic font-medium">
              YouTube-nya konten edukasi tambang Indonesia
            </span>
            .
          </p>
        </motion.div>
      </div>
    </div>
  );
}
