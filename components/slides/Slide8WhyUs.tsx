"use client";

import { motion } from "framer-motion";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";

const LEFT_ITEMS = [
  { title: "4+ tahun di operasional tambang", sub: "Paham pain customer dari dalam" },
  { title: "Full-stack technical capability", sub: "Bangun platform tanpa dev team mahal" },
  { title: "Skill produksi konten teruji", sub: "Buku Saku Pengawas Pit, Apps Calc Productivity" },
  { title: "Komitmen jangka panjang", sub: "3 jam/hari konsisten." },
  { title: "AI-assisted productivity", sub: "Claude" },
];

const RIGHT_ITEMS = [
  { title: "Wisdom industri", sub: "Pemahaman pasar dan sejarah" },
  { title: "Network senior", sub: "Akses decision maker industri" },
  { title: "Brand credibility", sub: "Nama yang membuka pintu strategis" },
  { title: "Mentorship strategis", sub: "Pendapat di momen kritikal" },
  { title: "Content authority", sub: "Knowledge yang tidak bisa ditiru" },
];

function LeftIcon({ index }: { index: number }) {
  const stroke = "var(--accent-terracotta)";
  const icons = [
    <svg key="0" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><circle cx="16" cy="16" r="6" /><circle cx="16" cy="16" r="11" /><line x1="16" y1="3" x2="16" y2="6" /><line x1="16" y1="26" x2="16" y2="29" /><line x1="3" y1="16" x2="6" y2="16" /><line x1="26" y1="16" x2="29" y2="16" /></svg>,
    <svg key="1" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><polyline points="10 9 4 16 10 23" /><polyline points="22 9 28 16 22 23" /><line x1="18" y1="6" x2="14" y2="26" /></svg>,
    <svg key="2" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><path d="M4 28 L20 12 L24 16 L8 32 Z" transform="translate(0 -4)" /><path d="M20 8 L24 12" /><line x1="6" y1="26" x2="3" y2="29" /></svg>,
    <svg key="3" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><polygon points="16 3 7 18 14 18 12 29 25 13 17 13 19 3" /></svg>,
    <svg key="4" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><circle cx="16" cy="16" r="3" /><ellipse cx="16" cy="16" rx="13" ry="6" /><ellipse cx="16" cy="16" rx="13" ry="6" transform="rotate(60 16 16)" /><ellipse cx="16" cy="16" rx="13" ry="6" transform="rotate(120 16 16)" /></svg>,
  ];
  return icons[index] || null;
}

function RightIcon({ index }: { index: number }) {
  const stroke = "var(--accent-blue)";
  const icons = [
    <svg key="0" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><path d="M16 4 Q 8 4 8 12 Q 4 14 6 20 Q 4 25 10 26 Q 10 30 16 28 Q 22 30 22 26 Q 28 25 26 20 Q 28 14 24 12 Q 24 4 16 4 Z" /><path d="M12 14 Q 16 16 20 14 M14 20 Q 16 22 18 20" /></svg>,
    <svg key="1" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><path d="M4 16 L10 10 L14 14 L18 10 L22 14 L28 8" /><circle cx="9" cy="22" r="3" /><circle cx="23" cy="22" r="3" /></svg>,
    <svg key="2" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><rect x="6" y="4" width="20" height="4" /><rect x="10" y="8" width="12" height="18" /><rect x="6" y="26" width="20" height="4" /></svg>,
    <svg key="3" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><circle cx="16" cy="16" r="12" /><polygon points="16 10 19 16 16 22 13 16" fill="var(--accent-blue)" fillOpacity=".2" /><line x1="16" y1="4" x2="16" y2="7" /><line x1="16" y1="25" x2="16" y2="28" /></svg>,
    <svg key="4" width="28" height="28" viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.5"><path d="M5 6 L16 4 L27 6 L27 26 L16 24 L5 26 Z" /><line x1="16" y1="4" x2="16" y2="24" /></svg>,
  ];
  return icons[index] || null;
}

export default function Slide8WhyUs() {
  return (
    <div className="slide paper-grain overflow-y-auto">
      <div className="min-h-full px-8 lg:px-32 pt-20 pb-24 flex flex-col">
        {/* Headline */}
        <motion.h2
          className="text-heading text-navy max-w-[1200px] mb-8"
          style={{ fontSize: "clamp(26px, 4vw, 54px)" }}
          {...revealAt(400)}
        >
          Youth + Experience. Execution + Wisdom. Tech +{" "}
          <em className="text-gold">Industry</em>.
        </motion.h2>

        {/* Two columns */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 relative">
          {/* Center divider */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1.5px] bg-navy/60 -translate-x-1/2" />
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-paper items-center justify-center z-10 border border-line-subtle">
            <span className="font-display text-gold font-medium text-4xl leading-none">+</span>
          </div>

          {/* LEFT column */}
          <motion.div {...fadeAt(800)}>
            <div className="text-mono-label text-navy mb-5">APA YANG SAYA BAWA</div>
            <ul className="space-y-5">
              {LEFT_ITEMS.map((item, i) => (
                <motion.li
                  key={i}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT, delay: 1.0 + i * 0.12 }}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <LeftIcon index={i} />
                  </div>
                  <div>
                    <div className="font-display text-navy font-medium" style={{ fontSize: "17px" }}>
                      {item.title}
                    </div>
                    <div className="text-secondary mt-1" style={{ fontSize: "13px" }}>
                      {item.sub}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT column */}
          <motion.div {...fadeAt(1200)}>
            <div className="text-mono-label text-navy mb-5">APA YANG SAYA BUTUH DARI ANDA</div>
            <ul className="space-y-5">
              {RIGHT_ITEMS.map((item, i) => (
                <motion.li
                  key={i}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT, delay: 1.4 + i * 0.12 }}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <RightIcon index={i} />
                  </div>
                  <div>
                    <div className="font-display text-navy font-medium" style={{ fontSize: "17px" }}>
                      {item.title}
                    </div>
                    <div className="text-secondary mt-1" style={{ fontSize: "13px" }}>
                      {item.sub}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom pullquote */}
        <motion.div
          className="mt-8 text-center py-5 border-t border-b border-gold max-w-[900px] mx-auto"
          {...revealAt(2800)}
        >
          <p className="text-subhead text-navy" style={{ fontSize: "clamp(16px, 1.8vw, 24px)" }}>
            Saya bisa eksekusi taktis. Anda bisa membuka pintu strategis.
            <br />
            <span className="text-gold not-italic font-medium">MineCloud butuh keduanya.</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
