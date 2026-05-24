"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";
import IndonesiaMap from "@/components/visuals/IndonesiaMap";

interface StatCard {
  label: string;
  value: string;
  caption: string;
  delay: number;
}

const STATS: StatCard[] = [
  {
    label: "PRODUKSI NIKEL #1",
    value: "2,2 jt ton",
    caption: "59,46% produksi global, 2024 (USGS)",
    delay: 1.4,
  },
  {
    label: "EKSPORTIR BATUBARA #1",
    value: "836 jt ton",
    caption: "Termal terbesar dunia sejak 2018 (ESDM)",
    delay: 1.6,
  },
  {
    label: "PERUSAHAAN AKTIF",
    value: "4.250",
    caption: "IUP minerba aktif (ESDM Juli 2025)",
    delay: 1.8,
  },
  {
    label: "TENAGA KERJA FORMAL",
    value: "308K",
    caption: "Pekerja minerba (ESDM 2023)",
    delay: 2.0,
  },
];

interface TableRow {
  segmen: string;
  populasi: string;
  reachable: string;
  spend: string;
  tam: string;
  isTotal?: boolean;
}

const TABLE_DATA: TableRow[] = [
  { segmen: "Mahasiswa tambang", populasi: "8.000", reachable: "15%", spend: "Rp 150rb", tam: "Rp 180 jt" },
  { segmen: "Fresh graduate", populasi: "3.500", reachable: "25%", spend: "Rp 400rb", tam: "Rp 350 jt" },
  { segmen: "Junior engineer", populasi: "15.000", reachable: "8%", spend: "Rp 800rb", tam: "Rp 960 jt" },
  { segmen: "Mid-level engineer", populasi: "10.000", reachable: "5%", spend: "Rp 2 jt", tam: "Rp 1 M" },
  { segmen: "Corporate B2B", populasi: "4.250 PT", reachable: "0,5%", spend: "Rp 150 jt", tam: "Rp 3,15 M" },
  { segmen: "TOTAL REALISTIC SAM", populasi: "", reachable: "", spend: "", tam: "Rp 5,6 M/tahun", isTotal: true },
];

function AnimatedNumber({ value, delay }: { value: string; delay: number }) {
  return (
    <motion.span
      className="font-display text-navy font-medium"
      style={{ fontSize: "clamp(28px, 3.5vw, 48px)" }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
    >
      {value}
    </motion.span>
  );
}

export default function Slide4Market() {
  return (
    <div className="slide paper-grain overflow-y-auto">
      <div className="min-h-full px-8 lg:px-32 pt-20 pb-24 flex flex-col">
        {/* Headline */}
        <motion.h2
          className="text-heading text-navy max-w-[1000px] mb-8"
          style={{ fontSize: "clamp(28px, 4.5vw, 64px)" }}
          {...revealAt(400)}
        >
          Indonesia, raksasa tambang dunia. Tapi{" "}
          <em className="text-gold">infrastruktur belajarnya</em> tertinggal.
        </motion.h2>

        {/* SECTION 1: Indonesia di Peta Global */}
        <motion.div
          className="text-mono-label text-navy mb-4"
          {...fadeAt(800)}
        >
          INDONESIA DI PETA GLOBAL
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          {/* Map — left 2/5 */}
          <motion.div
            className="lg:col-span-2"
            {...fadeAt(600)}
          >
            <IndonesiaMap />
          </motion.div>

          {/* Stat cards — right 3/5, 2x2 grid */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                className="bg-card border border-line-subtle rounded p-5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: EASE_OUT,
                  delay: stat.delay,
                }}
              >
                <div className="text-mono-label text-navy mb-2" style={{ fontSize: "10px" }}>
                  {stat.label}
                </div>
                <AnimatedNumber value={stat.value} delay={stat.delay + 0.2} />
                <p className="font-body text-secondary mt-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                  {stat.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION 2: TAM Table */}
        <motion.div
          className="text-mono-label text-navy mb-4 mt-4"
          {...fadeAt(2400)}
        >
          TAM YANG REALISTIS DALAM 5 TAHUN
        </motion.div>

        <motion.div
          className="w-full overflow-x-auto mb-6"
          {...fadeAt(2600)}
        >
          <table className="w-full min-w-[600px]">
            <thead>
              <tr
                className="text-mono-label text-navy border-b border-gold"
                style={{ fontSize: "10px" }}
              >
                <th className="text-left pb-3 pr-4 font-medium">SEGMEN</th>
                <th className="text-right pb-3 px-3 font-medium">POPULASI</th>
                <th className="text-right pb-3 px-3 font-medium">REACHABLE</th>
                <th className="text-right pb-3 px-3 font-medium">SPEND/THN</th>
                <th className="text-right pb-3 pl-3 font-medium">TAM/THN</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_DATA.map((row, i) => (
                <motion.tr
                  key={i}
                  className={`${
                    row.isTotal
                      ? "border-t border-gold text-gold font-medium"
                      : i % 2 === 0
                      ? "bg-soft/50"
                      : ""
                  }`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: EASE_OUT,
                    delay: 2.8 + i * 0.1,
                  }}
                >
                  <td
                    className={`py-2.5 pr-4 ${
                      row.isTotal
                        ? "font-display font-medium text-gold pt-4"
                        : "font-body text-navy"
                    }`}
                    style={{ fontSize: row.isTotal ? "15px" : "14px" }}
                  >
                    {row.segmen}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right ${
                      row.isTotal ? "font-display text-gold" : "font-display text-navy"
                    }`}
                    style={{ fontSize: "14px" }}
                  >
                    {row.populasi}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right ${
                      row.isTotal ? "text-gold" : "font-body text-secondary"
                    }`}
                    style={{ fontSize: "14px" }}
                  >
                    {row.reachable}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right ${
                      row.isTotal ? "text-gold" : "font-body text-secondary"
                    }`}
                    style={{ fontSize: "14px" }}
                  >
                    {row.spend}
                  </td>
                  <td
                    className={`py-2.5 pl-3 text-right ${
                      row.isTotal
                        ? "font-display font-medium text-gold pt-4"
                        : "font-display text-navy"
                    }`}
                    style={{ fontSize: row.isTotal ? "16px" : "14px" }}
                  >
                    {row.tam}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          className="max-w-[800px] mx-auto text-center py-4"
          {...revealAt(3600)}
        >
          <div className="w-16 h-[1px] bg-gold mx-auto mb-5" />
          <p
            className="text-subhead text-navy"
            style={{ fontSize: "clamp(16px, 1.5vw, 22px)" }}
          >
            Pasar yang{" "}
            <span className="text-gold not-italic font-medium">
              realistis bisa diraih dalam 5 tahun
            </span>
            , bukan TAM agregat yang inflated.
            <br />
            Lebih dari cukup untuk visi kita — yang dibutuhkan adalah{" "}
            <span className="text-gold not-italic font-medium">
              eksekusi konsisten
            </span>
            .
          </p>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-5" />
        </motion.div>

        {/* Source footer */}
        <motion.div
          className="text-mono-small text-tertiary text-center mt-4"
          {...fadeAt(3800)}
        >
          Sumber: ESDM, USGS, BPS, IMARC Group (2024)
        </motion.div>
      </div>
    </div>
  );
}
