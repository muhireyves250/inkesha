"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PricingCards } from "@/components/sections/pricing-cards";
import { ThumbnailNavigator } from "@/components/navigation/thumbnail-navigator";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const SLIDES = [
  {
    label: "Music Band",
    title1: "INKESHAGITARAMO",
    title2: "IS HERE",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1920&auto=format&fit=crop"
  },
  {
    label: "Live Performances",
    title1: "ULTIMATE",
    title2: "ENERGY",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1920&auto=format&fit=crop"
  },
  {
    label: "Cultural Excellence",
    title1: "TRADITIONAL",
    title2: "ALIVE",
    image: "https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?q=80&w=1920&auto=format&fit=crop"
  }
];

export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 10000); // Change slide every 10 seconds

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0]);
  const heroY       = useTransform(scrollY, [0, 420], [0, -80]);
  const heroBlur    = useTransform(scrollY, [0, 420], [0, 8]);

  return (
    <>
      {/* Animated Background Media */}
      <div className="absolute inset-0 z-0 bg-black">
        {SLIDES.map((slide, index) => (
          <Image
            key={slide.image}
            src={slide.image}
            alt={`Background ${index + 1}`}
            fill
            sizes="100vw"
            priority={index === 0}
            className={cn(
              "object-cover object-[70%_20%] transition-all duration-2500 ease-[cubic-bezier(0.25,1,0.5,1)]",
              index === currentIndex 
                ? "opacity-60 scale-100 z-0" 
                : "opacity-0 scale-105 -z-10"
            )}
          />
        ))}
        {/* Dark Cinematic Overlays */}
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/40 z-10" />
      </div>

      {/* Content Container */}
      <motion.div
        className="relative z-20 w-full h-dvh flex flex-col justify-center pt-20 pb-24 md:justify-end md:pb-[15vh]"
        style={{ opacity: heroOpacity, y: heroY, filter: useTransform(heroBlur, (v) => `blur(${v}px)`) }}
      >
        <div className="max-w-[1440px] mx-auto w-full px-4 md:px-6 lg:px-8">
          
          {/* Hero Content */}
          <div className="max-w-5xl mt-8 md:mt-16 text-center sm:text-left">
            {/* Label */}
            <div className="flex items-center justify-center sm:justify-start gap-4 mb-6">
              <div className="w-12 h-px bg-accent" />
              <div className="grid [grid-template-areas:'stack'] overflow-hidden" style={{ perspective: "1000px" }}>
                <AnimatePresence>
                  <motion.div 
                    key={`label-${currentIndex}`}
                    initial={{ x: 20, opacity: 0, filter: "blur(4px)" }}
                    animate={{ x: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
                    exit={{ x: -20, opacity: 0, filter: "blur(4px)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
                    className="[grid-area:stack] font-heading text-accent text-xs font-bold tracking-[0.3em] uppercase origin-left"
                  >
                    {SLIDES[currentIndex].label}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Main Headings */}
            <div className="font-serif leading-[0.85] text-white tracking-tight drop-shadow-2xl" style={{ perspective: "1000px" }}>
              <div className="grid [grid-template-areas:'stack'] overflow-hidden pb-2 -mb-2">
                <AnimatePresence>
                  <motion.div 
                    key={`title1-${currentIndex}`}
                    initial={{ y: "100%", opacity: 0, rotateX: -45, filter: "blur(8px)", scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0, filter: "blur(0px)", scale: 1, transition: { delay: 0.05, duration: 1.2, ease: [0.16, 1, 0.3, 1] } }}
                    exit={{ y: "-100%", opacity: 0, rotateX: 45, filter: "blur(8px)", scale: 1.05, transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] } }}
                    className="[grid-area:stack] text-[1rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-artistic text-white/70 origin-bottom"
                  >
                    {SLIDES[currentIndex].title1}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="grid [grid-template-areas:'stack'] overflow-hidden pt-2 -mt-2 pb-6 -mb-6">
                <AnimatePresence>
                  <motion.div 
                    key={`title2-${currentIndex}`}
                    initial={{ y: "100%", opacity: 0, rotateX: -45, filter: "blur(8px)", scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0, filter: "blur(0px)", scale: 1, transition: { delay: 0.15, duration: 1.2, ease: [0.16, 1, 0.3, 1] } }}
                    exit={{ y: "-100%", opacity: 0, rotateX: 45, filter: "blur(8px)", scale: 1.05, transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] } }}
                    className="[grid-area:stack] text-[3rem] min-[400px]:text-[3.8rem] sm:text-[7rem] md:text-[9rem] lg:text-[10rem] leading-[0.8] sm:leading-[0.75] tracking-tighter font-artistic text-accent mt-2 sm:mt-6 md:mt-8 origin-bottom"
                  >
                    {SLIDES[currentIndex].title2}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Pricing / Booking Action */}
            <PricingCards />
          </div>
        </div>
      </motion.div>

      {/* Right Side Controls Wrapper */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="max-w-[1440px] mx-auto w-full h-full relative px-4 md:px-6 lg:px-8">
          <div className="hidden md:block">
            <ThumbnailNavigator />
          </div>
          
          <div className="absolute bottom-6 left-0 right-0 flex flex-col justify-center items-center md:flex-row md:left-auto md:justify-end md:bottom-12 md:right-6 lg:right-8 gap-4 sm:gap-6 z-20 pointer-events-auto">
            <div className="flex items-center gap-4 sm:gap-6">
              
              {/* Animated Progress Bar */}
              <div className="w-32 h-px bg-white/20 relative overflow-hidden hidden min-[400px]:block">
                <motion.div
                  key={`progress-${currentIndex}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 10, ease: "linear" }}
                  className="absolute inset-y-0 left-0 bg-accent shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                />
              </div>

              <span className="font-heading text-[10px] sm:text-xs tracking-[0.2em] text-white/70">
                {String(currentIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <button 
                onClick={prevSlide}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <button 
                onClick={nextSlide}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
