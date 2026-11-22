"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

type TabKey = "Projects" | "Publications" | "Awards & IP";

type PortfolioItem = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
};

const PORTFOLIO_DATA: Record<TabKey, PortfolioItem[]> = {
  Projects: [
    {
      title: "IELTS Mastery Hub (BETA)",
      subtitle: "Nov 2025 – Present • Self-initiated Platform",
      description:
        "Full-stack IELTS learning platform with administrator, tutor, and student roles, structured practice activities, AI-supported feedback workflows, role-based access, and learning analytics dashboards.",
      image: "/images/project-placeholder-1.png",
      link: "http://ielts.muhata.my.id",
      tags: ["Node.js", "MongoDB", "AI Integration", "Learning Analytics"],
    },
    {
      title: "IELTS Speaking Q-Gen",
      subtitle: "Aug 2025 – Present • Web Application",
      description:
        "Specialized web-based tool automating IELTS Speaking practice question generation, randomizing topics and difficulty levels to help learners simulate real exam conditions.",
      image: "/images/project-placeholder-2.png",
      link: "https://qgen.muhata.my.id",
      tags: ["JavaScript", "IELTS Speaking", "Exam Simulation"],
    },
    {
      title: "Interactive Cultural AR Storytelling (ICARS)",
      subtitle: "2026 Research Funding • Jabal Ghafur University",
      description:
        "Multimedia & asset development for Acehnese folklore ('The Legend of Tuan Tapa') using Augmented Reality and the ADDIE model to improve English narrative speaking skills.",
      image: "/images/project-placeholder-3.svg",
      link: "#contact",
      tags: ["Augmented Reality", "ADDIE", "Multimedia"],
    },
    {
      title: "Interactive High School E-Module",
      subtitle: "Jan 2025 • Almuslim University Government Grant",
      description:
        "Instructional interactive e-module for Grade XI Narrative Texts built with Canva and Flipbook to enhance student engagement. Registered Intellectual Property (No. 001055745).",
      image: "/images/project-placeholder-4.svg",
      link: "https://doi.org/10.24127/pj.v15i1.14305",
      tags: ["Canva", "Flipbook", "Instructional Design"],
    },
  ],
  Publications: [
    {
      title: "Cultural engagement through e-modules (Premise, 2026)",
      subtitle: "Zuhra, I., Alfata, M., Agustisa, M., Darwis, M., & Mustaqim, M. H.",
      description:
        "The development of local wisdom based material to improve high school students’ reading comprehension skills in Aceh. Premise, 15(1).",
      image: "/images/project-placeholder-1b.png",
      link: "https://doi.org/10.24127/pj.v15i1.14305",
      tags: ["Q1/Q3 Journal", "E-Module", "Local Wisdom"],
    },
    {
      title: "Competency-based counseling model (JESTEC, 2024)",
      subtitle: "Hidayat, A. N., Setiasih, O., Robayanti, D., Putri, A. A., & Alfata, M.",
      description:
        "Development of a competency-based counseling model assisted by Booking.Counseling application to improve students’ thinking skills. JESTEC, 19(5), 1922–1936.",
      image: "/images/project-placeholder-1c.png",
      link: "https://jestec.taylors.edu.my/Vol%2019%20Issue%205%20October%202024/19_5_20.pdf",
      tags: ["Scopus", "EdTech", "Counseling App"],
    },
    {
      title: "Acoustic measurements of Indonesian oral monophthongs (2024)",
      subtitle: "Yusuf, Y. Q., Alfata, M., Silviyanti, Tgk. M., Iskandar, D., & Fata, I. A.",
      description:
        "Acoustic measurements of the Indonesian oral monophthongs produced by Acehnese speakers. Research Result. Theoretical and Applied Linguistics, 10(2), 3–10.",
      image: "/images/project-placeholder-3.svg",
      link: "https://doi.org/10.18413/2313-8912-2024-10-2-0-1",
      tags: ["Praat", "Phonetics", "Acoustics"],
    },
    {
      title: "Students’ perspective in using e-learning platforms (EEJ, 2024)",
      subtitle: "Nur Salammah, S. I., Fitrisia, D., Silviyanti, T. M., Fata, I. A., & Alfata, M.",
      description:
        "Analysis of students’ perspective in using e-learning platforms. English Education Journal, 15(2), 105–117.",
      image: "/images/project-placeholder-4.svg",
      link: "https://doi.org/10.24815/eej.v15i2.36959",
      tags: ["E-Learning", "Student Perspective"],
    },
    {
      title: "Interactive Cultural AR Storytelling (Under Review)",
      subtitle: "Nurjannah, Qadriah, L., Wati, E., Wesnate, H., Fauzaya, Alfata, M.",
      description:
        "Developing interactive cultural augmented reality storytelling based on Acehnese folklore. Submitted to the Indonesian Journal of Applied Linguistics.",
      image: "/images/project-placeholder-2.png",
      link: "#contact",
      tags: ["Under Review", "IJAL", "AR Storytelling"],
    },
  ],
  "Awards & IP": [
    {
      title: "LPDP Scholarship Awardee (2021)",
      subtitle: "Ministry of Finance, Republic of Indonesia",
      description:
        "Recipient of Indonesia’s most prestigious government-fully funded scholarship for Master of Education in Digital Learning at Monash University, Australia.",
      image: "/images/project-placeholder-1.png",
      link: "#about",
      tags: ["Full Scholarship", "Monash University"],
    },
    {
      title: "Registered Intellectual Property (001055745)",
      subtitle: "Directorate General of Intellectual Property, Indonesia (2025)",
      description:
        "Zuhra, I., Alfata, M., Agustisa, M. (2025). E-Module for English: Narrative Texts for Grade XI High School Students.",
      image: "/images/project-placeholder-4.svg",
      link: "https://doi.org/10.24127/pj.v15i1.14305",
      tags: ["Copyright", "Reg. 001055745"],
    },
    {
      title: "Top 10 Selection – SYEAP PPAN (2019)",
      subtitle: "Youth Exchange Program Finalist",
      description:
        "Selected among the Top 10 finalists for the Ship for Southeast Asian and Japanese Youth / Youth Exchange Program.",
      image: "/images/project-placeholder-3.svg",
      link: "#about",
      tags: ["Leadership", "Youth Exchange"],
    },
  ],
};

