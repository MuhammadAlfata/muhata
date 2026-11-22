"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Portfolio", href: "#portfolio", id: "portfolio" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = React.useState("home");
  const [isLightSection, setIsLightSection] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      const sections = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.offsetTop : 0,
          height: el ? el.offsetHeight : 0,
        };
      });

      for (let i = sections.length - 1; i >= 0; i--) {
        if (scrollY >= sections[i].top) {
          setActiveId(sections[i].id);
          setIsLightSection(sections[i].id === "contact");
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto relative flex items-center gap-1 rounded-full px-2 py-1.5 backdrop-blur-md transition-colors duration-300 ${
          isLightSection
            ? "bg-white/80 border border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.08)] text-slate-800"
            : "bg-[#0b0f1e]/75 border border-white/15 shadow-[0_8px_30px_rgba(0,0,0,0.45)] text-white"
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setActiveId(item.id)}
              className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 ${
                isActive
                  ? "text-white"
                  : isLightSection
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-slate-300 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#3B66FF] shadow-[0_0_20px_rgba(59,102,255,0.55)] -z-10"
                >
                  {/* Floating Ghost Mascot */}
                  <motion.span
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2 pointer-events-none"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 2C7.58 2 4 5.58 4 10v9.5c0 .65.74 1.02 1.26.63l2.24-1.68 2.25 1.69c.44.33 1.06.33 1.5 0L13.5 18.45l2.25 1.69c.44.33 1.06.33 1.5 0l2.24-1.68c.52.39 1.26.02 1.26-.63V10c0-4.42-3.58-8-8-8z"
                        fill="#FFFFFF"
                      />
                      <circle cx="9.5" cy="10" r="1.3" fill="#0B0F1E" />
                      <circle cx="14.5" cy="10" r="1.3" fill="#0B0F1E" />
                    </svg>
                  </motion.span>
                </motion.span>
              )}
              {item.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
