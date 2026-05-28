"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export function ThumbnailNavigator() {
  return (
    <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none overflow-hidden">
      <div 
        className="font-artistic text-white/30 tracking-[0.4em] drop-shadow-md mix-blend-overlay text-xs sm:text-sm md:text-base"
        style={{
          writingMode: "vertical-rl",
          textOrientation: "mixed"
        }}
      >
        INKESHAGITARAMO
      </div>
    </div>
  );
}

export function SlideControls() {
  return (
    <div className="absolute bottom-12 right-4 md:right-6 lg:right-8 flex items-center gap-6 z-20 font-heading text-xs tracking-[0.2em] text-white/70 pointer-events-auto">
      <span>03 / 03</span>
      <div className="flex gap-4">
        <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all">
          <ChevronLeft className="w-4 h-4 text-white" />
        </button>
        <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all">
          <ChevronRight className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}
