"use client";

import { motion } from "framer-motion";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";

const MILESTONES = [
  { year: "01", title: "Foundation", metrics: "3K SUB · 400 CUST", revenue: "Rp 100 jt" },
  { year: "02", title: "Marketplace Opens", metrics: "12K SUB · 2K CUST · 1 PILOT", revenue: "Rp 775 jt" },
  { year: "03", title: "B2B Validation", metrics: "25K SUB · 4K CUST · 5 CORP", revenue: "Rp 2,6 M" },
  { year: "04", title: "Market Position", metrics: "50K SUB · 7K CUST · 12 CORP", revenue: "Rp 5,5 M" },
  { year: "05", title: "Established Player", metrics: "80K SUB · 12K CUST · 20 CORP", revenue: "Rp 9–10 M", highlight: true },
];

export default function Slide7Trajectory() {
  return (
    <div className="slide paper-grain overflow-y-auto">
      <div className="min-h-full px-8 lg:px-32 pt-20 pb-24 flex flex-col">
        {/* Headline */}
        <motion.h2
          className="text-heading text-navy max-w-[1100px] mb-6"
          style={{ fontSize: "clamp(28px, 4.5vw, 54px)" }}
          {...revealAt(400)}
        >
          Pertumbuhan yang <em className="text-gold">realistis</em>.
          <br />
          Bukan janji yang agresif.
        </motion.h2>

        {/* Revenue curve + milestones */}
        <motion.div className="flex-1 relative mt-4" {...fadeAt(800)}>
          {/* SVG Chart */}
          <svg viewBox="0 0 1200 400" width="100%" className="max-h-[320px]" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="curveGrad7" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="var(--accent-navy)" />
                <stop offset="100%" stopColor="var(--accent-gold)" />
              </linearGradient>
              <linearGradient id="curveFill7" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity=".2" />
                <stop offset="100%" stopColor="var(--accent-gold)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Y-axis gridlines */}
            <g stroke="var(--accent-navy)" strokeOpacity=".06" strokeWidth="1">
              <line x1="40" y1="350" x2="1160" y2="350" />
              <line x1="40" y1="270" x2="1160" y2="270" />
              <line x1="40" y1="190" x2="1160" y2="190" />
              <line x1="40" y1="110" x2="1160" y2="110" />
            </g>

            {/* Y-axis labels */}
            <g fontFamily="var(--font-mono)" fontSize="9" fill="var(--text-tertiary)" letterSpacing="1">
              <text x="32" y="354" textAnchor="end">RP 0</text>
              <text x="32" y="274" textAnchor="end">RP 2,5 M</text>
              <text x="32" y="194" textAnchor="end">RP 5 M</text>
              <text x="32" y="114" textAnchor="end">RP 10 M</text>
            </g>

            {/* X-axis */}
            <line x1="40" y1="350" x2="1160" y2="350" stroke="var(--accent-navy)" strokeOpacity=".3" strokeWidth="1" />

            {/* Curve fill */}
            <path
              d="M 140 345 Q 360 330 540 280 T 860 160 T 1080 70 L 1080 350 L 140 350 Z"
              fill="url(#curveFill7)"
            />
            {/* Curve stroke */}
            <motion.path
              d="M 140 345 Q 360 330 540 280 T 860 160 T 1080 70"
              stroke="url(#curveGrad7)"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: EASE_OUT, delay: 1.2 }}
            />

            {/* Year markers */}
            {[140, 375, 610, 845, 1080].map((x, i) => (
              <g key={i}>
                <line x1={x} y1="350" x2={x} y2="60" stroke="var(--accent-navy)" strokeOpacity=".12" strokeWidth="1" strokeDasharray="2 3" />
                <motion.circle
                  cx={x}
                  cy={[345, 328, 262, 165, 70][i]}
                  r="5"
                  fill="var(--accent-gold)"
                  className="animate-ore-glow"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, ease: EASE_OUT, delay: 1.4 + i * 0.3 }}
                />
                <text x={x} y="372" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-navy)" letterSpacing="1.2" fontWeight="500">
                  Y{i + 1}
                </text>
              </g>
            ))}
          </svg>
        </motion.div>

        {/* Milestone cards row */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-6"
          {...fadeAt(1600)}
        >
          {MILESTONES.map((m, i) => (
            <motion.div
              key={i}
              className={`bg-card rounded p-4 ${m.highlight ? "border-2 border-gold" : "border border-line-subtle"}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT, delay: 2.0 + i * 0.12 }}
            >
              <div className={`text-mono-small ${m.highlight ? "text-gold" : "text-navy"}`}>
                TAHUN {m.year}
              </div>
              <div className="font-display text-navy font-medium text-[15px] mt-1 leading-tight">
                {m.title}
              </div>
              <div className="text-mono-small text-secondary mt-2" style={{ fontSize: "9px" }}>
                {m.metrics}
              </div>
              <div className="font-display text-gold font-medium mt-2" style={{ fontSize: "20px" }}>
                {m.revenue}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom callouts */}
        <motion.div
          className="mt-6 flex items-center gap-4 justify-center flex-wrap"
          {...revealAt(3000)}
        >
          <span className="h-[1.5px] bg-gold w-16 hidden sm:block" />
          <span className="text-mono-label text-navy text-center" style={{ fontSize: "11px" }}>
            MODAL AWAL RP 5 JT <span className="text-gold">·</span> BOOTSTRAP DARI REVENUE <span className="text-gold">·</span> TIDAK BUTUH INVESTOR
          </span>
          <span className="h-[1.5px] bg-gold w-16 hidden sm:block" />
        </motion.div>

        <motion.p
          className="text-subhead text-secondary text-center mt-4"
          style={{ fontSize: "clamp(14px, 1.4vw, 18px)" }}
          {...revealAt(3200)}
        >
          Goal Y5:{" "}
          <span className="text-gold not-italic font-medium">Rp 800 juta/bulan run rate</span>.
          Cukup untuk membangun bisnis yang sustainable dan impactful — tanpa over-promise.
        </motion.p>

        <motion.div
          className="text-mono-small text-tertiary text-center mt-3 max-w-[800px] mx-auto"
          style={{ lineHeight: 1.55 }}
          {...fadeAt(3400)}
        >
          Proyeksi berdasarkan 0,5% market penetration B2C, conversion rate subscriber→paying ~15%, B2B contract size Rp 120–150jt/tahun. Worst case: 50% dari proyeksi (~Rp 5M Y5).
        </motion.div>
      </div>
    </div>
  );
}
