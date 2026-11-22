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

  // Multi-layer parallax transforms
  const skyY = useTransform(smoothProgress, [0, 1], ["0%", "18%"]);
  const moonY = useTransform(smoothProgress, [0, 1], ["0%", "42%"]);
  const textY = useTransform(smoothProgress, [0, 0.7, 1], ["18%", "-18%", "-45%"]);
  const textOpacity = useTransform(smoothProgress, [0, 0.55, 0.9], [1, 1, 0]);
  const backMountainY = useTransform(smoothProgress, [0, 1], ["0%", "24%"]);
  const frontMountainY = useTransform(smoothProgress, [0, 1], ["0%", "8%"]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[140vh] w-full bg-[#050711]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        {/* Layer 1: Atmospheric Night Sky */}
        <motion.div
          style={{ y: skyY }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#121b3a_0%,_#050711_72%)]"
        />

        {/* Layer 2: Moon */}
        <motion.div
          style={{ y: moonY }}
          className="absolute top-[15%] right-[16%] h-24 w-24 rounded-full bg-slate-100/90 shadow-[0_0_80px_rgba(147,197,253,0.45)] opacity-85"
        />

        {/* Layer 3: Back Mountain */}
        <motion.div
          style={{ y: backMountainY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
        >
          <svg
            viewBox="0 0 1440 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block"
            preserveAspectRatio="none"
          >
            <path
              d="M0 260L160 160L340 225L560 95L780 205L1020 115L1260 195L1440 135V360H0V260Z"
              fill="#0a1024"
            />
          </svg>
        </motion.div>

        {/* Layer 4: Parallax Display Text (rises from behind front ridge) */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-20 text-center px-4 max-w-5xl mx-auto -mt-10"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-[#3B66FF] mb-4">
            Muhammad Alfata • M.Ed. Monash University
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.95]">
            Welcome To My Portfolio
          </h1>
          <p className="mt-5 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Digital Learning Researcher, Instructional Designer &amp; Educational Technology Developer
          </p>
        </motion.div>

        {/* Layer 5: Front Mountain Ridge */}
        <motion.div
          style={{ y: frontMountainY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30"
        >
          <svg
            viewBox="0 0 1440 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block"
            preserveAspectRatio="none"
          >
            <path
              d="M0 210L220 145L460 200L720 105L980 185L1220 130L1440 175V280H0V210Z"
              fill="#050711"
            />
          </svg>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div style={{ opacity: scrollHintOpacity }} className="absolute bottom-8 z-40">
          <Link
            href="#about"
            aria-label="Scroll to About section"
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-sm hover:bg-white/10 transition-colors"
          >
            <span>Scroll Down</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
