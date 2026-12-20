import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import MotionReveal from "@/components/MotionReveal";

export const metadata = {
  title: "Projects — Santhosh Donthu",
  description: "Full-stack platforms, real-time logistics engines, and Generative AI systems built by Santhosh Donthu.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 dot-grid-light">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-16 md:py-24">
        {/* Page Header */}
        <div className="border-l-[12px] border-stone-100 pl-6 md:pl-8 mb-16 md:mb-24">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.86]">
            <span className="block text-stone-100">PROJECT</span>
            <span className="block text-outline-light">ARCHIVES</span>
          </h1>
          <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.26em] text-stone-400 mt-5">
            FULL-STACK // REAL-TIME SYSTEMS // GENERATIVE AI
          </p>
        </div>

        {/* Alternating Full-Width Project Showcases */}
        <div className="space-y-24 md:space-y-32">
          {PROJECTS.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <MotionReveal key={project.id}>
                <article
                  id={project.id}
                  className="scroll-mt-28 group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  {/* Preview Image Block */}
                  <div
                    className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="relative">
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -inset-3 border-2 border-stone-700 transition-transform duration-300 group-hover:rotate-0 ${
                          reversed ? "rotate-[1.5deg]" : "rotate-[-1.5deg]"
                        }`}
                      />
                      <div className="relative aspect-video overflow-hidden border-[8px] border-stone-100 bg-stone-900">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                        />
                        <div className="absolute top-0 left-0 bg-stone-100 text-black px-3 py-1 font-mono-tech text-[10px] font-black uppercase tracking-[0.2em]">
                          {project.code}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div
                    className={`lg:col-span-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <span className="inline-block bg-stone-100 text-black px-2.5 py-1 font-mono-tech text-[10px] font-black uppercase tracking-[0.22em] mb-4">
                      {project.code}
                    </span>

                    <h2 className="text-4xl sm:text-5xl font-black italic uppercase tracking-tighter leading-[0.9] text-stone-100 mb-3">
                      {project.title}
                    </h2>

                    <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.22em] text-red-500 mb-5">
                      CATEGORY: {project.category}
                    </p>

                    <p className="text-sm sm:text-base text-stone-300 leading-relaxed mb-5">
                      {project.description}
                    </p>

                    <ul className="space-y-2 mb-6 border-l-2 border-stone-800 pl-4">
                      {project.highlights.map((h) => (
                        <li key={h} className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                          {h}
                        </li>
                      ))}
                    </ul>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="border border-stone-700 bg-stone-900 px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] text-stone-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-6">
                      Core_Focus // {project.coreFocus}
                    </p>

                    {/* Links */}
                    <div className="flex flex-wrap items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-stone-100 text-black px-5 py-2.5 text-xs font-black uppercase tracking-[0.22em] border-2 border-stone-100 hover:bg-red-700 hover:border-red-700 hover:text-white transition-colors"
                        >
                          LIVE LINK
                          <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border-2 border-stone-600 px-5 py-2.5 text-xs font-black uppercase tracking-[0.22em] text-stone-100 hover:border-stone-100 hover:bg-stone-100 hover:text-black transition-colors"
                        >
                          <Github className="w-4 h-4" strokeWidth={2.2} />
                          GITHUB
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-28 border-[10px] border-stone-100 bg-white text-black dot-grid-subtle p-8 sm:p-12 md:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tighter leading-[0.88]">
            LET&apos;S BUILD
            <br />
            <span className="text-outline-black">SOMETHING COOL.</span>
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 text-sm font-black uppercase tracking-[0.24em] shadow-[10px_10px_0px_#525252] hover:bg-red-800 hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-150 shrink-0 w-fit"
          >
            GET_IN_TOUCH
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
