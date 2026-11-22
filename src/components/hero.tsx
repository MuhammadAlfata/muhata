"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const containerRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Layer 1: Background mountain (slow parallax + subtle zoom)
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.14]);
  const bgY = useTransform(smoothProgress, [0, 1], ["0%", "10%"]);

  // Layer 2: Display text (hidden at top, fades in & rises on scroll)
  const textY = useTransform(smoothProgress, [0, 0.25, 0.6, 1], ["18%", "4%", "-6%", "-28%"]);
  const textScale = useTransform(smoothProgress, [0, 0.35, 1], [0.92, 1, 1.06]);
  const textOpacity = useTransform(smoothProgress, [0, 0.14, 0.38, 0.78, 0.96], [0, 0, 1, 1, 0]);

  // Layer 3: Foreground person (zooms in from bottom center)
  const personScale = useTransform(smoothProgress, [0, 1], [1, 1.24]);
  const personY = useTransform(smoothProgress, [0, 1], ["0%", "4%"]);

  // Layer 4: Foreground leaves/trees frame (zooms outward & fades out quickly on scroll)
  const leavesScale = useTransform(smoothProgress, [0, 0.45], [1, 1.65]);
  const leavesOpacity = useTransform(smoothProgress, [0, 0.15, 0.4], [1, 0.75, 0]);

  // Scroll hint fades out quickly
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[160vh] w-full bg-[#050711]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        {/* Layer 1: Background Mountain & Sky */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 z-0 will-change-transform origin-center"
        >
          <img
            src="/images/hero/bg-mountain.jpg"
            alt="Mountain landscape"
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-[#050711]/25" />
        </motion.div>

        {/* Layer 2: Parallax Display Text */}
        <motion.div
          style={{ y: textY, scale: textScale, opacity: textOpacity }}
          className="relative z-20 text-center px-4 max-w-5xl mx-auto -mt-20 sm:-mt-28 will-change-transform select-none pointer-events-none"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.95] drop-shadow-[0_6px_28px_rgba(5,7,17,0.65)]">
            Welcome To My Portfolio
          </h1>
        </motion.div>

        {/* Layer 3: Foreground Person */}
        <motion.div
          style={{ scale: personScale, y: personY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center will-change-transform origin-bottom"
        >
          <img
            src="/images/hero/fg-person.png"
            alt="Muhammad Alfata"
            className="h-[68vh] sm:h-[78vh] w-auto max-w-none object-contain object-bottom drop-shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        {/* Layer 4: Foreground Leaves Frame */}
        <motion.div
          style={{ scale: leavesScale, opacity: leavesOpacity }}
          className="pointer-events-none absolute inset-0 z-40 will-change-transform origin-center"
        >
          <img
            src="/images/hero/fg-leaves.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        {/* Bottom Gradient Blend into #050711 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-40 bg-gradient-to-t from-[#050711] via-[#050711]/55 to-transparent" />

        {/* Scroll Indicator */}
        <motion.div style={{ opacity: scrollHintOpacity }} className="absolute bottom-8 z-50">
          <Link
            href="#about"
            aria-label="Scroll to About section"
            className="flex items-center gap-2 rounded-full border border-white/20 bg-[#050711]/50 px-4 py-2 text-xs font-medium text-slate-200 backdrop-blur-md hover:bg-[#050711]/75 transition-colors"
          >
            <span>Scroll Down</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
