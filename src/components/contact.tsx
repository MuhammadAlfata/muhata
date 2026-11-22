"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpenText, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";

const SOCIAL_LINKS = [
  {
    name: "Email",
    handle: "muhammadalfata8@gmail.com",
    href: "mailto:muhammadalfata8@gmail.com",
    icon: Mail,
  },
  {
    name: "LinkedIn",
    handle: "Muhammad Alfata",
    href: "https://www.linkedin.com",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    handle: "muhata",
    href: "https://github.com",
    icon: Github,
  },
  {
    name: "Google Scholar",
    handle: "Research Publications",
    href: "https://doi.org/10.24127/pj.v15i1.14305",
    icon: BookOpenText,
  },
];

const INITIAL_NOTES = [
  {
    author: "LPDP & Monash Alumni",
    time: "Featured",
    message: "Open for research collaborations in self-regulated learning, generative AI feedback, and EdTech.",
  },
  {
    author: "IELTS Mastery Hub",
    time: "BETA",
    message: "Currently piloting AI-supported IELTS speaking and writing feedback workflows.",
  },
];

export function Contact() {
  const [notes, setNotes] = React.useState(INITIAL_NOTES);
  const [name, setName] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setNotes((prev) => [{ author: name.trim(), time: "Just now", message: message.trim() }, ...prev]);
    setName("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F8F9FA] py-24 text-slate-900"
      style={{
        backgroundImage:
          "repeating-radial-gradient(circle at 100% 0, transparent 0, #F8F9FA 32px, rgba(15,23,42,0.03) 33px, transparent 34px)",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Contact Me
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Let&apos;s connect for research collaborations, instructional design, or EdTech projects.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
          {/* Left Card: Social Links + Photo */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
                <MapPin className="h-4 w-4 text-[#3B66FF]" />
                Banda Aceh, Indonesia
              </div>

              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3.5 transition-colors hover:border-[#3B66FF]/40 hover:bg-blue-50/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-700">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </Link>
                );
              })}
            </div>

            <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <Image
                src="/images/profile-placeholder.svg"
                alt="Muhammad Alfata"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Card: Guestbook / Quick Message */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Guestbook &amp; Notes</h3>

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B66FF] focus:outline-none"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Leave a message or collaboration note..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B66FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send note"
                    className="inline-flex items-center justify-center rounded-xl bg-[#3B66FF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2f55e0] transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {notes.map((note, idx) => (
                <div
                  key={`${note.author}-${idx}`}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">{note.author}</span>
                    <span className="text-xs text-slate-400">{note.time}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{note.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
