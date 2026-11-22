"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, FileCheck2, FlaskConical, Sparkles } from "lucide-react";
import Link from "next/link";

const PUBLICATIONS = [
  {
    year: "2026",
    journal: "Premise, 15(1) • Q1/Q3",
    citation:
      "Zuhra, I., Alfata, M., Agustisa, M., Darwis, M., & Mustaqim, M. H. (2026). Cultural engagement through e-modules: The development of local wisdom based material to improve high school students’ reading comprehension skills in Aceh.",
    href: "https://doi.org/10.24127/pj.v15i1.14305",
    linkLabel: "doi.org/10.24127/pj.v15i1.14305",
  },
  {
    year: "2024",
    journal: "Journal of Engineering Science and Technology, 19(5)",
    citation:
      "Hidayat, A. N., Setiasih, O., Robayanti, D., Putri, A. A., & Alfata, M. (2024). Development of a competency-based counseling model assisted by Booking.Counseling application to improve students’ thinking skills: A case study in the course of guidance of gifted children.",
    href: "https://jestec.taylors.edu.my/Vol%2019%20Issue%205%20October%202024/19_5_20.pdf",
    linkLabel: "JESTEC PDF (pp. 1922–1936)",
  },
  {
    year: "2024",
    journal: "Research Result. Theoretical and Applied Linguistics, 10(2)",
    citation:
      "Yusuf, Y. Q., Alfata, M., Silviyanti, Tgk. M., Iskandar, D., & Fata, I. A. (2024). Acoustic measurements of the Indonesian oral monophthongs produced by Acehnese speakers.",
    href: "https://doi.org/10.18413/2313-8912-2024-10-2-0-1",
    linkLabel: "doi.org/10.18413/2313-8912-2024-10-2-0-1",
  },
  {
    year: "2024",
    journal: "English Education Journal, 15(2)",
    citation:
      "Nur Salammah, S. I., Fitrisia, D., Silviyanti, T. M., Fata, I. A., & Alfata, M. (2024). Analysis of students’ perspective in using e-learning platforms.",
    href: "https://doi.org/10.24815/eej.v15i2.36959",
    linkLabel: "doi.org/10.24815/eej.v15i2.36959",
  },
];

