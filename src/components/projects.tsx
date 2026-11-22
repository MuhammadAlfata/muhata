"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Images, X } from "lucide-react";

type TabKey = "Projects" | "Publications" | "Awards & IP";

type PortfolioItem = {
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  highlights?: string[];
  image: string;
  images: string[];
  link: string;
  tags: string[];
};

const PORTFOLIO_DATA: Record<TabKey, PortfolioItem[]> = {
  Projects: [
    {
      title: "IELTS Mastery Hub (BETA)",
      subtitle: "Nov 2025 – Present • Self-initiated Platform",
      description:
        "Full-stack IELTS learning platform with administrator, tutor, and student roles, structured practice activities, AI-supported feedback workflows, and learning analytics dashboards.",
      fullDescription:
        "IELTS Mastery Hub is a self-initiated, full-stack digital learning platform designed to support IELTS preparation through structured practice, automated AI-assisted feedback, and role-based workflows for administrators, tutors, and students. Built with Node.js and MongoDB, it includes authentication, role-based access control, third-party AI service integration, and real-time learning analytics dashboards for monitoring student performance.",
      highlights: [
        "Implemented role-based access control (Admin, Tutor, Student)",
        "Integrated AI-supported feedback workflows for IELTS practice",
        "Built learning activity & performance monitoring dashboards",
        "Managed deployment, debugging, and iterative system testing",
      ],
      image: "/images/ielts/cover.png",
      images: [
        "/images/ielts/cover.png",
        "/images/ielts/01-landing-page.png",
        "/images/ielts/02-login-page.png",
        "/images/ielts/03-dashboard.png",
        "/images/ielts/04-practice-test-library.png",
        "/images/ielts/05-student-practice-tests.png",
        "/images/ielts/06-reading-practice.png",
        "/images/ielts/07-listening-test.png",
        "/images/ielts/08-writing-test.png",
      ],
      link: "http://ielts.muhata.my.id",
      tags: ["Node.js", "MongoDB", "AI Integration", "Learning Analytics"],
    },
    {
      title: "IELTS Speaking Q-Gen",
      subtitle: "Aug 2025 – Present • Web Application",
      description:
        "Specialized web-based tool automating IELTS Speaking practice question generation, randomizing topics and difficulty levels to help learners simulate real exam conditions.",
      fullDescription:
        "IELTS Speaking Q-Gen is a specialized web-based application built to reduce preparation friction for IELTS candidates. It automates the generation of IELTS Speaking Part 1, Part 2, and Part 3 practice prompts by randomizing topics and difficulty levels, enabling learners to simulate authentic exam conditions anytime.",
      highlights: [
        "Automated topic and difficulty randomization",
        "Simulates authentic IELTS Speaking exam conditions",
        "Lightweight, fast, and accessible web interface",
      ],
      image: "/images/qgen/cover.webp",
      images: [
        "/images/qgen/cover.webp",
        "/images/qgen/screen-1.webp",
        "/images/qgen/screen-2.webp",
        "/images/qgen/screen-3.webp",
        "/images/qgen/screen-4.webp",
      ],
      link: "https://qgen.muhata.my.id",
      tags: ["JavaScript", "IELTS Speaking", "Exam Simulation"],
    },
    {
      title: "Level-Up",
      subtitle: "Your Personal Study & Productivity Companion",
      description:
        "A web-based productivity app that helps students stay organised, manage study time, and maintain focus with integrated notes and a Pomodoro timer.",
      fullDescription:
        "Level-Up is a web-based study and productivity application designed to support independent learning and effective time management. It combines a note-taking feature for capturing and organising ideas with a Pomodoro timer for structured focus sessions and breaks. With a simple, user-friendly interface, Level-Up helps students build consistent study habits, minimise distractions, and manage their learning activities more effectively.",
      image: "/images/Level-up/levelup-project-cover.png",
      images: [
        "/images/Level-up/01-levelup-landing-page.png",
        "/images/Level-up/02-levelup-dashboard.png"
      ],
      link: "https://level-up.muhata.my.id/",
      tags: ["productivity", "Analytic"],
    },
    {
      title: "Math-Master",
      subtitle: "Practice Mathematics, Build Confidence",
      description:
        "An interactive web-based learning app designed to help students strengthen their mathematical skills through structured practice and problem-solving.",
      fullDescription:
        "Math-Master is a web-based mathematics learning application designed to make mathematical practice more accessible, engaging, and independent. It provides a digital environment where students can develop their problem-solving skills, reinforce mathematical concepts, and build confidence through regular practice. The platform focuses on supporting self-paced learning with a simple, student-friendly interface.",
      image: "/images/math/math-master-project-cover.png",
      images: [
        "/images/math/01-math-master-home.png",
        "/images/math/02-math-master-fraction-cards.png",
        "/images/math/03-math-master-fraction-test.png",
        "/images/math/04-math-master-mental-maths.png",
        "/images/math/05-math-master-divisibility.png",
        "/images/math/06-math-master-statistics.png",
      ],
      link: "https://math.muhata.my.id/",
      tags: ["EdTech", "Mathematics", "Interactive Learning", "Web App"],
    },
    {
      title: "Interactive Cultural AR Storytelling (ICARS)",
      subtitle: "2026 Research Funding • Jabal Ghafur University",
      description:
        "Multimedia & asset development for Acehnese folklore ('The Legend of Tuan Tapa') using Augmented Reality and the ADDIE model to improve English narrative speaking skills.",
      fullDescription:
        "Contributed as Research Team Member, Co-author, and Multimedia & Asset Developer for the Interactive Cultural Augmented Reality Storytelling (ICARS) project funded under Regular Fundamental Research at Jabal Ghafur University. Using the ADDIE instructional design model, the project integrates Acehnese folklore ('The Legend of Tuan Tapa') with Augmented Reality to enhance students' English narrative speaking skills.",
      highlights: [
        "Designed multimedia & AR storytelling assets based on Acehnese folklore",
        "Applied the ADDIE instructional design framework",
        "Co-authored associated manuscript (currently under review at IJAL)",
      ],
      image: "/images/asemblr/assemblr-tuan-tapa-project-cover.png",
      images: [
        "/images/asemblr/01-tuan-tapa-opening.png",
        "/images/asemblr/02-tuan-tapa-scene-1.png",
        "/images/asemblr/03-tuan-tapa-scene-2.png",
        "/images/asemblr/04-tuan-tapa-scene-3.png"
      ],
      link: "",
      tags: ["Augmented Reality", "ADDIE", "Multimedia"],
    },
    {
      title: "Interactive High School E-Module",
      subtitle: "Jan 2025 • Almuslim University Government Grant",
      description:
        "Instructional interactive e-module for Grade XI Narrative Texts built with Canva and Flipbook to enhance student engagement. Registered Intellectual Property (No. 001055745).",
      fullDescription:
        "Designed and developed an instructional interactive e-module for Grade XI high school students in Indonesia under a Government Grant at Almuslim University. Built using Canva and Flipbook, the module incorporates local wisdom narrative texts to boost reading comprehension and classroom engagement, and is registered with the Directorate General of Intellectual Property, Indonesia.",
      highlights: [
        "Government Grant Recipient (Research Team Member & E-Module Developer)",
        "Registered Intellectual Property (No. 001055745)",
        "Published findings in Premise Journal (2026)",
      ],
      image: "/images/modul/english-emodule-project-cover.png",
      images: [
        "/images/modul/01-english-emodule-cover.png",
        "/images/modul/02-english-emodule-learning-activities.png"
      ],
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
      fullDescription:
        "Zuhra, I., Alfata, M., Agustisa, M., Darwis, M., & Mustaqim, M. H. (2026). Cultural engagement through e-modules: The development of local wisdom based material to improve high school students’ reading comprehension skills in Aceh. Premise, 15(1).",
      image: "/images/jurnal/01-cultural-emodules-visual.png",
      images: ["/images/jurnal/01-publication-cultural-engagement-emodules.png"],
      link: "https://doi.org/10.24127/pj.v15i1.14305",
      tags: ["Sinta 3", "E-Module", "Local Wisdom"],
    },
    {
      title: "Competency-based counseling model (JESTEC, 2024)",
      subtitle: "Hidayat, A. N., Setiasih, O., Robayanti, D., Putri, A. A., & Alfata, M.",
      description:
        "Development of a competency-based counseling model assisted by Booking.Counseling application to improve students’ thinking skills. JESTEC, 19(5), 1922–1936.",
      fullDescription:
        "Hidayat, A. N., Setiasih, O., Robayanti, D., Putri, A. A., & Alfata, M. (2024). Development of a competency-based counseling model assisted by Booking.Counseling application to improve students’ thinking skills: A case study in the course of guidance of gifted children. Journal of Engineering Science and Technology, 19(5), 1922–1936.",
      image: "/images/jurnal/02-competency-counselling-visual.png",
      images: ["/images/jurnal/02-publication-counselling-application.png"],
      link: "https://jestec.taylors.edu.my/Vol%2019%20Issue%205%20October%202024/19_5_20.pdf",
      tags: ["Scopus Q3", "EdTech", "Counseling App"],
    },
    {
      title: "Acoustic measurements of Indonesian oral monophthongs (2024)",
      subtitle: "Yusuf, Y. Q., Alfata, M., Silviyanti, Tgk. M., Iskandar, D., & Fata, I. A.",
      description:
        "Acoustic measurements of the Indonesian oral monophthongs produced by Acehnese speakers. Research Result. Theoretical and Applied Linguistics, 10(2), 3–10.",
      fullDescription:
        "Yusuf, Y. Q., Alfata, M., Silviyanti, Tgk. M., Iskandar, D., & Fata, I. A. (2024). Acoustic measurements of the Indonesian oral monophthongs produced by Acehnese speakers. Research Result. Theoretical and Applied Linguistics, 10(2), 3–10.",
      image: "/images/jurnal/03-indonesian-vowel-acoustics-visual.png",
      images: ["/images/jurnal/03-publication-indonesian-monophthongs.png"],
      link: "https://doi.org/10.18413/2313-8912-2024-10-2-0-1",
      tags: ["Scopus Q1", "Phonetics", "Acoustics"],
    },
    {
      title: "Students’ perspective in using e-learning platforms (EEJ, 2024)",
      subtitle: "Nur Salammah, S. I., Fitrisia, D., Silviyanti, T. M., Fata, I. A., & Alfata, M.",
      description:
        "Analysis of students’ perspective in using e-learning platforms. English Education Journal, 15(2), 105–117.",
      fullDescription:
        "Nur Salammah, S. I., Fitrisia, D., Silviyanti, T. M., Fata, I. A., & Alfata, M. (2024). Analysis of students’ perspective in using e-learning platforms. English Education Journal, 15(2), 105–117.",
      image: "/images/jurnal/04-student-elearning-perspectives-visual.png",
      images: ["/images/jurnal/04-publication-elearning-platforms.png"],
      link: "https://doi.org/10.24815/eej.v15i2.36959",
      tags: ["Sinta 2", "E-Learning", "Student Perspective"],
    },
    {
      title: "Interactive Cultural AR Storytelling (Under Review)",
      subtitle: "Nurjannah, Qadriah, L., Wati, E., Wesnate, H., Fauzaya, Alfata, M.",
      description:
        "Developing interactive cultural augmented reality storytelling based on Acehnese folklore. Submitted to the Indonesian Journal of Applied Linguistics.",
      fullDescription:
        "Nurjannah, Qadriah, L., Wati, E., Wesnate, H., Fauzaya, Alfata, M. Developing interactive cultural augmented reality storytelling based on Acehnese folklore. Submitted to the Indonesian Journal of Applied Linguistics (IJAL).",
      image: "/images/jurnal/05-cultural-ar-under-review-visual.png",
      images: ["/images/jurnal/05-cultural-ar-under-review-visual.png"],
      link: "#contact",
      tags: ["Under Review", "Scopus Q2", "AR Storytelling"],
    },
  ],
  "Awards & IP": [
    {
      title: "LPDP Scholarship Awardee (2026)",
      subtitle: "Ministry of Finance, Republic of Indonesia",
      description:
        "Recipient of Indonesia’s most prestigious government-fully funded scholarship for Master of Education in Digital Learning at Monash University, Australia.",
      fullDescription:
        "Awarded the LPDP (Indonesia Endowment Fund for Education) Scholarship by the Ministry of Finance, Republic of Indonesia, supporting full postgraduate study in Master of Education in Digital Learning (Research Pathway) at Monash University, Australia.",
      image: "/images/award/award 2.png",
      images: ["/images/award/award 2.png"],
      link: "#about",
      tags: ["Full Scholarship", "Monash University"],
    },
    {
      title: "LPDP Scholarship Awardee (2021)",
      subtitle: "Ministry of Finance, Republic of Indonesia",
      description:
        "Recipient of Indonesia’s most prestigious government-fully funded scholarship for Master of Education in Digital Learning at Monash University, Australia.",
      fullDescription:
        "Awarded the LPDP (Indonesia Endowment Fund for Education) Scholarship by the Ministry of Finance, Republic of Indonesia, supporting full postgraduate study in Master of Education in Digital Learning (Research Pathway) at Monash University, Australia.",
      image: "/images/award/award.png",
      images: ["/images/award/2021.png"],
      link: "#about",
      tags: ["Full Scholarship", "Monash University"],
    },
    {
      title: "Registered Intellectual Property (001055745)",
      subtitle: "Directorate General of Intellectual Property, Indonesia (2025)",
      description:
        "Zuhra, I., Alfata, M., Agustisa, M. (2025). E-Module for English: Narrative Texts for Grade XI High School Students.",
      fullDescription:
        "Registered Intellectual Property with the Directorate General of Intellectual Property, Indonesia (Registration No. 001055745) for 'E-Module for English: Narrative Texts for Grade XI High School Students'.",
      image: "/images/project-placeholder-4.svg",
      images: ["/images/project-placeholder-4.svg"],
      link: "https://doi.org/10.24127/pj.v15i1.14305",
      tags: ["Copyright", "Reg. 001055745"],
    },
    {
      title: "Top 10 Selection – SYEAP PPAN (2019)",
      subtitle: "Youth Exchange Program Finalist",
      description:
        "Selected among the Top 10 finalists for the Ship for Southeast Asian and Japanese Youth / Youth Exchange Program.",
      fullDescription:
        "Selected among the Top 10 finalists in the SYEAP PPAN (Youth Exchange Program) selection in 2019, recognizing youth leadership and cross-cultural communication.",
      image: "/images/project-placeholder-3.svg",
      images: ["/images/project-placeholder-3.svg"],
      link: "#about",
      tags: ["Leadership", "Youth Exchange"],
    },
  ],
};

