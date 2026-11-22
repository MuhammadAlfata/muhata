"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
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
    institution: "Syiah Kuala University",
    period: "Aug 2020 – Nov 2022",
    title: "Research Assistant (Phonetic-Acoustic & Academic Integrity)",
    location: "Banda Aceh, Indonesia",
    tag: "Research",
  },
  {
    num: 5,
    institution: "Language Centre, Syiah Kuala University",
    period: "Nov 2021 – Feb 2022",
    title: "LMS Administrator & Coordinator (Moodle)",
    location: "Banda Aceh, Indonesia",
    tag: "Part-time",
  },
  {
    num: 6,
    institution: "English Education Journal, USK",
    period: "Aug 2021 – Feb 2022",
    title: "Proofreader & Layout Editor",
    location: "Banda Aceh, Indonesia",
    tag: "Part-time",
  },
  {
    num: 7,
    institution: "USK Directorate of Business & Sustainable Funds",
    period: "Aug 2021 – Nov 2021",
    title: "Program & Administration Intern",
    location: "Banda Aceh, Indonesia",
    tag: "Internship",
  },
  {
    num: 8,
    institution: "Junior High School 4 Banda Aceh",
    period: "Apr 2021 – Mar 2022",
    title: "English Teacher",
    location: "Banda Aceh, Indonesia",
    tag: "Teaching",
  },
  {
    num: 9,
    institution: "Kumon Education Banda Aceh",
    period: "May 2019 – Oct 2019",
    title: "Instructional & Classroom Assistant",
    location: "Banda Aceh, Indonesia",
    tag: "Part-time",
  },
];

const LEADERSHIP_ITEMS = [
  {
    role: "Member",
    org: "Mata Garuda Aceh (LPDP Alumni & Awardees)",
    period: "Feb 2023 – Present",
    desc: "Mentoring prospective LPDP applicants via consultations, mock interviews, and sharing sessions.",
  },
  {
    role: "Part-time Volunteer",
    org: "Overseas Election Committee (PPLN) Melbourne",
    period: "Feb 2024",
    desc: "Supported election administration and voter coordination for Indonesian citizens in Melbourne.",
  },
  {
    role: "Member",
    org: "Australia-Indonesia Youth Association (AIYA) Victoria",
    period: "Aug 2023",
    desc: "Engaged in cross-cultural understanding, networking, and Australia-Indonesia youth relations.",
  },
  {
    role: "Part-time Volunteer",
    org: "Monash University Open Day",
    period: "Aug 2023",
    desc: "Assisted prospective students and families at information booths and navigated campus events.",
  },
  {
    role: "Chairperson",
    org: "University Student for Children (USC)",
    period: "Feb 2021 – Dec 2022",
    desc: "Led volunteer tutors delivering free English and computer literacy classes for children in Aceh.",
  },
  {
    role: "Commission A Member",
    org: "Student Representative Council, FKIP USK",
    period: "Nov 2019 – Nov 2020",
    desc: "Monitored student executive organisations, reviewed activity reports, and evaluated programmes.",
  },
  {
    role: "Initiator",
    org: "Forum Menggapai Mimpi Indonesia",
    period: "Aug 2017 – Sep 2019",
    desc: "Secured university funding and organised an international volunteering & cultural exchange at IIUM Malaysia.",
  },
  {
    role: "Chairperson",
    org: "English Student Association Election Commission, USK",
    period: "Apr 2018 – May 2018",
    desc: "Led student association elections, coordinated committee members, and supervised voting procedures.",
  },
  {
    role: "Communication & Information Staff",
    org: "Student Executive Board, USK",
    period: "2018",
    desc: "Documented activities and disseminated organisational updates.",
  },
];

const CORE_SKILLS = [
  {
    category: "Research Methods & Tools",
    items: [
      "Qualitative & Mixed-Methods",
      "Survey Design",
      "Interview Transcription",
      "Qualitative Coding",
      "Acoustic Analysis",
      "NVivo",
      "Praat",
      "Articulate 360",
      "Mendeley",
    ],
  },
  {
    category: "Development & Analysis",
    items: [
      "HTML / CSS / JavaScript",
      "Node.js",
      "MongoDB",
      "AI Service Integration",
      "Dashboard Development",
      "System Testing",
      "Excel Reporting",
    ],
  },
  {
    category: "Project Coordination",
    items: [
      "Volunteer Supervision",
      "Stakeholder Communication",
      "Operational Planning",
      "Budget Oversight",
      "Programme Monitoring",
    ],
  },
];

