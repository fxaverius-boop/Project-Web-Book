"use client";

import { motion } from "framer-motion";
import { EASE_OUT, fadeAt, revealAt } from "@/lib/animations";
import MineCloudLogo from "@/components/atoms/MineCloudLogo";
import Image from "next/image";

export default function Slide1Cover() {
  return (
    <div className="slide paper-grain">
      {/* Top-left metadata */}
      <motion.div
        className="absolute top-8 left-8 z-20 text-mono-small text-navy"
        style={{ letterSpacing: "0.15em" }}
        {...fadeAt(200)}
      >
        MINECLOUD <span className="text-gold">·</span> A PARTNERSHIP PROPOSAL
      </motion.div>

      {/* Main title block — left side, vertically centered */}
      <div className="absolute left-8 lg:left-32 top-1/2 -translate-y-1/2 z-10 max-w-[60%]">
        {/* "MineCloud" display title */}
        <div className="overflow-hidden">
          <motion.h1
            className="text-display text-navy whitespace-nowrap"
            style={{ fontSize: "clamp(64px, 9vw, 144px)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.6 }}
          >
            Mine<span className="text-blue">Cloud</span>
          </motion.h1>
        </div>

        {/* Gold accent line */}
        <motion.div
          className="mt-6 mb-6 h-[2px] bg-gold origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.0 }}
          style={{ width: 80 }}
        />

        {/* Tagline */}
        <motion.p
          className="text-subhead text-navy"
          style={{ fontSize: "clamp(20px, 2.5vw, 32px)", lineHeight: 1.35 }}
          {...revealAt(1400)}
        >
          Portal{" "}
          <em className="text-gold not-italic font-medium">terpadu</em>{" "}
          belajar profesional
          <br />
          tambang Indonesia.
        </motion.p>

        {/* Signature block */}
        <motion.div
          className="mt-20 flex gap-16 flex-wrap"
          {...revealAt(2200)}
        >
          <div>
            <div className="text-mono-small text-tertiary">DIPRESENTASIKAN UNTUK</div>
            <div
              className="font-display text-navy font-medium mt-2"
              style={{ fontSize: "28px" }}
            >
              Ir. Ardyan Febrianto, S.T., MBA
            </div>
          </div>
          <div>
            <div className="text-mono-small text-tertiary">DIPRESENTASIKAN OLEH</div>
            <div
              className="font-display text-navy font-medium mt-2"
              style={{ fontSize: "24px" }}
            >
              Ir. Fransiscus Saferius, S.T.
            </div>
            <div className="text-mono-small text-tertiary mt-2">
              MEI 2026 <span className="text-gold">·</span> JAKARTA
            </div>
          </div>
        </motion.div>
      </div>

      {/* RIGHT: MineCloud logo hero */}
      <motion.div
        className="absolute right-8 lg:right-40 top-0 bottom-0 w-[30%] flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 1.0 }}
      >
        <Image
          src="/minecloud-logo.png"
          alt="MineCloud"
          width={520}
          height={520}
          className="w-full max-w-[520px] h-auto object-contain"
          priority
        />
      </motion.div>

      {/* Bottom-right decorative contour */}
      <motion.svg
        className="absolute right-12 bottom-20 opacity-60"
        width="180"
        height="120"
        viewBox="0 0 180 120"
        fill="none"
        {...fadeAt(3000)}
      >
        <g stroke="var(--accent-navy)" strokeOpacity=".15" strokeWidth=".8">
          <path d="M0 60 Q 40 30 80 50 T 180 40" />
          <path d="M0 80 Q 50 50 90 70 T 180 60" />
          <path d="M0 100 Q 60 70 100 90 T 180 80" />
        </g>
        <g stroke="var(--accent-blue-soft)" strokeOpacity=".35" strokeWidth=".7" fill="none">
          <path d="M20 20 L60 20 L60 10 L100 10" />
          <circle cx="20" cy="20" r="2" fill="var(--accent-blue-soft)" fillOpacity=".5" />
          <circle cx="100" cy="10" r="2" fill="var(--accent-blue-soft)" fillOpacity=".5" />
        </g>
      </motion.svg>
    </div>
  );
}