export function Projects() {
  const [activeTab, setActiveTab] = React.useState<TabKey>("Projects");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [selectedItem, setSelectedItem] = React.useState<PortfolioItem | null>(null);
  const [modalImageIndex, setModalImageIndex] = React.useState(0);

  const introRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ["start start", "end start"],
  });
  const smoothIntro = useSpring(introProgress, { stiffness: 80, damping: 20, mass: 0.5 });
  const titleScale = useTransform(smoothIntro, [0, 0.35], [1, 16]);
  const titleOpacity = useTransform(smoothIntro, [0, 0.25, 0.35], [1, 1, 0]);
  const whiteOverlayOpacity = useTransform(smoothIntro, [0.12, 0.3], [0, 1]);

  // Mouse-interactive background for dark PORTFOLIO intro
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const handleIntroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 40;
    mouseX.set(x);
    mouseY.set(y);
  };

  const projectsScrollRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress: slideProgress } = useScroll({
    target: projectsScrollRef,
    offset: ["start start", "end end"],
  });
  const smoothSlide = useSpring(slideProgress, { stiffness: 100, damping: 24, mass: 0.4 });

  const items = PORTFOLIO_DATA[activeTab];
  const trackX = useTransform(
    smoothSlide,
    [0, 1],
    ["0%", `-${items.length > 1 ? ((items.length - 1) / items.length) * 82 : 0}%`]
  );

  useMotionValueEvent(slideProgress, "change", (latest) => {
    if (items.length <= 1) return;
    const nextIdx = Math.min(items.length - 1, Math.max(0, Math.floor(latest * items.length)));
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setActiveIndex(0);
    if (projectsScrollRef.current) {
      const top = projectsScrollRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const openModal = (item: PortfolioItem) => {
    setSelectedItem(item);
    setModalImageIndex(0);
  };

  return (
    <section id="portfolio" className="relative bg-[#050711] text-white border-t border-white/5">
      {/* Scroll-Zoom "PORTFOLIO" Intro */}
      <div
        ref={introRef}
        onMouseMove={handleIntroMouseMove}
        className="relative h-[150vh] w-full bg-[#050711]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          {/* Interactive Dark Topographic Background following mouse */}
          <motion.div
            aria-hidden="true"
            style={{
              x: smoothMouseX,
              y: smoothMouseY,
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='400' height='400' viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%231e293b' stroke-width='1.2'%3E%3Cpath d='M0 80 Q 100 20 200 80 T 400 80'/%3E%3Cpath d='M0 140 Q 120 70 240 140 T 400 130'/%3E%3Cpath d='M0 200 Q 90 150 200 210 T 400 200'/%3E%3Cpath d='M0 270 Q 130 210 250 270 T 400 260'/%3E%3Cpath d='M0 340 Q 100 290 210 340 T 400 330'/%3E%3Ccircle cx='310' cy='90' r='45'/%3E%3Ccircle cx='310' cy='90' r='75'/%3E%3Ccircle cx='90' cy='300' r='50'/%3E%3Ccircle cx='90' cy='300' r='85'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "400px 400px",
            }}
            className="pointer-events-none absolute -inset-12 opacity-70"
          />
          <motion.div
            aria-hidden="true"
            style={{ x: smoothMouseX, y: smoothMouseY }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#3B66FF]/15 blur-[110px]"
          />
          <motion.div
            style={{ opacity: whiteOverlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#fafafa] z-20"
          />
          <motion.h2
            style={{ scale: titleScale, opacity: titleOpacity }}
            className="relative z-10 text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white select-none will-change-transform"
          >
            PORTFOLIO
          </motion.h2>
        </div>
      </div>

      {/* Scroll-Driven Slides (Light #fafafa background for seamless transition) */}
      <div
        ref={projectsScrollRef}
        style={{ height: `${Math.max(items.length, 2) * 85}vh` }}
        className="relative bg-[#fafafa] text-[#09090b]"
      >
        <div className="sticky top-0 min-h-screen flex flex-col justify-center py-16 overflow-hidden">
          {/* Animated Topographic Contour Background */}
          <motion.div
            aria-hidden="true"
            animate={{ backgroundPosition: ["0px 0px", "120px 60px", "0px 0px"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='400' height='400' viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23cbd5e1' stroke-width='1'%3E%3Cpath d='M0 80 Q 100 20 200 80 T 400 80'/%3E%3Cpath d='M0 140 Q 120 70 240 140 T 400 130'/%3E%3Cpath d='M0 200 Q 90 150 200 210 T 400 200'/%3E%3Cpath d='M0 270 Q 130 210 250 270 T 400 260'/%3E%3Cpath d='M0 340 Q 100 290 210 340 T 400 330'/%3E%3Ccircle cx='310' cy='90' r='45'/%3E%3Ccircle cx='310' cy='90' r='75'/%3E%3Ccircle cx='90' cy='300' r='50'/%3E%3Ccircle cx='90' cy='300' r='85'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "400px 400px",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
          >
            {/* Heading */}
            <h2 className="text-center text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
              Portfolio
            </h2>

            {/* Segmented Filter Tabs */}
            <div className="mx-auto flex w-fit flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-md">
              {(Object.keys(PORTFOLIO_DATA) as TabKey[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className={`rounded-xl px-6 py-2.5 text-sm font-semibold transition-all ${activeTab === tab
                    ? "bg-[#3B66FF] text-white shadow-[0_4px_14px_rgba(59,102,255,0.35)]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Horizontal Scroll-Driven Card Track */}
            <div className="w-full overflow-hidden py-4">
              <motion.div
                style={{ x: trackX }}
                className="flex w-max gap-6 pl-4 sm:pl-12 lg:pl-24 will-change-transform"
              >
                {items.map((item) => (
                  <div
                    key={`${activeTab}-${item.title}`}
                    onClick={() => openModal(item)}
                    className="w-[82vw] sm:w-[380px] md:w-[420px] shrink-0 cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#3B66FF]/60 hover:shadow-xl flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full bg-slate-100">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                      {item.images.length > 1 && (
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-800 shadow-sm backdrop-blur-sm">
                          <Images className="h-3.5 w-3.5 text-[#3B66FF]" />
                          {item.images.length} Photos
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                      <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3B66FF]">
                          {item.subtitle}
                        </p>
                        <h3 className="text-xl font-bold text-slate-900 line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-600 line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(item);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B66FF] hover:bg-[#2f55e0] px-4 py-2 text-xs font-semibold text-white transition-colors"
                        >
                          Details <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Progress Dots */}
            <div className="flex items-center justify-center gap-2">
              {items.map((item, idx) => (
                <span
                  key={item.title}
                  className={`h-2 rounded-full transition-all ${idx === activeIndex ? "w-8 bg-[#3B66FF]" : "w-2 bg-slate-300"
                    }`}
                />
              ))}
            </div>
            <p className="text-center text-xs text-slate-500">
              Scroll down to slide horizontally • Click any card for full details &amp; photos
            </p>
          </motion.div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b1022] p-6 sm:p-8 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Photo Gallery */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-950 mb-6">
                <Image
                  src={selectedItem.images[modalImageIndex] ?? selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                />
                {selectedItem.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setModalImageIndex((prev) =>
                          prev === 0 ? selectedItem.images.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setModalImageIndex((prev) =>
                          prev === selectedItem.images.length - 1 ? 0 : prev + 1
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {selectedItem.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                  {selectedItem.images.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setModalImageIndex(i)}
                      className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${i === modalImageIndex ? "border-[#3B66FF]" : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                    >
                      <Image src={img} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <p className="text-xs font-semibold uppercase tracking-wider text-[#3B66FF]">
                {selectedItem.subtitle}
              </p>
              <h3 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                {selectedItem.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {selectedItem.fullDescription}
              </p>

              {selectedItem.highlights && selectedItem.highlights.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                  {selectedItem.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B66FF]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-2">
                  {selectedItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={selectedItem.link}
                  target={selectedItem.link.startsWith("http") ? "_blank" : undefined}
                  rel={selectedItem.link.startsWith("http") ? "noreferrer" : undefined}
                  onClick={() => {
                    if (!selectedItem.link.startsWith("http")) setSelectedItem(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#3B66FF] hover:bg-[#2f55e0] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  Open Link <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