export function Research() {
  const slides = [
    {
      category: "2026 Research Funding • Jabal Ghafur University",
      title: "Interactive Cultural AR Storytelling (ICARS)",
      description:
        "Research Team Member, Co-author, and Multimedia & Asset Developer. Contributed to research on Acehnese folklore ('The Legend of Tuan Tapa') using Augmented Reality and the ADDIE model for English narrative speaking skills. Manuscript under review in IJAL.",
      image: "/images/project-placeholder-1.png",
      link: "#projects",
      accent: "from-blue-500 to-cyan-400",
      meta: ["Augmented Reality", "ADDIE Model", "Acehnese Folklore"],
      cta: "View project",
      icon: Sparkles,
    },
    {
      category: "Jan 2025 • Government Grant, Almuslim University",
      title: "Local-Wisdom Interactive E-Module",
      description:
        "E-Module Developer & Research Team Member. Designed an instructional interactive e-module for Indonesian high school students using Canva and Flipbook, and co-authored the resulting Premise (2026) journal article.",
      image: "/images/project-placeholder-2.png",
      link: "https://doi.org/10.24127/pj.v15i1.14305",
      accent: "from-violet-500 to-fuchsia-400",
      meta: ["Canva & Flipbook", "Reading Comprehension", "Registered IP"],
      cta: "Read publication",
      icon: BookOpen,
    },
    {
      category: "2020 – 2022 • Syiah Kuala University",
      title: "Phonetic-Acoustic & Academic Integrity Research",
      description:
        "Research Assistant & Co-researcher supporting Prof. Yunisrina Q. Yusuf (Scopus 55351138500) on Acehnese-Indonesian vowel acoustics (Praat) and Faisal Mustafa, M.A. (Scopus 57196276489) on EFL plagiarism awareness. Presented at LPPM USK.",
      image: "/images/project-placeholder-3.svg",
      link: "https://doi.org/10.18413/2313-8912-2024-10-2-0-1",
      accent: "from-emerald-500 to-teal-400",
      meta: ["Praat Acoustics", "NVivo Coding", "Mixed-Methods"],
      cta: "View paper",
      icon: FlaskConical,
    },
  ];
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeSlide = slides[activeIndex];

  const showPrev = () => {
    setActiveIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  };

  const showNext = () => {
    setActiveIndex((current) => (current === slides.length - 1 ? 0 : current + 1));
  };

  return (
    <section id="research" className="py-24 relative bg-background/50 dark:bg-black/20">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
              Research &amp; Grants
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Research Interests &amp; Funded Projects
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Focusing on self-regulated learning, generative AI feedback, learning analytics, and accessible digital learning in under-resourced educational contexts.
            </p>

            <div className="space-y-3 pt-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left transition-all duration-300 ${
                    activeIndex === index
                      ? "border-cyan-400/50 bg-cyan-400/10"
                      : "border-border/60 bg-background/50 hover:border-border hover:bg-background/70"
                  }`}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{slide.category}</p>
                    <p className="mt-1.5 text-sm font-semibold text-foreground">{slide.title}</p>
                  </div>
                  <ArrowRight className={`h-4 w-4 shrink-0 ${activeIndex === index ? "text-cyan-400" : "text-muted-foreground"}`} />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className={`absolute -inset-1 rounded-[2rem] bg-gradient-to-r ${activeSlide.accent} blur-xl opacity-20`} />

            <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-background/80 shadow-2xl backdrop-blur-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950/60">
                    <Image
                      src={activeSlide.image}
                      alt={activeSlide.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-2">
                      {activeSlide.meta.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-slate-950/75 text-white border-white/15 backdrop-blur-md">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
                        {activeSlide.category}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={showPrev}
                          aria-label="Previous research highlight"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 hover:bg-muted transition-colors"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={showNext}
                          aria-label="Next research highlight"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 hover:bg-muted transition-colors"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-foreground">{activeSlide.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{activeSlide.description}</p>

                    <div className="pt-2">
                      <Link
                        href={activeSlide.link}
                        target={activeSlide.link.startsWith("http") ? "_blank" : undefined}
                        rel={activeSlide.link.startsWith("http") ? "noreferrer" : undefined}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors"
                      >
                        {activeSlide.cta} <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Publications & Intellectual Property */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
                Publications &amp; Intellectual Property
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">
                Peer-Reviewed Journals (Q1 &amp; Q3) &amp; Registered IP
              </h3>
            </div>
            <Badge variant="outline" className="w-fit border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1">
              <FileCheck2 className="w-3.5 h-3.5 mr-1.5" />
              IP Reg. No. 001055745 (2025)
            </Badge>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.href}
                className="group rounded-2xl border border-border/60 bg-background/70 p-6 transition-all duration-300 hover:border-blue-500/40 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">
                    {pub.journal}
                  </span>
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    {pub.year}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{pub.citation}</p>
                <Link
                  href={pub.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-blue-500 transition-colors"
                >
                  {pub.linkLabel} <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">
                Manuscript Under Review
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Nurjannah, Qadriah, L., Wati, E., Wesnate, H., Fauzaya, Alfata, M.{" "}
                <span className="text-foreground font-medium">
                  Developing interactive cultural augmented reality storytelling based on Acehnese folklore.
                </span>{" "}
                Submitted to the <em>Indonesian Journal of Applied Linguistics</em>.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                Registered Intellectual Property
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Zuhra, I., Alfata, M., Agustisa, M. (2025).{" "}
                <span className="text-foreground font-medium">
                  E-Module for English: Narrative Texts for Grade XI High School Students.
                </span>{" "}
                Directorate General of Intellectual Property, Indonesia. Registration{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-foreground">001055745</code>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
