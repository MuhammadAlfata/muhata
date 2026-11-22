"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Award, BookOpen, Code2, FileText, FolderOpen } from "lucide-react";

const EDUCATION_TIMELINE = [
  {
    num: 1,
    institution: "Monash University",
    period: "Feb 2023 – May 2025",
    title: "Master of Education in Digital Learning (Research Pathway)",
    location: "Melbourne, Australia",
    tag: "WAM 77.31 • GPA 3.188",
  },
  {
    num: 2,
    institution: "Syiah Kuala University",
    period: "Sept 2017 – Sept 2021",
    title: "Bachelor in English Education Department",
    location: "Banda Aceh, Indonesia",
    tag: "Cumlaude • GPA 3.56",
  },
];

const EXPERIENCE_TIMELINE = [
  {
    num: 1,
    institution: "Brainy Course Indonesia",
    period: "Feb 2025 – Sept 2025",
    title: "Digital Learning Consultant",
    location: "Remote / Indonesia",
    tag: "Freelance",
  },
  {
    num: 2,
    institution: "Jabal Ghafur University",
    period: "2026 Research Funding",
    title: "Research Team Member & Multimedia Developer (ICARS)",
    location: "Aceh, Indonesia",
    tag: "Grant Research",
  },
  {
    num: 3,
    institution: "Almuslim University",
    period: "Jan 2025",
    title: "E-Module Developer & Research Team Member",
    location: "Aceh, Indonesia",
    tag: "Government Grant",
  },
  {
    num: 4,
    institution: "Language Centre, Syiah Kuala University",
    period: "Nov 2021 – Feb 2022",
    title: "LMS Administrator & Coordinator (Moodle)",
    location: "Banda Aceh, Indonesia",
    tag: "Part-time",
  },
];

const FOLDERS = [
  { label: "Projects", count: 4, subtitle: "Open Projects, 4 items", icon: Code2, href: "#portfolio" },
  { label: "Publications", count: 5, subtitle: "Open Papers, 5 items", icon: BookOpen, href: "#portfolio" },
  { label: "Awards & IP", count: 3, subtitle: "Open Awards, 3 items", icon: Award, href: "#portfolio" },
];

export function About() {
  const timelineRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const smoothLine = useSpring(timelineProgress, { stiffness: 120, damping: 22 });

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050711] py-24 text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 20%, rgba(59,102,255,0.06) 0%, transparent 45%), repeating-radial-gradient(circle at 0 0, transparent 0, #050711 28px, rgba(255,255,255,0.025) 29px, transparent 30px)",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">About Me</h2>
        </motion.div>

        {/* 3-Column Intro */}
        <div className="grid items-center gap-10 lg:grid-cols-3">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-center lg:text-left"
          >
            <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              <span className="text-[#3B66FF] block">Hi, I&apos;m</span>
              Muhammad Alfata
            </h3>
            <div>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#3B66FF] hover:bg-[#2f55e0] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(59,102,255,0.4)] transition-all"
              >
                <FileText className="h-4 w-4" />
                Request CV
              </Link>
            </div>
          </motion.div>

          {/* Center Cutout Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-[280px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/profile-placeholder.svg"
                alt="Muhammad Alfata"
                width={560}
                height={700}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050711] via-[#050711]/70 to-transparent" />
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-center lg:text-left"
          >
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              Digital learning researcher and instructional designer with a Master of Education from Monash University. Experience spans educational research, Moodle administration, interactive learning materials, and AI-supported language learning platforms.
            </p>
            <div>
              <Link
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[#3B66FF] hover:bg-[#2f55e0] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(59,102,255,0.4)] transition-all"
              >
                <Code2 className="h-4 w-4" />
                View Projects
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Education & Experience Numbered Timeline */}
        <div ref={timelineRef} className="grid gap-12 lg:grid-cols-2">
          {/* Education */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Education</h3>
            <div className="relative space-y-6 pl-10 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-white/10">
              <motion.span
                style={{ scaleY: smoothLine }}
                className="absolute left-[15px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-[#3B66FF] to-white/60"
              />
              {EDUCATION_TIMELINE.map((item) => (
                <div key={item.institution} className="relative">
                  <span
                    className={`absolute -left-10 top-1 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                      item.num === 1
                        ? "bg-white text-[#050711] shadow-[0_0_18px_rgba(255,255,255,0.75)]"
                        : "bg-[#0d1326] text-slate-400 border border-white/15"
                    }`}
                  >
                    {item.num}
                  </span>
                  <div className="rounded-2xl border border-white/10 bg-[#090d1c]/90 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-base font-bold text-white">{item.institution}</h4>
                      <span className="rounded-full bg-white/10 px-3 py-0.5 text-xs font-medium text-slate-300">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-300">{item.title}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{item.location}</span>
                      <span className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-slate-200">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Experience</h3>
            <div className="relative space-y-6 pl-10 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-white/10">
              <motion.span
                style={{ scaleY: smoothLine }}
                className="absolute left-[15px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-[#3B66FF] to-white/60"
              />
              {EXPERIENCE_TIMELINE.map((item) => (
                <div key={`${item.institution}-${item.period}`} className="relative">
                  <span
                    className={`absolute -left-10 top-1 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                      item.num === 1
                        ? "bg-white text-[#050711] shadow-[0_0_18px_rgba(255,255,255,0.75)]"
                        : "bg-[#0d1326] text-slate-400 border border-white/15"
                    }`}
                  >
                    {item.num}
                  </span>
                  <div className="rounded-2xl border border-white/10 bg-[#090d1c]/90 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-base font-bold text-white">{item.institution}</h4>
                      <span className="rounded-full bg-white/10 px-3 py-0.5 text-xs font-medium text-slate-300">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-300">{item.title}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{item.location}</span>
                      <span className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-slate-200">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Folder Stats Row */}
        <div className="grid gap-6 sm:grid-cols-3">
          {FOLDERS.map((folder) => {
            const Icon = folder.icon;
            return (
              <Link
                key={folder.label}
                href={folder.href}
                className="group relative rounded-2xl border border-white/10 bg-[#0b1022] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#3B66FF]/60"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3B66FF]/15 text-[#3B66FF]">
                    <FolderOpen className="h-5 w-5" />
                  </div>
                  <span className="text-3xl font-extrabold text-white">{folder.count}</span>
                </div>
                <div className="flex items-center gap-2 text-base font-bold text-white">
                  <Icon className="h-4 w-4 text-[#3B66FF]" />
                  {folder.label}
                </div>
                <p className="mt-1 text-xs text-slate-400">{folder.subtitle}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
