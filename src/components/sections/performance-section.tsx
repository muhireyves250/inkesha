"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Pause, Volume2, VolumeX, Wifi, Battery, Maximize2 } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/components/layout/theme-provider";

const VIDEOS = [
  {
    id: 0,
    title: "Live Music",
    subtitle: "Stage Performance",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=400&h=280&auto=format&fit=crop",
    src: "https://videos.pexels.com/video-files/3024168/3024168-hd_1920_1080_30fps.mp4",
    duration: "2:14",
  },
  {
    id: 1,
    title: "Traditional Dance",
    subtitle: "Cultural Showcase",
    thumbnail: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?q=80&w=400&h=280&auto=format&fit=crop",
    src: "https://videos.pexels.com/video-files/3024168/3024168-hd_1920_1080_30fps.mp4",
    duration: "3:41",
  },
  {
    id: 2,
    title: "Drumming Circle",
    subtitle: "Rhythm & Energy",
    thumbnail: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400&h=280&auto=format&fit=crop",
    src: "https://videos.pexels.com/video-files/3024168/3024168-hd_1920_1080_30fps.mp4",
    duration: "1:58",
  },
  {
    id: 3,
    title: "Crowd Energy",
    subtitle: "Live Atmosphere",
    thumbnail: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=400&h=280&auto=format&fit=crop",
    src: "https://videos.pexels.com/video-files/3024168/3024168-hd_1920_1080_30fps.mp4",
    duration: "4:02",
  },
];

