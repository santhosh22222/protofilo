import React from "react";
import { asset, SITE } from "@/data/portfolio";

interface EditorialFrameProps {
  badge?: string;
  caption?: string;
  aspectClass?: string;
  shadowClass?: string;
}

/**
 * High-contrast monochrome editorial portrait/emblem frame.
 * Swap `src` below with `/images/portrait.jpg` anytime to display a personal photo.
 */
export default function EditorialFrame({
  badge = SITE.fullName,
  caption = "SD // 01 — BENGALURU",
  aspectClass = "aspect-[4/5]",
  shadowClass = "shadow-[14px_14px_0px_0px_rgba(0,0,0,1)]",
}: EditorialFrameProps) {
  return (
    <div className="relative mx-auto w-full max-w-md group">
      {/* Tilted hairline outer frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2.5 border-2 border-black rotate-[-2deg] transition-transform duration-300 group-hover:rotate-0"
      />

      <div
        className={`relative ${aspectClass} w-full overflow-hidden border-[6px] border-black bg-white ${shadowClass}`}
      >
        <img
          src={asset("/images/hero-emblem.jpg")}
          alt={SITE.fullName}
          className="h-full w-full object-cover object-center grayscale contrast-110 transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 dot-grid-dark opacity-30"
        />

        {/* Top-right black label tag */}
        <div className="absolute top-0 right-0 bg-black text-white px-4 py-1.5 font-mono-tech text-[11px] font-bold italic uppercase tracking-[0.2em]">
          {badge}
        </div>

        {/* Bottom-left metadata plate */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-white/95 border-[3px] border-black px-3 py-2">
          <span className="font-mono-tech text-[10px] font-black uppercase tracking-[0.2em] text-black">
            {caption}
          </span>
          <span className="w-2.5 h-2.5 bg-red-600 shrink-0" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
