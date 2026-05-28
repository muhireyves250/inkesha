"use client";


export function PricingCards() {
  return (
    <div className="flex flex-col items-center sm:flex-row sm:items-stretch gap-4 sm:gap-6 relative z-20 mt-8 sm:mt-12">
      
      {/* Silver Card */}
      <div className="snap-center shrink-0 w-[85vw] sm:w-[280px] glass-card relative rounded-3xl p-6 sm:p-8 border border-accent/60 hover:border-accent bg-black/60 shadow-lg shadow-accent/10 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-2 transition-all duration-300 cursor-pointer group flex flex-col justify-between">
        <div className="font-artistic tracking-wide text-xl sm:text-2xl leading-[1.1] text-white/70 mb-3 mt-1 drop-shadow-md">
          Book Our Music Band
        </div>
        <div className="text-white/70 text-sm mb-8 leading-relaxed pr-4">
          Create Unforgettable Memories
        </div>
        <button className="group/btn mt-auto w-full py-3.5 px-4 rounded-full border border-white/10 bg-white/5 hover:bg-accent hover:border-accent text-white/80 hover:text-black font-heading text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 backdrop-blur-md">
          BOOK NOW <span className="group-hover/btn:translate-x-1 transition-transform duration-300">&rarr;</span>
        </button>
      </div>

      {/* Traditional Dance Card */}
      <div className="hidden sm:flex snap-center shrink-0 w-[85vw] sm:w-[280px] glass-card relative rounded-3xl p-6 sm:p-8 border border-accent/60 hover:border-accent bg-black/60 shadow-lg shadow-accent/10 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-2 transition-all duration-300 cursor-pointer group flex flex-col justify-between">
        <div className="font-artistic tracking-wide text-xl sm:text-2xl leading-[1.1] text-white/70 mb-3 mt-2 drop-shadow-md">
          Traditional Dance
        </div>
        <div className="text-white/70 text-xs sm:text-sm mb-8 leading-relaxed">
          Experience the Beauty of Rwandan Culture.
        </div>
        <button className="group/btn mt-auto w-full py-3.5 px-4 rounded-full border border-white/10 bg-white/5 hover:bg-accent hover:border-accent text-white/80 hover:text-black font-heading text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 backdrop-blur-md">
          BOOK NOW <span className="group-hover/btn:translate-x-1 transition-transform duration-300">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
