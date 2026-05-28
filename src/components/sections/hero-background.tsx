"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const BACKGROUND_IMAGES = [
  "https://picsum.photos/seed/inkesh1/1920/1080",
  "https://picsum.photos/seed/inkesh2/1920/1080",
  "https://picsum.photos/seed/inkesh3/1920/1080",
];

export function HeroBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 z-0 bg-black">
      {BACKGROUND_IMAGES.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`Background ${index + 1}`}
          fill
          sizes="100vw"
          priority={index === 0} // Only prioritize the first image for LCP
          className={cn(
            "object-cover object-[70%_20%] transition-opacity duration-1000 ease-in-out",
            index === currentIndex ? "opacity-60 z-0" : "opacity-0 -z-10"
          )}
        />
      ))}
      
      {/* Dark Cinematic Overlays */}
      <div className="absolute inset-0 bg-linear-to-r from-black via-black/60 to-transparent z-10" />
      <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/40 z-10" />
    </div>
  );
}
