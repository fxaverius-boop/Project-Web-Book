"use client";

import { motion } from "framer-motion";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";

interface ExpansionCard {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  color: string;
  dashed?: boolean;
}

const EXPANSIONS: ExpansionCard[] = [
  {
    num: "01",
    title: "Safety & K3 Specialization",
    subtitle: "Vertikal pertama yang paling urgent",
    description: "K3, SMKP, hazard ID, investigasi kecelakaan, VR safety (Y3–4)",
    tag: "49 FATALITY · 2024",
    color: "var(--accent-terracotta)",
  },
  {
    num: "02",
    title: "Mine Planning & Engineering",
    subtitle: "Vertikal premium untuk engineer",
    description: "Surpac, Minescape, Datamine · resource estimation · pit optimization",
    tag: "JORC · CRIRSCO",
    color: "var(--accent-blue)",
  },
  {
    num: "03",
    title: "ESG & Sustainability",
    subtitle: "Vertikal yang akan booming 3–5 tahun",
    description: "Reklamasi, community dev, carbon accounting, sustainability reporting",
    tag: "IFRS S1/S2 · TCFD · GRI",
    color: "#4A8B6F",
  },
  {
    num: "04",
    title: "Equipment & Technology",
    subtitle: "Vertikal teknis yang spesifik",
    description: "Heavy equipment, autonomous mining, drilling & blasting, ventilation",
    tag: "BEV · AUTOMATION",
    color: "var(--accent-gold)",
  },
  {
    num: "05",
    title: "Regulatory & Compliance",
    subtitle: "Untuk middle-senior management",
    description: "PerMen ESDM, AMDAL, royalty, IUP/IUPK, hilirisasi & smelter",
    tag: "CONTINUOUS LEARNING",
    color: "var(--accent-navy)",
  },
  {
    num: "06",
    title: "Leadership & Management",
    subtitle: "Soft skill untuk pengawas–manager",
    description: "Supervisor leadership, cross-cultural mgmt, crisis comm, decision-making",
    tag: "PENGAWAS → MANAGER",
    color: "var(--accent-terracotta-soft)",
  },
  {
    num: "07 · Y5+",
    title: "International Expansion",
    subtitle: "Lokalisasi untuk pasar ASEAN",
    description: "English content, Filipina, Malaysia, Vietnam, Mongolia, ASEAN partnership",
    tag: "ASEAN MARKET",
    color: "var(--accent-blue)",
    dashed: true,
  },
];

function ExpansionIcon({ index }: { index: number }) {
  const icons = [
    <svg key="0" width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 16 Q 6 6 13 6 Q 20 6 20 16 L 20 18 L 6 18 Z" /><rect x="4" y="18" width="18" height="3" /><path d="M11 12 L13 14 L17 10" /></svg>,
    <svg key="1" width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="13 4 22 9 22 19 13 24 4 19 4 9" /><line x1="13" y1="4" x2="13" y2="14" /><line x1="4" y1="9" x2="13" y2="14" /><line x1="22" y1="9" x2="13" y2="14" /></svg>,
    <svg key="2" width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 22 L13 14" /><path d="M13 14 Q 6 14 6 8 Q 13 8 13 14" /><path d="M13 14 Q 20 14 20 8 Q 13 8 13 14" /><path d="M8 22 L18 22" /></svg>,
    <svg key="3" width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="10" width="14" height="9" rx="1" /><path d="M17 14 L22 14 L22 19 L17 19" /><circle cx="8" cy="20" r="2.5" /><circle cx="19" cy="20" r="2.5" /></svg>,
    <svg key="4" width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 4 L18 4 L20 6 L20 22 L6 22 Z" /><line x1="9" y1="10" x2="17" y2="10" /><line x1="9" y1="13" x2="17" y2="13" /><path d="M9 17 L11 19 L15 15" /></svg>,
    <svg key="5" width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="9" cy="9" r="3" /><circle cx="17" cy="9" r="3" /><path d="M4 20 Q 9 14 14 20" /><path d="M12 20 Q 17 14 22 20" /></svg>,
    <svg key="6" width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="13" cy="13" r="9" /><ellipse cx="13" cy="13" rx="9" ry="4" /><line x1="13" y1="4" x2="13" y2="22" /><circle cx="18" cy="9" r="1.5" fill="var(--accent-gold)" /></svg>,
  ];
  return icons[index] || null;
}

