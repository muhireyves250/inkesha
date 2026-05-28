"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress 0 → 100 over 2.4s
    const start = performance.now();
    const duration = 2400;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    const t = setTimeout(() => setVisible(false), 2900);
    return () => clearTimeout(t);
  }, []);

  // SVG ring math
  const r = 64;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#060606] select-none"
        >
          {/* Grain */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "160px" }}
          />

          {/* Deep ambient glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(93,202,165,0.09) 0%, transparent 60%)" }}
          />

          {/* Logo + progress ring */}
          <div className="relative flex items-center justify-center mb-10">

            {/* Outer static ring track */}
            <svg
              width="168" height="168"
              className="absolute"
              style={{ transform: "rotate(-90deg)" }}
            >
              <circle
                cx="84" cy="84" r={r}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1.5"
              />
              {/* Animated progress arc */}
              <motion.circle
                cx="84" cy="84" r={r}
                fill="none"
                stroke="rgba(93,202,165,0.75)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: "stroke-dashoffset 0.04s linear" }}
              />
              {/* Glowing dot at arc tip */}
              {progress > 2 && progress < 100 && (
                <circle
                  cx={84 + r * Math.cos((progress / 100) * 2 * Math.PI - Math.PI / 2)}
                  cy={84 + r * Math.sin((progress / 100) * 2 * Math.PI - Math.PI / 2)}
                  r="3"
                  fill="rgba(93,202,165,1)"
                  style={{ filter: "drop-shadow(0 0 6px rgba(93,202,165,0.9))" }}
                />
              )}
            </svg>

            {/* Spinning logo */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              className="relative w-20 h-20 flex items-center justify-center"
              style={{ transformOrigin: "50% 50%" }}
            >
              <Image
                src="/logo.png"
                alt="Inkeshagitaramo"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </div>

          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-2.5"
          >
            <span className="font-artistic text-white/90 text-[1.15rem] tracking-widest leading-none">
              Inkeshagitaramo
            </span>
            <div className="flex items-center gap-3">
              <div className="w-8 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(93,202,165,0.5))" }} />
              <span className="font-heading text-[7px] text-accent/55 uppercase tracking-[0.55em]">
                Live Music · Dance · Culture
              </span>
              <div className="w-8 h-px" style={{ background: "linear-gradient(90deg, rgba(93,202,165,0.5), transparent)" }} />
            </div>
          </motion.div>

          {/* Progress number */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute bottom-10 font-heading text-[10px] text-white/18 tracking-[0.35em]"
          >
            {String(progress).padStart(3, "0")} %
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