export function PerformanceSection() {
  const sectionRef    = useRef<HTMLElement>(null);
  const phoneVideoRef = useRef<HTMLVideoElement>(null);
  const isToggling    = useRef(false);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const edgeFade = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0.9, 0, 0, 0.9]);

  const [activeId,      setActiveId]      = useState(0);
  const [isPlaying,     setIsPlaying]     = useState(true);
  const [isMuted,       setIsMuted]       = useState(true);
  const [showControls,  setShowControls]  = useState(false);


  /* When selected card changes, swap video source and auto-play */
  useEffect(() => {
    const v = phoneVideoRef.current;
    if (!v) return;
    const src = VIDEOS[activeId].src;
    v.src = src;
    v.load();
    v.muted = isMuted;
    v.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, [activeId]);

  const togglePlay = async () => {
    if (isToggling.current) return;
    const v = phoneVideoRef.current;
    if (!v) return;
    isToggling.current = true;
    try {
      if (v.paused) { await v.play(); setIsPlaying(true); }
      else          { v.pause();      setIsPlaying(false); }
    } catch { setIsPlaying(!v.paused); }
    finally  { isToggling.current = false; }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = phoneVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const { theme } = useTheme();
  const isLight   = theme === "light";

  const activeVideo = VIDEOS[activeId];

  return (
    <section
      ref={sectionRef}
      id="performance"
      className="relative w-full h-screen min-h-[700px] bg-[#0a0a0a] light:bg-[#F8F6F2] overflow-hidden"
    >
      {/* ── BACKGROUND VIDEO ── */}
      <div className="absolute inset-0 z-0">
        <video autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1920&auto=format&fit=crop"
          className="w-full h-full object-cover"
        >
          <source src="https://videos.pexels.com/video-files/3024168/3024168-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
      </div>

      {/* ── CINEMATIC OVERLAYS ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/50 to-transparent" />
        <motion.div className="absolute inset-0 bg-[#0a0a0a] light:bg-[#F8F6F2]" style={{ opacity: edgeFade }} />
      </div>

      <div
        className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b to-transparent z-10 pointer-events-none"
        style={{ backgroundImage: `linear-gradient(to bottom, ${isLight ? "#F8F6F2" : "#0a0a0a"}, transparent)` }}
      />


      {/* ── PHONE MOCKUP ── */}
      <div className="absolute inset-0 z-30 hidden lg:flex items-center pointer-events-none">
        <div className="max-w-[1440px] mx-auto w-full px-4 md:px-6 lg:px-8 pr-24 md:pr-36 lg:pr-52 flex justify-end">
          <motion.div
            className="pointer-events-auto"
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute -inset-10 pointer-events-none" style={{
              background: "radial-gradient(ellipse at center, rgba(93,202,165,0.10) 0%, transparent 65%)",
              filter: "blur(24px)",
            }} />

            <div
              className="relative bg-[#0d0d0d] overflow-hidden cursor-pointer select-none"
              style={{
                width: "300px", height: "636px", borderRadius: "3.5rem",
                border: "1.5px solid rgba(255,255,255,0.13)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04), 0 40px 120px rgba(0,0,0,0.9), 0 0 80px rgba(93,202,165,0.10)",
              }}
              onClick={togglePlay}
              onMouseEnter={() => setShowControls(true)}
              onMouseLeave={() => setShowControls(false)}
            >
              {/* Status bar */}
              <div className="absolute top-0 left-0 right-0 h-12 z-30 flex items-center justify-between px-6 pt-3 pointer-events-none">
                <span className="font-heading text-[10px] text-white/70 font-semibold tracking-wide">9:41</span>
                <div className="flex items-center gap-1.5">
                  <Wifi className="w-3 h-3 text-white/50" />
                  <Battery className="w-3.5 h-3.5 text-white/50" />
                </div>
              </div>
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-black rounded-full pointer-events-none" style={{ width: "110px", height: "32px" }} />

              {/* Video */}
              <video
                ref={phoneVideoRef}
                autoPlay muted loop playsInline
                poster={activeVideo.thumbnail}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "65% center" }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src={activeVideo.src} type="video/mp4" />
              </video>

              <div className="absolute inset-0 z-10 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
                <AnimatePresence>
                  {!isPlaying && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/45" />
                  )}
                </AnimatePresence>
              </div>

              {/* LIVE badge */}
              <div className="absolute top-16 left-4 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />
                <span className="font-heading text-[9px] text-white font-bold tracking-widest uppercase">Live</span>
              </div>

              {/* Centre play/pause */}
              <AnimatePresence>
                {(showControls || !isPlaying) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.75 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.75 }}
                    transition={{ duration: 0.18 }}
                    className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
                  >
                    <div className="w-16 h-16 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-xl">
                      {isPlaying
                        ? <Pause className="w-6 h-6 text-white fill-white" />
                        : <Play  className="w-6 h-6 text-white fill-white ml-0.5" />
                      }
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom HUD */}
              <div className="absolute bottom-0 left-0 right-0 z-20 px-6 pb-10">
                <div className="mb-4">
                  <div className="font-heading text-[11px] text-accent/80 uppercase tracking-[0.28em] mb-1">Inkeshagitaramo</div>
                  <div className="font-serif text-lg text-white font-black leading-tight">{activeVideo.title}</div>
                </div>
                <div className="mb-4">
                  <div className="w-full h-[3px] bg-white/15 rounded-full overflow-hidden">
                    <motion.div key={activeId} className="h-full bg-accent rounded-full"
                      initial={{ width: "0%" }} animate={{ width: "62%" }}
                      transition={{ duration: 3, ease: "easeOut" }}
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="font-heading text-[10px] text-white/40">1:18</span>
                    <span className="font-heading text-[10px] text-white/25">{activeVideo.duration}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between" onClick={e => e.stopPropagation()}>
                  <button onClick={toggleMute} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                    {isMuted ? <VolumeX className="w-4 h-4 text-white/70" /> : <Volume2 className="w-4 h-4 text-white" />}
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                    <Maximize2 className="w-4 h-4 text-white/70" />
                  </button>
                </div>
              </div>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 w-24 h-[3px] bg-white/25 rounded-full pointer-events-none" />
            </div>

            {/* Hardware buttons */}
            <div className="absolute right-0 top-28 w-[3px] h-14 bg-white/10 rounded-l-sm translate-x-[1.5px]" />
            <div className="absolute left-0 top-24 w-[3px] h-8  bg-white/10 rounded-r-sm -translate-x-[1.5px]" />
            <div className="absolute left-0 top-36 w-[3px] h-8  bg-white/10 rounded-r-sm -translate-x-[1.5px]" />
            <div className="absolute left-0 top-48 w-[3px] h-12 bg-white/10 rounded-r-sm -translate-x-[1.5px]" />
          </motion.div>
        </div>
      </div>

      {/* ── LEFT CONTENT ── */}
      <div className="absolute inset-0 z-20 flex flex-col justify-center pt-8 pb-8">
        <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-16 xl:px-36">
          <div className="max-w-xl lg:max-w-2xl">

            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-accent shrink-0" />
              <span className="font-heading text-accent text-[10px] sm:text-xs font-bold tracking-[0.35em] uppercase">
                Live Performance
              </span>
            </motion.div>

            {/* 2×2 Video Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
              {VIDEOS.map((video, i) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveId(video.id)}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group"
                  style={{
                    border: activeId === video.id
                      ? "1.5px solid rgba(93,202,165,0.7)"
                      : `1.5px solid ${isLight ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.08)"}`,
                    boxShadow: activeId === video.id
                      ? "0 0 20px rgba(93,202,165,0.15)"
                      : "none",
                  }}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-300" />

                    {/* Active indicator */}
                    {activeId === video.id && (
                      <div className="absolute inset-0 bg-accent/10" />
                    )}

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                        activeId === video.id
                          ? "bg-accent shadow-[0_0_20px_rgba(93,202,165,0.5)]"
                          : "bg-black/50 backdrop-blur-sm border border-white/20 group-hover:bg-white/20"
                      }`}>
                        {activeId === video.id && isPlaying
                          ? <Pause className="w-3.5 h-3.5 text-black fill-black" />
                          : <Play  className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                        }
                      </div>
                    </div>

                    {/* Duration badge */}
                    <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm rounded px-1.5 py-0.5">
                      <span className="font-heading text-[9px] text-white/80 font-semibold">{video.duration}</span>
                    </div>
                  </div>

                  {/* Card info */}
                  <div className="px-3 py-2.5 bg-black/60 backdrop-blur-sm">
                    <div className="font-serif text-sm text-white font-bold leading-tight truncate">{video.title}</div>
                    <div className="font-heading text-[9px] text-white/40 uppercase tracking-widest mt-0.5">{video.subtitle}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <button className="group flex items-center gap-2.5 bg-accent text-black font-heading text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] px-6 sm:px-7 py-3.5 rounded-full transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(93,202,165,0.5)]">
                Book Performance
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button
                className="group flex items-center gap-2.5 font-heading text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] px-6 sm:px-7 py-3.5 rounded-full backdrop-blur-sm transition-all duration-300"
                style={{
                  border: isLight ? "1.5px solid rgba(17,17,17,0.55)" : "1.5px solid rgba(255,255,255,0.6)",
                  color:  isLight ? "#111111" : "rgba(255,255,255,1)",
                  background: isLight ? "rgba(17,17,17,0.06)" : "transparent",
                }}
              >
                <Play className="w-3 h-3 fill-current group-hover:scale-110 transition-transform duration-300" />
                Watch Showreel
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