export function Projects() {
  const [activeTab, setActiveTab] = React.useState<TabKey>("Projects");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const items = PORTFOLIO_DATA[activeTab];
  const currentItem = items[activeIndex] ?? items[0];

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setActiveIndex(0);
  };

  const showPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="portfolio"
      className="relative bg-[#050711] py-24 text-white border-t border-white/5"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Centered Heading */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Portfolio
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Explore my digital learning platforms, peer-reviewed publications, and awards.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          {(Object.keys(PORTFOLIO_DATA) as TabKey[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabChange(tab)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                activeTab === tab
                  ? "bg-[#3B66FF] text-white shadow-[0_0_20px_rgba(59,102,255,0.4)]"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Interactive Card Carousel */}
        <div className="mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${currentItem.title}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1022] shadow-2xl"
            >
              <div className="grid md:grid-cols-[1.05fr_1fr]">
                <div className="relative aspect-[16/11] md:aspect-auto bg-slate-950">
                  <Image
                    src={currentItem.image}
                    alt={currentItem.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 space-y-6">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#3B66FF]">
                      {currentItem.subtitle}
                    </p>
                    <h3 className="text-2xl font-bold text-white">{currentItem.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {currentItem.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {currentItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <Link
                      href={currentItem.link}
                      target={currentItem.link.startsWith("http") ? "_blank" : undefined}
                      rel={currentItem.link.startsWith("http") ? "noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B66FF] hover:text-blue-400 transition-colors"
                    >
                      Details <ExternalLink className="h-4 w-4" />
                    </Link>

                    <span className="text-xs text-slate-400">
                      {activeIndex + 1} / {items.length}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={showPrev}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Previous card
            </button>
            <button
              type="button"
              onClick={showNext}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Next card <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