export default function Slide10Expansion() {
  return (
    <div className="slide paper-grain overflow-y-auto">
      <div className="min-h-full px-8 lg:px-32 pt-20 pb-24 flex flex-col">
        {/* Headline */}
        <motion.h2
          className="text-heading text-navy max-w-[1200px] mb-3"
          style={{ fontSize: "clamp(26px, 4vw, 50px)" }}
          {...revealAt(400)}
        >
          24 bulan pertama hanya <span className="font-medium">awal</span>.
          Visi besar MineCloud <em className="text-gold">jauh lebih luas</em>.
        </motion.h2>

        <motion.p
          className="text-subhead text-secondary max-w-[800px] mb-5"
          style={{ fontSize: "clamp(14px, 1.3vw, 18px)" }}
          {...revealAt(700)}
        >
          MineCloud dimulai dari konten edukasi general tambang. Tapi industri kita
          sangat luas — dan ada banyak vertikal spesifik yang underserved.
        </motion.p>

        {/* Center "MineCloud Core" badge */}
        <motion.div
          className="flex items-center gap-4 p-4 border-2 border-gold rounded-md bg-[rgba(212,160,74,0.04)] max-w-[500px] mx-auto mb-5"
          {...fadeAt(900)}
        >
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-card border border-gold flex items-center justify-center animate-ore-glow">
            <svg width="24" height="24" viewBox="-20 -20 40 40">
              <g stroke="var(--accent-navy)" strokeWidth="2" fill="none" strokeLinecap="round">
                <path d="M-12 -8 Q 0 -12 12 -8" />
                <line x1="0" y1="-8" x2="0" y2="14" />
                <circle cx="0" cy="-8" r="2.5" fill="var(--accent-gold)" stroke="none" />
              </g>
            </svg>
          </div>
          <div>
            <div className="text-mono-label text-gold">MINECLOUD CORE</div>
            <div className="text-subhead text-secondary" style={{ fontSize: "13px" }}>
              Konten edukasi tambang general
            </div>
          </div>
        </motion.div>

        {/* Expansion grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1"
          {...fadeAt(1200)}
        >
          {EXPANSIONS.map((card, i) => (
            <motion.div
              key={i}
              className="p-4 rounded-md bg-card"
              style={{
                border: card.dashed ? `1.5px dashed var(--accent-blue-soft)` : `1px solid var(--line-medium)`,
                borderLeft: card.dashed ? undefined : `3px solid ${card.color}`,
                background: card.dashed ? "rgba(135,206,235,.06)" : undefined,
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT, delay: 1.4 + i * 0.1 }}
            >
              <div className="flex justify-between items-start mb-2">
                <div style={{ color: card.color }}>
                  <ExpansionIcon index={i} />
                </div>
                <span className="text-mono-small" style={{ color: card.color, fontSize: "9px" }}>
                  {card.num}
                </span>
              </div>
              <div className="font-display text-navy font-medium text-[13px] leading-tight">
                {card.title}
              </div>
              <div className="text-subhead text-secondary mt-1" style={{ fontSize: "10px" }}>
                {card.subtitle}
              </div>
              <div className="text-secondary mt-2" style={{ fontSize: "10px", lineHeight: 1.5 }}>
                {card.description}
              </div>
              <div
                className="mt-2 text-mono-small"
                style={{ color: card.color, fontSize: "9px", letterSpacing: "0.06em" }}
              >
                {card.tag}
              </div>
            </motion.div>
          ))}

          {/* Filler note */}
          <div className="p-4 rounded-md flex flex-col justify-center">
            <p className="text-mono-small text-tertiary" style={{ lineHeight: 1.55, fontSize: "10px" }}>
              Vertikal berkembang seiring industri tumbuh. Setiap branch adalah peluang — bukan janji.
            </p>
          </div>
        </motion.div>

        {/* Bottom pullquote */}
        <motion.div
          className="mt-6 text-center py-4 border-t border-b border-gold max-w-[900px] mx-auto"
          {...revealAt(2800)}
        >
          <p className="text-subhead text-navy" style={{ fontSize: "clamp(14px, 1.6vw, 20px)" }}>
            MineCloud bukan hanya portal training tambang.
            <br />
            MineCloud adalah{" "}
            <span className="text-gold not-italic font-medium">knowledge ecosystem</span>{" "}
            yang berkembang seiring industri ini berkembang.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
