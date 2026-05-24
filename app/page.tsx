"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";

import MineCloudLogo from "@/components/atoms/MineCloudLogo";
import FigureLabel from "@/components/atoms/FigureLabel";
import SlideCounter from "@/components/atoms/SlideCounter";
import NavigationDots from "@/components/atoms/NavigationDots";
import ProgressBar from "@/components/atoms/ProgressBar";
import TopographicPattern from "@/components/visuals/TopographicPattern";
import ParticleBackground from "@/components/visuals/ParticleBackground";

import Slide1Cover from "@/components/slides/Slide1Cover";
import Slide2Invitation from "@/components/slides/Slide2Invitation";
import Slide3Fragmentation from "@/components/slides/Slide3Fragmentation";
import Slide4Market from "@/components/slides/Slide4Market";
import Slide5WhatIs from "@/components/slides/Slide5WhatIs";
import Slide6Products from "@/components/slides/Slide6Products";
import Slide7Trajectory from "@/components/slides/Slide7Trajectory";
import Slide8WhyUs from "@/components/slides/Slide8WhyUs";
import Slide9Closing from "@/components/slides/Slide9Closing";
import Slide10Expansion from "@/components/slides/Slide10Expansion";

const SLIDES = [
  { component: Slide1Cover, topic: "PARTNERSHIP PROPOSAL" },
  { component: Slide2Invitation, topic: "INVITATION" },
  { component: Slide3Fragmentation, topic: "THE FRAGMENTATION PROBLEM" },
  { component: Slide4Market, topic: "MARKET REALITY" },
  { component: Slide5WhatIs, topic: "WHAT IS MINECLOUD" },
  { component: Slide6Products, topic: "PRODUCT ARCHITECTURE & MARKETPLACE MODEL" },
  { component: Slide7Trajectory, topic: "5-YEAR REALISTIC TRAJECTORY" },
  { component: Slide8WhyUs, topic: "COMPLEMENTARY STRENGTHS" },
  { component: Slide9Closing, topic: "INVITATION" },
  { component: Slide10Expansion, topic: "FUTURE EXPANSION" },
] as const;

const TOTAL_SLIDES = 10;

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const maxSlide = SLIDES.length - 1;

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  }, [maxSlide]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (index >= 0 && index <= maxSlide) {
        setCurrentSlide(index);
      }
    },
    [maxSlide]
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  function handleEdgeClick(e: React.MouseEvent) {
    const x = e.clientX;
    const w = window.innerWidth;
    if (x > w * 0.8) goNext();
    else if (x < w * 0.2) goPrev();
  }

  const SlideComponent = SLIDES[currentSlide]?.component;
  const slideTopic = SLIDES[currentSlide]?.topic ?? "";

  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-paper"
      onClick={handleEdgeClick}
    >
      {/* Progress bar at very top */}
      <ProgressBar current={currentSlide} total={TOTAL_SLIDES} />

      {/* Global background layers */}
      <TopographicPattern />
      <ParticleBackground />

      {/* Logo top-right (cover slide handles its own) */}
      {currentSlide !== 0 && (
        <MineCloudLogo
          width={60}
          className="absolute top-8 right-8 z-30"
        />
      )}

      {/* Figure label top-left (cover has its own metadata) */}
      {currentSlide !== 0 && (
        <FigureLabel slideIndex={currentSlide} topic={slideTopic} />
      )}

      {/* Slide content with transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="absolute inset-0 z-10"
        >
          {SlideComponent && <SlideComponent />}
        </motion.div>
      </AnimatePresence>

      {/* Slide counter bottom-right */}
      <SlideCounter current={currentSlide} total={TOTAL_SLIDES} />

      {/* Navigation dots bottom-center */}
      <NavigationDots
        total={TOTAL_SLIDES}
        current={currentSlide}
        onNavigate={goTo}
      />
    </div>
  );
}
