"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { useTheme } from "@/components/layout/theme-provider";

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
    </svg>
  );
}
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.84 1.56V6.79a4.85 4.85 0 01-1.07-.1z"/>
    </svg>
  );
}
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

const PLATFORMS = [
  { name: "YouTube",   description: "Watch performances",   href: "#",                          bg: "#FF0000", Icon: YouTubeIcon   },
  { name: "Instagram", description: "Follow & share",       href: "#",                          bg: "#E1306C", Icon: InstagramIcon },
  { name: "TikTok",    description: "Clips & highlights",   href: "#",                          bg: "#111",    Icon: TikTokIcon, ring: true },
  { name: "Facebook",  description: "Connect & updates",    href: "#",                          bg: "#1877F2", Icon: FacebookIcon  },
  { name: "WhatsApp",  description: "Chat & book directly", href: "https://wa.me/250788000000", bg: "#25D366", Icon: WhatsAppIcon  },
];

const CONTACT_ITEMS = [
  { icon: Phone,         label: "Phone",    value: "+250 788 000 000",           href: "tel:+250788000000"                 },
  { icon: Mail,          label: "Email",    value: "booking@inkeshagitaramo.rw", href: "mailto:booking@inkeshagitaramo.rw" },
  { icon: MessageCircle, label: "WhatsApp", value: "+250 788 000 000",           href: "https://wa.me/250788000000"        },
  { icon: MapPin,        label: "Location", value: "Kigali, Rwanda",             href: "#"                                 },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView   = useInView(sectionRef, { once: true, amount: 0.08 });
  const { theme }  = useTheme();
  const isLight    = theme === "light";

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const edgeFade  = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0.85, 0, 0, 0.85]);
  const colLeftY  = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const colRightY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full min-h-screen bg-[#0a0a0a] light:bg-[#F8F6F2] overflow-hidden flex items-center transition-colors duration-400"
    >
      {/* ── GRAIN ── */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.028]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "160px" }}
      />

      {/* ── GLOWS ── */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse at top left, rgba(93,202,165,0.05) 0%, transparent 65%)", filter: "blur(60px)" }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse at bottom right, rgba(239,159,39,0.04) 0%, transparent 65%)", filter: "blur(50px)" }} />

      {/* ── EDGE FADE ── */}
      <motion.div className="absolute inset-0 bg-[#0a0a0a] light:bg-[#F8F6F2] pointer-events-none z-[5]" style={{ opacity: edgeFade }} />

      {/* ── RULES ── */}
      <motion.div className="absolute top-0 inset-x-0 h-px z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(93,202,165,0.35), transparent)" }}
        initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div className="absolute bottom-0 inset-x-0 h-px z-10 pointer-events-none"
        style={{ background: isLight ? "linear-gradient(90deg, transparent, rgba(0,0,0,0.09), transparent)" : "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)" }}
        initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-20 pb-10 lg:py-6">

        {/* ── MOBILE LAYOUT (< lg) ── */}
        <div className="lg:hidden flex flex-col gap-5">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -16 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            <div className="w-7 h-px bg-accent shrink-0" />
            <span className="font-heading text-accent text-[9px] sm:text-[10px] font-bold tracking-[0.38em] uppercase">Connect With Us</span>
          </motion.div>

          {/* Heading — stacked, editorial */}
          <div>
            {["Follow The", "Journey"].map((text, i) => (
              <div key={text} className="overflow-hidden">
                <motion.div
                  initial={{ y: "110%" }} animate={isInView ? { y: 0 } : {}}
                  transition={{ duration: 1.0, delay: 0.08 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className={`font-artistic text-[2.4rem] sm:text-[3rem] leading-[0.92] uppercase ${i === 1 ? "text-accent" : "text-white light:text-[#111]"}`}
                >
                  {text}
                </motion.div>
              </div>
            ))}
            <motion.div
              initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="w-12 h-px mt-3"
              style={{ background: "linear-gradient(90deg, rgba(239,159,39,0.75), transparent)" }}
            />
          </div>

          {/* Contact items — premium list style */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl overflow-hidden"
            style={{
              border: isLight ? "1px solid rgba(0,0,0,0.08)" : "1px solid rgba(255,255,255,0.07)",
              background: isLight ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.025)",
            }}
          >
            {CONTACT_ITEMS.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                className="group flex items-center gap-4 px-4 py-3.5 transition-all duration-300 hover:bg-accent/[0.04] active:bg-accent/[0.07]"
                style={{
                  borderTop: i > 0 ? (isLight ? "1px solid rgba(0,0,0,0.06)" : "1px solid rgba(255,255,255,0.05)") : "none",
                }}
              >
                {/* Teal left accent */}
                <div className="w-[3px] h-8 rounded-full bg-accent/25 group-hover:bg-accent/70 transition-colors duration-300 shrink-0" />

                {/* Icon */}
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: isLight ? "rgba(93,202,165,0.09)" : "rgba(93,202,165,0.07)", border: "1px solid rgba(93,202,165,0.2)" }}
                >
                  <item.icon className="w-3.5 h-3.5 text-accent/75" />
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <div className="font-heading text-[7px] sm:text-[8px] text-white/30 light:text-[#111]/35 uppercase tracking-[0.35em] leading-none mb-1">{item.label}</div>
                  <div className="font-sans text-[13px] text-white/80 light:text-[#111]/80 leading-tight truncate font-medium group-hover:text-accent transition-colors duration-300">{item.value}</div>
                </div>

                <ArrowRight className="w-3.5 h-3.5 text-white/15 light:text-[#111]/18 group-hover:text-accent/60 group-hover:translate-x-0.5 transition-all duration-300 shrink-0" />
              </a>
            ))}
          </motion.div>

          {/* Platform row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-between rounded-2xl px-4 py-3.5"
            style={{
              border: isLight ? "1px solid rgba(0,0,0,0.07)" : "1px solid rgba(255,255,255,0.06)",
              background: isLight ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.02)",
            }}
          >
            <div>
              <div className="font-heading text-[8px] text-white/35 light:text-[#111]/40 uppercase tracking-[0.35em] mb-0.5">Follow us</div>
              <div className="font-sans text-[11px] text-white/50 light:text-[#111]/50">Stay connected</div>
            </div>
            <div className="flex items-center gap-2.5">
              {PLATFORMS.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  aria-label={p.name}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                  style={{ background: p.bg, boxShadow: `0 3px 10px ${p.bg}45`, border: p.ring ? "1.5px solid rgba(255,255,255,0.2)" : "none" }}
                >
                  <p.Icon className="w-3.5 h-3.5 text-white" />
                </a>
              ))}
            </div>
          </motion.div>

        </div>

        {/* ── DESKTOP LAYOUT (lg+) ── */}
        <div className="hidden lg:flex flex-col gap-6">

          {/* TOP ROW */}
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">

            {/* LEFT — Heading */}
            <motion.div style={{ y: colLeftY }}>
              <motion.div
                initial={{ opacity: 0, x: -18 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 mb-3"
              >
                <div className="w-7 h-px bg-accent shrink-0" />
                <span className="font-heading text-accent text-[10px] font-bold tracking-[0.38em] uppercase">Connect</span>
              </motion.div>

              <div className="mb-3">
                {["Follow The", "Journey"].map((text, i) => (
                  <div key={text} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }} animate={isInView ? { y: 0 } : {}}
                      transition={{ duration: 1.0, delay: 0.07 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                      className={`font-artistic text-[4.5rem] xl:text-[5.2rem] leading-[0.9] uppercase ${i === 1 ? "text-accent" : "text-white light:text-[#111]"}`}
                    >
                      {text}
                    </motion.div>
                  </div>
                ))}
              </div>

              <motion.div
                initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-12 h-px mb-3"
                style={{ background: "linear-gradient(90deg, rgba(239,159,39,0.7), transparent)" }}
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-sm text-white/40 light:text-[#111]/50 max-w-sm leading-[1.75]"
              >
                Stay connected with Inkeshagitaramo across all major platforms — music, performances, and beyond.
              </motion.p>
            </motion.div>

            {/* RIGHT — Contact items */}
            <motion.div style={{ y: colRightY }}>
              <div className="divide-y divide-white/[0.06] light:divide-black/[0.07]">
                {CONTACT_ITEMS.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                    initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.28 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex items-center gap-4 py-4 hover:pl-1.5 transition-all duration-400"
                  >
                    <div className="w-px h-7 bg-accent/20 group-hover:bg-accent/60 shrink-0 transition-colors duration-300" />
                    <div className="w-6 h-6 flex items-center justify-center shrink-0">
                      <item.icon className="w-3.5 h-3.5 text-white/25 light:text-[#111]/30 group-hover:text-accent transition-colors duration-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-heading text-[8px] text-white/22 light:text-[#111]/40 uppercase tracking-[0.38em] leading-none mb-1">{item.label}</div>
                      <div className="font-artistic text-base text-white/70 light:text-[#111]/70 group-hover:text-white light:group-hover:text-[#111] transition-colors duration-300 leading-none truncate">{item.value}</div>
                    </div>
                    <ArrowRight className="w-3 h-3 text-white/10 light:text-[#111]/15 group-hover:text-accent/60 group-hover:translate-x-1 transition-all duration-300 shrink-0" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* DIVIDER */}
          <motion.div className="w-full h-px"
            style={{ background: isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.07)" }}
            initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* PLATFORM CARDS */}
          <div className="grid grid-cols-5 gap-3">
            {PLATFORMS.map((p, i) => (
              <motion.a
                key={p.name}
                href={p.href}
                target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.46 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col items-center text-center gap-2.5 rounded-xl px-3 py-4 border border-white/[0.07] light:border-black/[0.08] bg-white/[0.03] light:bg-black/[0.02] backdrop-blur-sm hover:border-white/[0.14] light:hover:border-black/[0.12] hover:bg-white/[0.055] light:hover:bg-black/[0.04] hover:-translate-y-1 transition-all duration-300"
                style={{ boxShadow: isLight ? "0 4px 16px rgba(0,0,0,0.08)" : "0 4px 16px rgba(0,0,0,0.25)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: p.bg, boxShadow: `0 4px 16px ${p.bg}45`, border: p.ring ? "1.5px solid rgba(255,255,255,0.18)" : "none" }}
                >
                  <p.Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-heading text-[11px] font-bold text-white light:text-[#111] tracking-wide mb-0.5">{p.name}</div>
                  <div className="font-sans text-[9px] text-white/32 light:text-[#111]/45 leading-snug">{p.description}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
