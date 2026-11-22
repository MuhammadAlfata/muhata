"use client";

import { motion } from "framer-motion";
import { Code2, FlaskConical, Users } from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Research Methods & Tools",
    icon: FlaskConical,
    accent: "from-violet-500 to-purple-500",
    items: [
      "Qualitative & Mixed-Methods",
      "Survey Design",
      "Interview Transcription",
      "Qualitative Coding",
      "Acoustic Analysis",
      "Research Documentation",
      "NVivo",
      "Praat",
      "Articulate 360",
      "Mendeley",
    ],
  },
  {
    title: "Development & Analysis",
    icon: Code2,
    accent: "from-blue-500 to-cyan-400",
    items: [
      "HTML & CSS",
      "JavaScript",
      "Node.js",
      "MongoDB",
      "AI Service Integration",
      "Dashboard Development",
      "System Testing",
      "Microsoft Excel Reporting",
    ],
  },
  {
    title: "Project Coordination",
    icon: Users,
    accent: "from-emerald-500 to-teal-400",
    items: [
      "Volunteer Supervision",
      "Stakeholder Communication",
      "Operational Planning",
      "Budget Oversight",
      "Programme Monitoring",
    ],
  },
];

export function TechStack() {
  return (
    <section id="skills" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400 mb-2">
            Core Skills &amp; Interests
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Research, Engineering &amp; Coordination
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Bridging educational research, full-stack EdTech development, and programme leadership.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-xl border border-border bg-background p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-4">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
