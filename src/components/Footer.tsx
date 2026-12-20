import React from "react";
import { Github, Linkedin, Zap, Download, ArrowUpRight } from "lucide-react";
import { asset, SITE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative bg-white text-black pt-20 md:pt-24 pb-10 overflow-hidden border-t-[12px] border-black dot-grid-subtle">
      {/* Subtle monochrome ink splash watermark */}
      <img
        src={asset("/images/splash.jpg")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-10 -right-10 w-80 md:w-[460px] opacity-15 mix-blend-multiply rotate-12"
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Identity */}
          <div className="lg:col-span-7 min-w-0">
            <span className="inline-block bg-black text-white px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.28em] mb-6">
              CONTACT // COLLABORATION
            </span>
            <h2 className="text-[clamp(3.2rem,8.2vw,6.8rem)] font-semibold italic leading-[0.86] tracking-tighter text-black uppercase">
              <span className="block">{SITE.firstName}</span>
              <span className="block">{SITE.lastName}</span>
            </h2>
            <div className="mt-5 h-3.5 md:h-4 w-48 sm:w-80 bg-black skew-x-[-20deg]" />
          </div>

          {/* Right Meta + Links */}
          <div className="lg:col-span-5 border-b-[6px] border-black pb-6 min-w-0">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.22em] text-black/60 mb-3">
              <Zap className="w-3.5 h-3.5 text-black shrink-0" strokeWidth={2.5} />
              <span>{SITE.tagline}</span>
            </div>
            <p className="text-sm md:text-base font-bold uppercase tracking-wide text-black/75 leading-relaxed mb-6">
              {SITE.footerSummary}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 border-[3px] border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-200"
              >
                <Github className="w-5 h-5" strokeWidth={2.2} />
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 border-[3px] border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" strokeWidth={2.2} />
              </a>
              <a
                href={SITE.ventureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 border-[3px] border-black bg-white inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors duration-200"
              >
                TENLLY.IN
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Inquiries + Resume Action Row */}
        <div className="mt-12 pt-8 border-t-2 border-black/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.28em] text-black/50 mb-1.5">
              INQUIRIES
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-black hover:text-red-600 transition-colors break-all"
            >
              {SITE.email}
            </a>
          </div>

          <a
            href={SITE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-black text-white px-8 py-4 text-sm font-black italic uppercase tracking-[0.22em] border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(220,38,38,0.85)] hover:bg-red-700 hover:border-red-700 hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-150 shrink-0"
          >
            VIEW RESUME
            <Download className="w-4 h-4" strokeWidth={2.5} />
          </a>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 pt-5 border-t border-black/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.24em] text-black/50">
          <span>BENGALURU // INDIA</span>
          <span>© 2026 {SITE.fullName}</span>
        </div>
      </div>
    </footer>
  );
}
