"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center pt-24 pb-16 bg-background border-b border-border/60">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-7"
        >
          <div className="space-y-4">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-400">
              <span>Banda Aceh, Indonesia</span>
              <span className="text-border">•</span>
              <span>M.Ed. Monash University</span>
              <span className="text-border">•</span>
              <span>LPDP Awardee</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.08]">
              Muhammad Alfata
            </h1>

            <h2 className="text-xl sm:text-2xl font-medium text-muted-foreground leading-snug">
              Digital Learning Researcher, Instructional Designer &amp; Educational Technology Developer
            </h2>
          </div>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
            Exploring <strong className="text-foreground font-semibold">self-regulated learning, generative AI feedback, and learning analytics</strong> to build accessible digital learning platforms and interactive educational experiences.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors h-11 px-6 bg-blue-700 hover:bg-blue-800 text-white"
            >
              Explore Projects
            </Link>
            <Link
              href="#research"
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors h-11 px-6 border border-border bg-background hover:bg-muted text-foreground"
            >
              Research &amp; Publications
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="relative hidden md:flex items-center justify-end"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-muted/30 p-2">
            <div className="relative overflow-hidden rounded-xl aspect-[4/5] bg-muted">
              <Image
                src="/images/profile-placeholder.svg"
                alt="Muhammad Alfata portrait"
                width={640}
                height={760}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
