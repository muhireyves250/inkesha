"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useTheme } from "@/components/layout/theme-provider";

const NAV_LINKS = [
  { label: "Home",         href: "#home"        },
  { label: "About",        href: "#about"       },
  { label: "Performances", href: "#performance" },
  { label: "Booking",      href: "#contact"     },
];

const CONTACT_ITEMS = [
  { icon: Phone,         label: "Phone",    value: "+250 788 000 000",           href: "tel:+250788000000"                 },
  { icon: Mail,          label: "Email",    value: "booking@inkeshagitaramo.rw", href: "mailto:booking@inkeshagitaramo.rw" },
  { icon: MessageCircle, label: "WhatsApp", value: "+250 788 000 000",           href: "https://wa.me/250788000000"        },
  { icon: MapPin,        label: "Location", value: "Kigali, Rwanda",             href: "#"                                 },
];

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const isInView  = useInView(footerRef, { once: true, amount: 0.05 });
  const { theme } = useTheme();
  const isLight   = theme === "light";

  const borderFaint  = isLight ? "rgba(0,0,0,0.07)"  : "rgba(255,255,255,0.07)";
  const borderSubtle = isLight ? "rgba(0,0,0,0.05)"  : "rgba(255,255,255,0.05)";

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-[#0a0a0a] light:bg-[#F8F6F2] overflow-hidden transition-colors duration-400"
    >
      {/* ── GRAIN ── */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] light:opacity-[0.045]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "160px" }}
      />

      {/* ── AMBIENT GLOWS ── */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse at top, rgba(93,202,165,0.06) 0%, transparent 65%)", filter: "blur(60px)" }}
      />
      <div className="absolute bottom-0 right-0 w-[500px] h-[350px] pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse at bottom right, rgba(239,159,39,0.05) 0%, transparent 65%)", filter: "blur(50px)" }}
      />

      {/* ── TOP ENTRY RULE ── */}
      <motion.div
        className="absolute top-0 inset-x-0 h-px z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(93,202,165,0.4), transparent)" }}
        initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* ════════════════════════════════════
          MOBILE  (< lg) — fills full screen
      ════════════════════════════════════ */}
      <div className="lg:hidden relative z-10 flex flex-col px-5 sm:px-7 pt-12 pb-5" style={{ minHeight: "100svh" }}>

        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 18 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7"
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="w-5 h-px bg-accent/60 shrink-0" />
            <span className="font-heading text-[7px] text-accent/65 uppercase tracking-[0.45em]">Est. 2017</span>
          </div>
          <div className="font-artistic text-[1.85rem] sm:text-[2.1rem] text-white light:text-[#111] tracking-wide leading-none mb-3">
            Inkeshagitaramo
          </div>
          <div className="w-10 h-px bg-gradient-to-r from-accent/50 to-transparent mb-3" />
          <p className="font-sans text-[12px] text-white/45 light:text-[#111]/50 leading-[1.8] max-w-[290px]">
            Live music &amp; traditional dance — rhythm, culture, and cinematic stage energy from Kigali, Rwanda.
          </p>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }} animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 inline-flex items-center gap-2.5 rounded-xl border border-accent/20 px-4 py-2.5"
            style={{ background: isLight ? "rgba(93,202,165,0.07)" : "rgba(93,202,165,0.05)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shrink-0" />
            <span className="font-heading text-[8px] text-accent/80 uppercase tracking-[0.28em]">Now Booking · 2025 / 2026</span>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="h-px mb-6" style={{ background: borderFaint }} />

        {/* Navigation — numbered editorial */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-px bg-accent-gold/60 shrink-0" />
            <span className="font-heading text-[7px] text-white/38 light:text-[#111]/38 uppercase tracking-[0.4em]">Navigation</span>
          </div>
          <ul>
            {NAV_LINKS.map((link, i) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, x: -14 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.18 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <a
                  href={link.href}
                  className="group flex items-center gap-3 py-2.5 border-b transition-all duration-300"
                  style={{ borderColor: borderSubtle }}
                >
                  <span className="font-heading text-[9px] text-accent/45 font-bold tracking-[0.2em] w-5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: borderFaint }}
                  />
                  <span className="font-heading text-[13px] sm:text-[14px] font-bold text-white/60 light:text-[#111]/60 uppercase tracking-[0.18em] group-hover:text-accent transition-colors duration-300">
                    {link.label}
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact — 2×2 grid */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-px bg-accent-gold/60 shrink-0" />
            <span className="font-heading text-[7px] text-white/38 light:text-[#111]/38 uppercase tracking-[0.4em]">Contact</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {CONTACT_ITEMS.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 8 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.3 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-all duration-300"
                style={{
                  border: `1px solid ${borderFaint}`,
                  background: isLight ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.025)",
                }}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: isLight ? "rgba(93,202,165,0.09)" : "rgba(93,202,165,0.07)", border: "1px solid rgba(93,202,165,0.18)" }}
                >
                  <item.icon className="w-3 h-3 text-accent/70" />
                </div>
                <div className="min-w-0">
                  <div className="font-heading text-[6px] text-white/28 light:text-[#111]/30 uppercase tracking-[0.28em] leading-none mb-0.5">{item.label}</div>
                  <div className="font-sans text-[10px] text-white/62 light:text-[#111]/65 leading-tight truncate group-hover:text-accent transition-colors duration-300">{item.value}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Flex spacer — pushes copyright to bottom */}
        <div className="flex-1" />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          <div className="h-px mb-4"
            style={{ background: isLight ? "linear-gradient(90deg, transparent, rgba(0,0,0,0.08), transparent)" : "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)" }}
          />
          <p className="font-sans text-[10px] text-center tracking-wide leading-relaxed">
            <span className="text-white/28 light:text-[#111]/33">© 2025 Inkeshagitaramo. All Rights Reserved.</span>
            <br />
            <span className="font-heading text-[8px] uppercase tracking-[0.25em] text-white/38 light:text-[#111]/38">Developed by </span>
            <a href="https://yvestack.com" target="_blank" rel="noreferrer"
              className="font-heading text-[8px] uppercase tracking-[0.25em] text-accent-gold font-bold hover:text-accent transition-colors duration-300"
            >
              YveStack
            </a>
          </p>
        </motion.div>
      </div>

      {/* ════════════════════════════════════
          DESKTOP  (lg+)
      ════════════════════════════════════ */}
      <div className="hidden lg:block relative z-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-14 pb-6">
          <div className="grid lg:grid-cols-[1.6fr_1fr_1.4fr] gap-12 xl:gap-16 mb-10">

            {/* COL 1: BRAND */}
            <motion.div
              initial={{ opacity: 0, y: 28 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-5">
                <div className="font-artistic text-[1.15rem] text-white light:text-[#111] tracking-wide leading-none mb-1">Inkeshagitaramo</div>
                <div className="w-8 h-px bg-accent/50" />
              </div>
              <p className="font-sans text-[13px] text-white/55 light:text-[#111]/60 leading-[1.8] max-w-[280px]">
                Inkeshagitaramo delivers unforgettable live music and traditional dance performances filled with rhythm, culture, and cinematic stage energy.
              </p>
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 inline-flex items-center gap-2.5 rounded-xl border border-accent/20 px-4 py-3"
                style={{ background: isLight ? "rgba(93,202,165,0.07)" : "rgba(93,202,165,0.04)", boxShadow: isLight ? "0 2px 14px rgba(93,202,165,0.1)" : "none" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shrink-0" />
                <div>
                  <div className="font-heading text-[8px] text-accent/80 uppercase tracking-[0.3em] leading-none mb-0.5">Now Booking</div>
                  <div className="font-sans text-[11px] text-white/55 light:text-[#111]/60 leading-snug">2025 / 2026 Season</div>
                </div>
              </motion.div>
            </motion.div>

            {/* COL 2: NAVIGATION */}
            <motion.div
              initial={{ opacity: 0, y: 28 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-4 h-px bg-accent-gold/60 shrink-0" />
                <span className="font-heading text-[9px] text-white/50 light:text-[#111]/50 uppercase tracking-[0.38em]">Navigation</span>
              </div>
              <ul className="space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -12 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.18 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a href={link.href}
                      className="group inline-flex items-center gap-2 py-1.5 font-heading text-[12px] font-semibold text-white/60 light:text-[#111]/60 uppercase tracking-[0.18em] hover:text-accent transition-colors duration-300"
                    >
                      <span className="w-0 h-px bg-accent group-hover:w-4 transition-all duration-400 shrink-0" />
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* COL 3: CONTACT */}
            <motion.div
              initial={{ opacity: 0, y: 28 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.19, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-4 h-px bg-accent-gold/60 shrink-0" />
                <span className="font-heading text-[9px] text-white/50 light:text-[#111]/50 uppercase tracking-[0.38em]">Contact</span>
              </div>
              <ul className="space-y-4">
                {CONTACT_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.25 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                      className="group flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 group-hover:border-accent/30 group-hover:bg-accent/5 transition-all duration-300"
                        style={{ border: isLight ? "1px solid rgba(0,0,0,0.12)" : "1px solid rgba(255,255,255,0.12)" }}
                      >
                        <item.icon className="w-3 h-3 text-white/40 light:text-[#111]/40 group-hover:text-accent/70 transition-colors duration-300" />
                      </div>
                      <div>
                        <div className="font-heading text-[8px] text-white/35 light:text-[#111]/38 uppercase tracking-[0.35em] leading-none mb-1">{item.label}</div>
                        <div className="font-artistic text-[12px] text-white/65 light:text-[#111]/70 group-hover:text-accent transition-colors duration-300 leading-snug">{item.value}</div>
                      </div>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

          </div>

          {/* Bottom rule */}
          <motion.div className="h-px w-full mb-5"
            style={{ background: isLight ? "linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)" : "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)" }}
            initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
            className="text-center"
          >
            <p className="font-sans text-[11px] tracking-wide">
              <span className="text-white/35 light:text-[#111]/40">© 2025 Inkeshagitaramo. All Rights Reserved.</span>
              <span className="text-white/20 light:text-[#111]/25 mx-2">·</span>
              <span className="font-heading text-[9px] uppercase tracking-[0.28em] text-white/45 light:text-[#111]/45">Developed by </span>
              <a href="https://yvestack.com" target="_blank" rel="noreferrer"
                className="font-heading text-[9px] uppercase tracking-[0.28em] text-accent-gold font-bold hover:text-accent transition-colors duration-300"
              >
                YveStack
              </a>
            </p>
          </motion.div>

        </div>
      </div>

    </footer>
  );
}
