"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, HeartHandshake } from "lucide-react";

const EDUCATION = [
  {
    institution: "Monash University (Australia)",
    period: "Feb 2023 – May 2025",
    degree: "Master of Education in Digital Learning (Research Pathway)",
    meta: "WAM: 77.31 • GPA: 3.188",
  },
  {
    institution: "Syiah Kuala University (Indonesia)",
    period: "Sept 2017 – Sept 2021",
    degree: "Bachelor in English Education Department (Cumlaude)",
    meta: "GPA: 3.56",
  },
];

const AWARDS = [
  {
    title: "LPDP Scholarship Awardee (2021)",
    detail: "Indonesia’s most prestigious government-fully funded scholarship.",
  },
  {
    title: "Top 10 Selection – SYEAP PPAN (2019)",
    detail: "Youth Exchange Program finalist.",
  },
];

const WORK_EXPERIENCE = [
  {
    role: "Digital Learning Consultant (Freelance)",
    org: "Brainy Course Indonesia",
    period: "Feb 2025 – Sept 2025",
    points: [
      "Advised on LMS selection, course structure, and digital learning workflows for language course delivery.",
      "Supported organization of learning materials, quizzes, and assignments within the LMS.",
      "Guided tutors on course setup, student enrolment, and day-to-day platform use.",
    ],
  },
  {
    role: "LMS Administrator & Coordinator (Part-time)",
    org: "Language Centre Office, Syiah Kuala University",
    period: "Nov 2021 – Feb 2022",
    points: [
      "Administered Moodle configuration, user enrolment, system updates, and troubleshooting for lecturers and students.",
      "Supported learning needs analysis, digital training delivery, stakeholder coordination, and programme evaluation reporting.",
    ],
  },
  {
    role: "Proofreader and Layout Editor (Part-time)",
    org: "English Education Journal, Syiah Kuala University",
    period: "Aug 2021 – Feb 2022",
    points: [
      "Proofread and edited articles before publication, prepared layouts, and maintained journal website content.",
    ],
  },
  {
    role: "Internship",
    org: "USK Directorate of Business and Sustainable Funds",
    period: "Aug 2021 – Nov 2021",
    points: [
      "Coordinated meeting and training logistics, maintained programme records, compiled evaluation reports, and supported proposal review.",
    ],
  },
  {
    role: "English Teacher",
    org: "Junior High School 4 Banda Aceh",
    period: "Apr 2021 – Mar 2022",
    points: [
      "Delivered structured English language instruction twice a week using engaging teaching methodologies.",
    ],
  },
  {
    role: "Tutor / Assistant",
    org: "Kumon Education Banda Aceh",
    period: "May 2019 – Oct 2019",
    points: [
      "Guided students through worksheets, graded assignments, tracked progress, and supported classroom management.",
    ],
  },
];

const LEADERSHIP = [
  { role: "Member", org: "Mata Garuda Aceh (LPDP Awardees & Alumni)", period: "Feb 2023 – Present" },
  { role: "Part-time Volunteer", org: "Overseas Election Committee (PPLN) Melbourne", period: "Feb 2024" },
  { role: "Member", org: "Australia-Indonesia Youth Association (AIYA), Victoria", period: "Aug 2023" },
  { role: "Part-time Volunteer", org: "Monash University Open Day", period: "Aug 2023" },
  { role: "Chairperson", org: "University Student for Children (USC), Aceh", period: "Feb 2021 – Dec 2022" },
  { role: "Commission A Member", org: "Student Representative Council, FKIP USK", period: "Nov 2019 – Nov 2020" },
  { role: "Initiator", org: "Forum Menggapai Mimpi Indonesia", period: "Aug 2017 – Sept 2019" },
  { role: "Chairperson", org: "English Student Association Election Commission, USK", period: "Apr 2018 – May 2018" },
  { role: "Communication & Info Staff", org: "Student Executive Board, USK", period: "2018" },
];

export function About() {
  const [activeTab, setActiveTab] = React.useState<"work" | "leadership">("work");

  return (
    <section id="about" className="relative overflow-hidden bg-[#040b18] py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.08),transparent_28%),radial-gradient(circle_at_left,rgba(59,130,246,0.08),transparent_25%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-300">About</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Background, Education &amp; Experience
          </h2>
          <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          {/* Left column: Photo + Awards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6 mx-auto w-full max-w-sm"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#09111f] p-3 shadow-[0_30px_70px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem] border border-white/5 bg-[#0a1324]">
                <Image
                  src="/images/profile-placeholder.svg"
                  alt="Muhammad Alfata profile portrait"
                  width={640}
                  height={760}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
              <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm uppercase tracking-wider">
                <Award className="w-4 h-4" /> Achievements &amp; Awards
              </div>
              {AWARDS.map((award) => (
                <div key={award.title} className="border-t border-white/10 pt-3">
                  <p className="text-sm font-semibold text-white">{award.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{award.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column: Summary, Education, Work & Leadership */}
          <div className="space-y-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="text-lg leading-relaxed text-slate-300 md:text-xl"
            >
              Digital learning researcher and instructional designer with a Master of Education from{" "}
              <span className="text-white font-semibold">Monash University</span>. Experience spans
              educational research, Moodle administration, interactive learning materials, and
              AI-supported language learning platforms.
            </motion.p>

            {/* Education */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-cyan-300 text-sm font-semibold uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" /> Education
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <p className="text-xs font-medium text-blue-300">{edu.period}</p>
                    <h3 className="mt-1 text-base font-bold text-white">{edu.institution}</h3>
                    <p className="mt-1 text-sm text-slate-300">{edu.degree}</p>
                    <p className="mt-2 text-xs font-medium text-cyan-300/90">{edu.meta}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & Leadership Toggle */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("work")}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    activeTab === "work"
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                      : "border border-white/15 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]"
                  }`}
                >
                  <Briefcase className="w-4 h-4" /> Work Experience
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("leadership")}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    activeTab === "leadership"
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                      : "border border-white/15 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]"
                  }`}
                >
                  <HeartHandshake className="w-4 h-4" /> Leadership &amp; Organizations
                </button>
              </div>

              {activeTab === "work" ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {WORK_EXPERIENCE.map((job) => (
                    <div
                      key={`${job.role}-${job.org}`}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2"
                    >
                      <p className="text-xs text-blue-300 font-medium">{job.period}</p>
                      <h4 className="text-base font-bold text-white">{job.role}</h4>
                      <p className="text-xs font-medium text-slate-400">{job.org}</p>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300 list-disc list-inside">
                        {job.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {LEADERSHIP.map((item) => (
                    <div
                      key={`${item.role}-${item.org}`}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <p className="text-xs text-violet-300 font-medium">{item.period}</p>
                      <p className="mt-1 text-sm font-semibold text-white">{item.role}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.org}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
