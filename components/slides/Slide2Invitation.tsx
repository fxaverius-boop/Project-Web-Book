"use client";

import { motion } from "framer-motion";
import { EASE_OUT, revealAt, fadeAt } from "@/lib/animations";

const QUOTE_WORDS = "Saya butuh seorang seperti Anda.".split(" ");

const LETTER_PARAGRAPHS = [
  {
    text: "Bertahun-tahun saya belajar dari Anda — langsung maupun lewat pengamatan.",
    delay: 2200,
  },
  {
    text: "Hari ini saya mengajak Anda untuk membangun sesuatu bersama saya.",
    delay: 2400,
  },
  { text: "Yang saya butuh bukan modal Anda.", delay: 2600 },
];

const GOLD_WORDS = ["pengalaman,", "jaringan,", "kebijaksanaan"];

function isGoldWord(word: string) {
  return GOLD_WORDS.some((g) => word.replace(/[.,]$/, "") === g.replace(/[.,]$/, ""));
}

const LAST_LINE_WORDS =
  "Yang saya butuh: pengalaman, jaringan, dan kebijaksanaan Anda.".split(" ");

function PulseDot({
  cy,
  delay,
  color = "var(--accent-gold)",
}: {
  cy: number;
  delay: number;
  color?: string;
}) {
  return (
    <motion.circle
      cx="0"
      cy={cy}
      r="3"
      fill={color}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0.6, 1], scale: [0, 1, 0.8, 1] }}
      transition={{
        opacity: { duration: 2.5, delay: 3.5 + delay, repeat: Infinity, ease: "easeInOut" },
        scale: { duration: 0.4, delay: 3.5 + delay, ease: EASE_OUT },
      }}
    />
  );
}

export default function Slide2Invitation() {
  return (
    <div className="slide paper-grain flex items-center justify-center">
      {/* Left decorative line + dots */}
      <motion.svg
        className="absolute left-12 lg:left-24 top-[15%] bottom-[15%] h-[70%]"
        width="6"
        viewBox="0 0 6 400"
        preserveAspectRatio="xMidYMid meet"
        {...fadeAt(3200)}
      >
        <line
          x1="3"
          y1="0"
          x2="3"
          y2="400"
          stroke="var(--accent-navy)"
          strokeWidth="1"
          opacity="0.12"
        />
        <PulseDot cy={60} delay={0} />
        <PulseDot cy={140} delay={0.6} />
        <PulseDot cy={250} delay={1.2} />
        <PulseDot cy={340} delay={0.3} />
      </motion.svg>

      {/* Right decorative line + dots */}
      <motion.svg
        className="absolute right-12 lg:right-24 top-[15%] bottom-[15%] h-[70%]"
        width="6"
        viewBox="0 0 6 400"
        preserveAspectRatio="xMidYMid meet"
        {...fadeAt(3200)}
      >
        <line
          x1="3"
          y1="0"
          x2="3"
          y2="400"
          stroke="var(--accent-navy)"
          strokeWidth="1"
          opacity="0.12"
        />
        <PulseDot cy={120} delay={0.9} />
        <PulseDot cy={280} delay={1.5} />
      </motion.svg>

      {/* Centered content */}
      <div className="relative z-10 flex flex-col items-center max-w-[700px] px-8">
        {/* Hero quote — word by word */}
        <div className="text-center mb-8">
          <h2
            className="text-subhead text-navy"
            style={{ fontSize: "clamp(40px, 5vw, 72px)" }}
          >
            {QUOTE_WORDS.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.3em]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: EASE_OUT,
                  delay: 0.6 + i * 0.15,
                }}
              >
                {word}
              </motion.span>
            ))}
          </h2>
        </div>

        {/* Hand-drawn gold line */}
        <motion.svg
          width="60"
          height="8"
          viewBox="0 0 60 8"
          className="mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.8 }}
        >
          <motion.path
            d="M0,4 C8,2 15,6 22,3 C29,0 36,7 44,4 C50,2 55,5 60,4"
            stroke="var(--accent-gold)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 1.8 }}
          />
        </motion.svg>

        {/* Letter body */}
        <div className="max-w-[640px] w-full space-y-6">
          {LETTER_PARAGRAPHS.map((para, i) => (
            <motion.p
              key={i}
              className="text-subhead text-navy"
              style={{ fontSize: "clamp(16px, 1.6vw, 20px)", lineHeight: 1.8 }}
              {...revealAt(para.delay)}
            >
              {para.text}
            </motion.p>
          ))}

          {/* The key sentence with gold highlights */}
          <motion.p
            className="text-navy"
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(16px, 1.6vw, 20px)",
              lineHeight: 1.8,
            }}
            {...revealAt(3000)}
          >
            {LAST_LINE_WORDS.map((word, i) => (
              <span
                key={i}
                className={
                  isGoldWord(word)
                    ? "text-gold not-italic font-medium"
                    : ""
                }
              >
                {word}{" "}
              </span>
            ))}
          </motion.p>
        </div>

        {/* Signature */}
        <motion.div
          className="w-full max-w-[640px] mt-10 text-right"
          {...revealAt(3600)}
        >
          <p
            className="text-subhead text-navy"
            style={{ fontSize: "18px" }}
          >
            — Fransiscus
          </p>
        </motion.div>
      </div>
    </div>
  );
}