const FOLDERS = [
  { label: "Projects", count: 4, subtitle: "Open Projects, 4 items", icon: Code2, href: "#portfolio" },
  { label: "Publications", count: 5, subtitle: "Open Papers, 5 items", icon: BookOpen, href: "#portfolio" },
  { label: "Awards & IP", count: 3, subtitle: "Open Awards, 3 items", icon: Award, href: "#portfolio" },
];

export function About() {
  const [isRecruiter, setIsRecruiter] = React.useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const val = params.get("recruiter");
    if (val === "true" || val === "1") {
      setIsRecruiter(true);
    }
  }, []);

  const timelineRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const smoothLine = useSpring(timelineProgress, { stiffness: 120, damping: 22 });

  // Interactive liquid/oil-on-water background following mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 22, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 22, mass: 0.8 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="about"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#050711] py-24 text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 20%, rgba(59,102,255,0.06) 0%, transparent 45%), repeating-radial-gradient(circle at 0 0, transparent 0, #050711 28px, rgba(255,255,255,0.025) 29px, transparent 30px)",
      }}
    >
      {/* Interactive Liquid / Oil-on-Water Mouse Glow */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none absolute -top-56 -left-56 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,_rgba(59,102,255,0.28)_0%,_rgba(56,189,248,0.16)_38%,_rgba(168,85,247,0.08)_62%,_transparent_75%)] blur-3xl z-0"
      />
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
            className="space-y-6 text-center lg:text-left lg:pl-10 xl:pl-16"
          >
            <h3 className="text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight">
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
            className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-portrait.png"
                alt="Muhammad Alfata"
                width={560}
                height={700}
                className="h-full w-full object-contain object-bottom"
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
                    className={`absolute -left-10 top-1 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${item.num === 1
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
                      <span
                        title={!isRecruiter ? "Visible to recruiters only" : undefined}
                        className={`rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-slate-200 transition-all ${!isRecruiter ? "blur-[5px] select-none hover:blur-[4px]" : ""
                          }`}
                      >
                        {item.tag}
                      </span>
                      {!isRecruiter && (
                        <span className="text-[11px] text-slate-500 italic">
                          (Recruiter only)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experiences */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Experience</h3>
            <div className="group relative rounded-2xl border border-white/10 bg-[#070b18]/60 p-3">
              {!isRecruiter && (
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-[#050711]/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="rounded-full border border-white/20 bg-[#0b1022]/95 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                    🔒 Visible to recruiters only
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-8 z-10 rounded-t-2xl bg-gradient-to-b from-[#050711]/90 to-transparent" />
              <div
                className={`max-h-[460px] overflow-y-auto pr-2 py-2 transition-all ${!isRecruiter ? "blur-[6px] select-none pointer-events-none" : ""
                  }`}
              >
                <div className="relative space-y-6 pl-10 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-white/10">
                  <motion.span
                    style={{ scaleY: smoothLine }}
                    className="absolute left-[15px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-[#3B66FF] to-white/60"
                  />
                  {EXPERIENCE_TIMELINE.map((item) => (
                    <div key={`${item.institution}-${item.period}`} className="relative">
                      <span
                        className={`absolute -left-10 top-1 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${item.num === 1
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
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 z-10 rounded-b-2xl bg-gradient-to-t from-[#050711]/95 to-transparent" />
            </div>
          </div>
        </div>

        {/* Leadership & Organizational Experiences */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-white">Leadership &amp; Organizational Experiences</h3>
          <div className="group relative rounded-2xl border border-white/10 bg-[#070b18]/60 p-3">
            {!isRecruiter && (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-[#050711]/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="rounded-full border border-white/20 bg-[#0b1022]/95 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                  🔒 Visible to recruiters only
                </span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-8 z-10 rounded-t-2xl bg-gradient-to-b from-[#050711]/90 to-transparent" />
            <div
              className={`max-h-[420px] overflow-y-auto pr-2 py-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 transition-all ${!isRecruiter ? "blur-[6px] select-none pointer-events-none" : ""
                }`}
            >
              {LEADERSHIP_ITEMS.map((item) => (
                <div
                  key={`${item.org}-${item.period}`}
                  className="rounded-2xl border border-white/10 bg-[#090d1c]/90 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#3B66FF]">
                        {item.role}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        {item.period}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white">{item.org}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 z-10 rounded-b-2xl bg-gradient-to-t from-[#050711]/95 to-transparent" />
          </div>
        </div>

        {/* Core Skills & Interests */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-white">Core Skills &amp; Interests</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {CORE_SKILLS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/10 bg-[#090d1c]/90 p-5 space-y-3"
              >
                <h4 className="text-sm font-bold text-white">{group.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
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
