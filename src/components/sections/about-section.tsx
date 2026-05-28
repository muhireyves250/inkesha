"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Music2, Users, Mic2, Globe2 } from "lucide-react";
import { useTheme } from "@/components/layout/theme-provider";

const FEATURES = [
  { icon: Music2,  label: "Live Music",    sub: "Performances"  },
  { icon: Users,   label: "Traditional",   sub: "Dance Shows"   },
  { icon: Mic2,    label: "Stage",         sub: "Entertainment" },
  { icon: Globe2,  label: "Cultural",      sub: "Rhythms"       },
];

const STATS = [
  { value: "200+", label: "Shows"    },
  { value: "8",    label: "Years"    },
  { value: "15K+", label: "Audience" },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView   = useInView(sectionRef, { once: true, amount: 0.08 });
  const { theme }  = useTheme();
  const isLight    = theme === "light";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgParallax = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full min-h-screen bg-[#0a0a0a] light:bg-[#F8F6F2] overflow-hidden flex items-center transition-colors duration-400"
    >
      {/* ── GRAIN ── */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.028]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "160px" }}
      />

      {/* ── AMBIENT GLOW ── */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse, rgba(93,202,165,0.04) 0%, transparent 70%)" }} />

      {/* ── VERTICAL RIGHT LABEL (desktop only) ── */}
      <div className="absolute inset-0 z-10 pointer-events-none select-none hidden lg:flex items-center">
        <div className="max-w-[1440px] mx-auto w-full px-4 md:px-6 lg:px-8 flex justify-end">
          <div style={{ writingMode: "vertical-rl" }}>
            <span className="font-heading text-[10px] text-white/15 tracking-[0.5em] uppercase">INKESHAGITARAMO</span>
          </div>
        </div>
      </div>

      {/* ── TOP RULE ── */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(93,202,165,0.35), transparent)" }}
        initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* ════════════════════════════════════════
          MOBILE LAYOUT  (< lg)
      ════════════════════════════════════════ */}
      <div className="lg:hidden w-full px-4 sm:px-6 pt-20 pb-10">

        {/* ── Section label ── */}
        <motion.div
          initial={{ opacity: 0, x: -16 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-5"
        >
          <div className="w-7 h-px bg-accent shrink-0" />
          <span className="font-heading text-accent text-[9px] sm:text-[10px] font-bold tracking-[0.38em] uppercase">
            About Inkeshagitaramo
          </span>
        </motion.div>

        {/* ── Cinematic image card ── */}
        <motion.div
          className="relative w-full rounded-2xl overflow-hidden"
          style={{
            aspectRatio: "4/3",
            boxShadow: "0 24px 70px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.07)",
          }}
          initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=900&auto=format&fit=crop"
            alt="Inkeshagitaramo live performance"
            fill
            className="object-cover object-center"
          />

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent z-10" />

          {/* Corner brackets */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <div className="w-5 h-5 border-l-[2px] border-t-[2px] border-accent/60 rounded-tl-sm" />
          </div>
          <div className="absolute top-4 right-4 z-20 pointer-events-none">
            <div className="w-5 h-5 border-r-[2px] border-t-[2px] border-accent/60 rounded-tr-sm" />
          </div>
          <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
            <div className="w-5 h-5 border-l-[2px] border-b-[2px] border-accent/60 rounded-bl-sm" />
          </div>
          <div className="absolute bottom-4 right-4 z-20 pointer-events-none">
            <div className="w-5 h-5 border-r-[2px] border-b-[2px] border-accent/60 rounded-br-sm" />
          </div>

          {/* Brand label top-left */}
          <div className="absolute top-5 left-6 z-20">
            <span className="font-heading text-[8px] text-white/50 tracking-[0.45em] uppercase">
              Inkeshagitaramo
            </span>
          </div>

          {/* Live badge top-right */}
          <motion.div
            className="absolute top-4 right-4 z-20"
            initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-1.5 bg-black/65 backdrop-blur-md border border-white/10 rounded-full px-2.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shrink-0" />
              <span className="font-heading text-[7px] text-accent font-bold tracking-[0.3em] uppercase">Now Booking</span>
            </div>
          </motion.div>

          {/* Stats at bottom */}
          <div className="absolute bottom-0 left-0 right-0 z-20 px-5 pb-5">
            <div className="w-10 h-px bg-accent/50 mb-3" />
            <div className="flex items-end gap-5 sm:gap-7">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="font-serif text-[1.5rem] sm:text-[1.8rem] font-black text-white leading-none">{s.value}</div>
                  <div className="font-heading text-[7px] text-white/40 uppercase tracking-[0.35em] mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Heading + description ── */}
        <motion.div
          className="mt-6"
          initial={{ opacity: 0, y: 18 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-3">
            {[
              { text: "Where Music," },
              { text: "Dance & Rhythm" },
              { text: "Come ", suffix: "Alive" },
            ].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.div
                  initial={{ y: "108%" }} animate={isInView ? { y: 0 } : {}}
                  transition={{ duration: 1.0, delay: 0.22 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-[1.75rem] sm:text-[2.2rem] font-black leading-[1.08] tracking-tight text-white light:text-[#111]"
                >
                  {line.text}
                  {line.suffix && <span className="text-accent">{line.suffix}</span>}
                </motion.div>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-14 h-px bg-gradient-to-r from-accent-gold/70 to-transparent mb-3"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-[13px] sm:text-sm text-white/52 light:text-[#111]/55 leading-[1.75] max-w-[480px]"
          >
            A professional music and dance group delivering powerful live performances — where rhythm, movement, and culture create unforgettable experiences.
          </motion.p>
        </motion.div>

        {/* ── Feature grid ── */}
        <motion.div
          className="grid grid-cols-2 gap-0 mt-6 border-t"
          style={{ borderColor: isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)" }}
          initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {FEATURES.map((f, i) => (
            <div
              key={f.label}
              className="relative pt-4 pr-4 pb-4 group cursor-default"
              style={{
                borderRight: i % 2 === 0 ? `1px solid ${isLight ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.07)"}` : "none",
                borderTop: i >= 2 ? `1px solid ${isLight ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.07)"}` : "none",
              }}
            >
              <div className="absolute top-0 left-0 h-px w-0 bg-accent group-hover:w-full transition-all duration-500" />
              <div className="w-7 h-7 rounded-lg flex items-center justify-center mb-2.5"
                style={{ background: isLight ? "rgba(93,202,165,0.08)" : "rgba(93,202,165,0.07)", border: "1px solid rgba(93,202,165,0.15)" }}
              >
                <f.icon className="w-3.5 h-3.5 text-accent/70" />
              </div>
              <div className="font-heading text-[10px] sm:text-[11px] text-white light:text-[#111] font-bold uppercase tracking-wide leading-tight mb-0.5">
                {f.label}
              </div>
              <div className="font-sans text-[9px] text-white/35 light:text-[#111]/40 leading-snug">{f.sub}</div>
            </div>
          ))}
        </motion.div>

      </div>

      {/* ════════════════════════════════════════
          DESKTOP LAYOUT  (lg+)
      ════════════════════════════════════════ */}
      <div className="hidden lg:block w-full">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-6">
          <div className="grid lg:grid-cols-[0.65fr_1fr] gap-10 xl:gap-14 items-center">

            {/* LEFT — Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -56 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute -left-10 top-1/2 z-20 pointer-events-none select-none"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg) translateY(50%)" }}
              >
                <span className="font-heading text-[9px] text-white/18 tracking-[0.55em] uppercase whitespace-nowrap">Inkeshagitaramo</span>
              </div>

              <div
                className="relative overflow-hidden rounded-[2.2rem] group aspect-[4/5]"
                style={{ boxShadow: "0 50px 120px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.07)" }}
              >
                <motion.div className="absolute w-[120%] h-[120%]" style={{ top: "-10%", left: "-10%", y: imgParallax }}>
                  <Image
                    src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=900&auto=format&fit=crop"
                    alt="Inkeshagitaramo live performance"
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent z-10" />
                <div className="absolute inset-0 z-10" style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.45) 100%)" }} />

                <div className="absolute top-5 left-5 z-20 pointer-events-none"><div className="w-7 h-7 border-l-[2px] border-t-[2px] border-accent/50 rounded-tl-md" /></div>
                <div className="absolute top-5 right-5 z-20 pointer-events-none"><div className="w-7 h-7 border-r-[2px] border-t-[2px] border-accent/50 rounded-tr-md" /></div>
                <div className="absolute bottom-5 left-5 z-20 pointer-events-none"><div className="w-7 h-7 border-l-[2px] border-b-[2px] border-accent/50 rounded-bl-md" /></div>
                <div className="absolute bottom-5 right-5 z-20 pointer-events-none"><div className="w-7 h-7 border-r-[2px] border-b-[2px] border-accent/50 rounded-br-md" /></div>

                <div className="absolute bottom-0 left-0 right-0 z-20 px-7 pb-8">
                  <div className="w-16 h-px bg-accent/50 mb-5" />
                  <div className="flex items-end gap-8">
                    {STATS.map((s, i) => (
                      <motion.div
                        key={s.label}
                        initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.55 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="font-serif text-[1.8rem] font-black text-white leading-none">{s.value}</div>
                        <div className="font-heading text-[8px] text-white/35 uppercase tracking-[0.35em] mt-1.5">{s.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Now Booking badge */}
              <motion.div
                className="absolute -bottom-5 -right-6 z-30"
                initial={{ opacity: 0, scale: 0.7, rotate: -4 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: -4 } : {}}
                transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  className="flex items-center gap-2.5 bg-black/85 backdrop-blur-2xl border border-white/10 rounded-2xl px-5 py-3.5"
                  style={{ boxShadow: "0 16px 50px rgba(0,0,0,0.55), 0 0 0 1px rgba(93,202,165,0.12)" }}
                >
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0 animate-pulse" />
                  <span className="font-heading text-[9px] text-accent font-bold tracking-[0.3em] uppercase whitespace-nowrap">Now Booking</span>
                </div>
              </motion.div>

              {/* Second small image */}
              <motion.div
                className="absolute -top-8 -right-10 w-[38%] overflow-hidden rounded-2xl border border-white/10"
                style={{ aspectRatio: "3/4", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}
                initial={{ opacity: 0, y: -30, rotate: 3 }}
                animate={isInView ? { opacity: 1, y: 0, rotate: 3 } : {}}
                transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=400&auto=format&fit=crop"
                  alt="Live music" fill className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </motion.div>
            </motion.div>

            {/* RIGHT — Content */}
            <div className="lg:pl-6 xl:pl-10">
              <motion.div
                initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 mb-5"
              >
                <div className="w-8 h-px bg-accent shrink-0" />
                <span className="font-heading text-accent text-[10px] sm:text-xs font-bold tracking-[0.35em] uppercase">About Inkeshagitaramo</span>
              </motion.div>

              <div className="mb-5">
                {[
                  { text: "Where Music," },
                  { text: "Dance & Rhythm" },
                  { text: "Come ", suffix: "Alive" },
                ].map((line, i) => (
                  <div key={i} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "108%" }} animate={isInView ? { y: 0 } : {}}
                      transition={{ duration: 1.1, delay: 0.1 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                      className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.6rem] xl:text-[3rem] font-black leading-[1.08] tracking-tight text-white light:text-[#111]"
                    >
                      {line.text}
                      {line.suffix && <span className="text-accent">{line.suffix}</span>}
                    </motion.div>
                  </div>
                ))}
              </div>

              <motion.div
                initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-20 h-px bg-gradient-to-r from-accent-gold/70 to-transparent mb-4"
              />

              <motion.p
                initial={{ opacity: 0, y: 22 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="text-white/52 light:text-[#111]/55 font-sans text-sm md:text-base leading-[1.75] mb-6 max-w-[480px]"
              >
                Inkeshagitaramo is a professional music and dance performance group bringing together powerful live music, traditional dance, and unforgettable stage energy. Through rhythm, movement, and artistic performance, we create immersive experiences that celebrate entertainment, culture, and emotion.
              </motion.p>

              <div className="grid grid-cols-4 gap-0 mb-7 border-t border-white/[0.08] light:border-black/[0.08]">
                {FEATURES.map((f, i) => (
                  <motion.div
                    key={f.label}
                    initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.46 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="group cursor-default pt-4 pr-4 pb-1 relative"
                    style={{ borderRight: i < FEATURES.length - 1 ? `1px solid ${isLight ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.07)"}` : "none" }}
                  >
                    <div className="absolute top-0 left-0 h-px w-0 bg-accent group-hover:w-full transition-all duration-500" />
                    <div className="font-heading text-[9px] text-accent/60 font-bold tracking-[0.3em] mb-3">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="font-heading text-[10px] sm:text-[11px] text-white light:text-[#111] font-bold uppercase tracking-wide leading-tight mb-1">{f.label}</div>
                    <div className="font-sans text-[9px] text-white/30 light:text-[#111]/40 leading-snug">{f.sub}</div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── BOTTOM RULE ── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px z-10 pointer-events-none"
        style={{ background: isLight ? "linear-gradient(90deg, transparent, rgba(0,0,0,0.08), transparent)" : "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }}
        initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </section>
  );
}
