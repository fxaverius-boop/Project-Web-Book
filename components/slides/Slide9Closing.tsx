"use client";

import { motion } from "framer-motion";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";

const IF_INTERESTED = [
  "Minggu depan — 30 menit ngopi atau virtual call",
  "Materi pendukung siap: financial model, tech architecture",
  "30–60 hari soft exploration tanpa commitment",
  "Jika cocok — kita lanjutkan perjalanan bersama",
];

const IF_NOT_FIT = [
  "Saya appreciate waktu Anda untuk mendengarkan",
  "Yang saya minta: honest feedback tentang kenapa",
  "Pendapat Anda — sekalipun 'tidak' — adalah hadiah",
];

export default function Slide9Closing() {
  return (
    <div className="slide paper-grain overflow-y-auto">
      {/* Background cloud decoration */}
      <motion.svg
        className="absolute -right-20 top-20 opacity-[0.06] pointer-events-none"
        width="500"
        height="300"
        viewBox="0 0 640 380"
        fill="none"
        {...fadeAt(2000)}
      >
        <path
          d="M120 280 Q 80 280 80 240 Q 30 240 60 190 Q 50 140 110 140 Q 130 80 220 100 Q 270 50 340 90 Q 430 70 460 140 Q 540 130 540 200 Q 600 200 580 260 Q 600 290 540 290 Z"
          fill="var(--accent-navy)"
        />
        <g stroke="var(--accent-blue)" strokeWidth="1" fill="none" strokeOpacity=".5">
          <path d="M140 180 L220 180 L220 140 L290 140" />
          <path d="M310 200 L390 200 L390 240 L460 240" />
          <circle cx="140" cy="180" r="3" fill="var(--accent-blue)" />
          <circle cx="290" cy="140" r="3" fill="var(--accent-blue)" />
          <circle cx="460" cy="240" r="3" fill="var(--accent-blue)" />
        </g>
      </motion.svg>

      <div className="min-h-full px-8 lg:px-32 pt-28 pb-20 flex flex-col items-center">
        {/* Big quote */}
        <motion.h2
          className="text-subhead text-navy text-center max-w-[900px]"
          style={{ fontSize: "clamp(28px, 4.5vw, 60px)", lineHeight: 1.15 }}
          {...revealAt(400)}
        >
          Saya tidak ngajak Anda karena saya butuh nama.
          <br />
          Saya ngajak karena saya butuh{" "}
          <span className="text-gold not-italic font-medium">partner</span>.
        </motion.h2>

        {/* Body text */}
        <motion.p
          className="text-subhead text-secondary text-center max-w-[640px] mt-8"
          style={{ fontSize: "clamp(14px, 1.4vw, 18px)", lineHeight: 1.85 }}
          {...revealAt(1200)}
        >
          Saya tahu Anda bisa pilih untuk fokus pada karier Anda saat ini, dan itu valid.
          Tapi saya juga tahu — dari mengamati Anda bertahun-tahun — bahwa Anda peduli
          dengan masa depan industri ini. MineCloud adalah cara mewujudkan kepedulian itu
          menjadi infrastruktur nyata.
        </motion.p>

        {/* Two columns */}
        <motion.div
          className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-8 lg:gap-12 w-full max-w-[900px]"
          {...fadeAt(1800)}
        >
          {/* If interested */}
          <div>
            <div className="text-mono-label text-navy mb-4">JIKA ANDA TERTARIK</div>
            <ul className="space-y-3">
              {IF_INTERESTED.map((item, i) => (
                <motion.li
                  key={i}
                  className="flex gap-3 items-start"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT, delay: 2.0 + i * 0.1 }}
                >
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-gold mt-2" />
                  <span className="text-navy" style={{ fontSize: "14px", lineHeight: 1.55 }}>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Divider */}
          <div className="hidden lg:block bg-line-medium" />

          {/* If not fit */}
          <div>
            <div className="text-mono-label text-navy mb-4">JIKA TIDAK FIT</div>
            <ul className="space-y-3">
              {IF_NOT_FIT.map((item, i) => (
                <motion.li
                  key={i}
                  className="flex gap-3 items-start"
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT, delay: 2.2 + i * 0.1 }}
                >
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-gold mt-2" />
                  <span className="text-navy" style={{ fontSize: "14px", lineHeight: 1.55 }}>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Signature */}
        <motion.div className="mt-12 text-center" {...revealAt(2800)}>
          <motion.svg
            width="84"
            height="10"
            viewBox="0 0 84 10"
            className="mx-auto mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
          >
            <motion.path
              d="M2 5 Q 25 1 45 5 T 82 4"
              stroke="var(--accent-gold)"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 2.9 }}
            />
          </motion.svg>
          <div className="font-display text-navy font-medium" style={{ fontSize: "24px" }}>
            Ir. Fransiscus Saferius, S.T.
          </div>
          <div className="text-mono-label text-gold mt-2">FOUNDER, MINECLOUD</div>
          <div className="text-mono-small text-tertiary mt-3">
            EMAIL <span className="text-gold">·</span> LINKEDIN <span className="text-gold">·</span> WHATSAPP
          </div>
        </motion.div>
      </div>

      {/* Bottom-right decorative contour */}
      <motion.svg
        className="absolute right-8 bottom-20 opacity-50"
        width="160"
        height="90"
        viewBox="0 0 160 90"
        fill="none"
        {...fadeAt(3200)}
      >
        <g stroke="var(--accent-navy)" strokeOpacity=".15" strokeWidth=".8">
          <path d="M0 50 Q 40 25 80 45 T 160 35" />
          <path d="M0 70 Q 50 45 90 60 T 160 55" />
        </g>
      </motion.svg>
    </div>
  );
}
