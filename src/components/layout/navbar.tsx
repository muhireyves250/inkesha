"use client";

import { useState, useEffect } from "react";
import { User, Menu, X, Sun, Moon } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/layout/theme-provider";

const NAV_LINKS = [
  { name: "HOME",        href: "#home",        section: "home"        },
  { name: "PERFORMANCE", href: "#performance", section: "performance" },
  { name: "ABOUT",       href: "#about",       section: "about"       },
  { name: "CONTACT",     href: "#contact",     section: "contact"     },
];

function scrollTo(section: string) {
  document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
}

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      const main = document.querySelector("main");
      if (main) main.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const detect = () => {
      const mainRect = main.getBoundingClientRect();
      const centerY = mainRect.top + mainRect.height / 2;
      for (const { section } of NAV_LINKS) {
        const el = document.getElementById(section);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= centerY && rect.bottom >= centerY) {
          setActiveSection(section);
          break;
        }
      }
    };
    main.addEventListener("scroll", detect, { passive: true });
    detect();
    return () => main.removeEventListener("scroll", detect);
  }, []);

  const isLight = theme === "light";

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-40 pointer-events-none transition-all duration-400"
        style={{
          background: isLight ? "#ffffff" : "rgba(0,0,0,0)",
          borderBottom: isLight ? "1px solid rgba(0,0,0,0.09)" : "none",
        }}
      >
        <div className="max-w-[1440px] mx-auto w-full px-4 md:px-6 lg:px-8 py-2 md:py-3 flex items-center justify-between pointer-events-auto"
          style={{ color: isLight ? "#111" : "#fff" }}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="transition-opacity duration-300 hover:opacity-75"
          >
            <Image
              src="/logo.png"
              alt="Inkeshagitaramo"
              width={100}
              height={100}
              className="object-contain w-20 h-20"
            />
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 font-heading text-xs font-semibold tracking-widest">
            {NAV_LINKS.map((link) => (
              <button
                key={link.name}
                onClick={() => { scrollTo(link.section); setActiveSection(link.section); }}
                className={`relative group py-2 cursor-pointer transition-colors duration-300 ${
                  activeSection === link.section ? "text-accent" : "hover:text-accent"
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-accent transition-all duration-300 ${
                  activeSection === link.section ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4 sm:gap-5">
            {/* Book Now */}
            <button
              onClick={() => scrollTo("contact")}
              className="hidden sm:flex font-heading text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 rounded-full transition-all duration-300"
              style={{
                border: isLight ? "1px solid rgba(0,0,0,0.15)" : "1px solid rgba(255,255,255,0.2)",
                color: isLight ? "#111" : "#fff",
              }}
            >
              Book Now
            </button>

            {/* Theme toggle */}
            <motion.button
              onClick={toggle}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300"
              style={{
                background: isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.07)",
                border: isLight ? "1px solid rgba(0,0,0,0.1)" : "1px solid rgba(255,255,255,0.1)",
                color: isLight ? "#111" : "#fff",
              }}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isLight ? (
                  <motion.span key="moon" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.2 }}>
                    <Moon className="w-3.5 h-3.5" />
                  </motion.span>
                ) : (
                  <motion.span key="sun" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }} transition={{ duration: 0.2 }}>
                    <Sun className="w-3.5 h-3.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button className="hover:text-accent transition-colors duration-300">
              <User className="w-5 h-5" />
            </button>

            {/* Mobile toggle */}
            <button
              className="md:hidden hover:text-accent transition-colors duration-300 ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col pointer-events-auto overflow-y-auto"
            style={{
              background: isLight ? "rgba(248,246,242,0.92)" : "rgba(0,0,0,0.92)",
              backdropFilter: "blur(24px)",
              borderBottom: isLight ? "1px solid rgba(0,0,0,0.08)" : "1px solid rgba(255,255,255,0.08)",
              color: isLight ? "#111" : "#fff",
            }}
          >
            <div className="flex items-center justify-between px-4 py-6 md:px-6 max-w-[1440px] mx-auto w-full">
              <button
                onClick={() => { scrollTo("home"); setIsMobileMenuOpen(false); }}
                className="transition-opacity duration-300 hover:opacity-75"
              >
                <Image src="/logo.png" alt="Inkeshagitaramo" width={44} height={44} className="object-contain" />
              </button>
              <button
                className="hover:text-accent transition-colors duration-300 p-2 rounded-full hover:bg-white/5"
                style={{ border: isLight ? "1px solid rgba(0,0,0,0.1)" : "1px solid rgba(255,255,255,0.1)" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 gap-6 py-12 max-w-[1440px] mx-auto w-full">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => { scrollTo(link.section); setIsMobileMenuOpen(false); }}
                    className="group flex items-baseline gap-4 hover:translate-x-4 transition-transform duration-500"
                  >
                    <span className="font-heading text-xs sm:text-sm text-accent font-bold tracking-[0.3em]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-4xl sm:text-5xl md:text-6xl font-black uppercase group-hover:text-accent transition-colors duration-300">
                      {link.name}
                    </span>
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
