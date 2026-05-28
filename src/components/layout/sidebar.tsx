"use client";

import { cn } from "@/lib/utils";

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[80px] bg-background border-r border-white/5 flex flex-col items-center py-8 z-50">
      {/* Top Logo */}
      <div className="font-serif font-black text-2xl text-white tracking-widest">
        BP
      </div>

      {/* Center Group - Rotated Texts */}
      <div className="flex-1 flex flex-col justify-center items-center gap-24 relative">
        <div 
          className="flex flex-col items-center gap-12"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          <span className="font-heading text-xs tracking-[0.3em] text-white/50 uppercase whitespace-nowrap">
            Bolingo · Inyenyeri
          </span>
          <span className="font-heading text-sm tracking-[0.2em] text-white font-semibold uppercase whitespace-nowrap">
            Bolingo Paccy
          </span>
        </div>
      </div>

      {/* Bottom Nav Dots */}
      <div className="flex flex-col gap-4 mb-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              i === 0 
                ? "bg-accent-gold shadow-[0_0_8px_rgba(239,159,39,0.5)]" 
                : "bg-white/20 hover:bg-white/40 cursor-pointer"
            )}
          />
        ))}
      </div>
    </aside>
  );
}
