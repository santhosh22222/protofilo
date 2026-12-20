import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileText, Search, Shield, Zap } from "lucide-react";
import { asset, COMMITMENTS, PROJECTS, SITE } from "@/data/portfolio";
import TechStackSection from "@/components/TechStackSection";
import MotionReveal from "@/components/MotionReveal";

function CommitmentIcon({ icon }: { icon: "search" | "zap" | "shield" }) {
  const cls = "w-6 h-6 text-stone-400 group-hover:text-stone-100 transition-colors";
  if (icon === "search") return <Search className={cls} strokeWidth={1.75} />;
  if (icon === "zap") return <Zap className={cls} strokeWidth={1.75} />;
  return <Shield className={cls} strokeWidth={1.75} />;
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* 1. HERO SECTION — Framed White Brutalist Card */}
      <section className="bg-stone-950 p-2 sm:p-3">
        <div className="relative min-h-[82vh] bg-white text-black border-[7px] border-black dot-grid-subtle overflow-hidden flex items-center">
          {/* Background monochrome ink splash */}
          <img
            src={asset("/images/splash.jpg")}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-0 right-0 w-[68%] md:w-[54%] max-w-[780px] opacity-25 mix-blend-multiply"
          />

          {/* Bottom-left vertical indicator */}
          <a
            href="#about"
            className="hidden lg:flex flex-col items-center gap-3 absolute left-5 bottom-8 z-20 group"
          >
            <span className="vertical-label font-mono-tech text-[10px] font-bold uppercase tracking-[0.35em] text-black/50 group-hover:text-black transition-colors">
              Explore Work
            </span>
            <span className="w-[2px] h-16 bg-gradient-to-b from-black to-transparent" />
          </a>

          <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Typographic Hero */}
            <div className="lg:col-span-7 min-w-0 relative">
              <h1 className="text-[clamp(3.3rem,9.2vw,8.5rem)] font-semibold italic leading-[0.84] tracking-tighter text-black uppercase mb-6">
                <span className="block">{SITE.firstName}</span>
                <span className="block">{SITE.lastName}</span>
              </h1>

              {/* Tilted black role pill */}
              <div className="inline-block bg-black text-white px-5 py-2.5 text-base sm:text-lg md:text-xl font-bold uppercase tracking-wide rotate-[-1deg] mb-6 shadow-[5px_5px_0px_0px_rgba(220,38,38,0.85)]">
                {SITE.role}
              </div>

              <p className="text-sm sm:text-base md:text-lg text-black/65 font-medium leading-relaxed max-w-xl mb-7">
                {SITE.heroBio}
              </p>

              {/* 4 Bordered Capability Chips */}
              <div className="flex flex-wrap gap-3 max-w-xl mb-7">
                {SITE.heroChips.map((chip) => (
                  <span
                    key={chip}
                    className="border-[2.5px] border-black bg-white/95 px-4 py-2 text-[11px] sm:text-xs font-black uppercase tracking-[0.16em] text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.25em] text-black/45">
                {SITE.locationTag}
              </p>
            </div>

            {/* Right Monochrome Editorial Illustration */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end mix-blend-multiply">
              <div className="relative w-72 sm:w-96 lg:w-full max-w-[470px] animate-float-slow">
                <img
                  src={asset("/images/hero-emblem.jpg")}
                  alt="Monochrome engineering monolith illustration"
                  className="w-full h-auto object-contain contrast-110 brightness-105 select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT / CAPABILITIES SECTION — Dark Stone-950 */}
      <section id="about" className="bg-stone-950 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-6 border-y border-stone-800 py-16 md:py-20">
          <MotionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column */}
            <div className="lg:col-span-4 group">
              <div className="border-l-[12px] border-stone-100 pl-6">
                <h2 className="text-5xl sm:text-6xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.88]">
                  <span className="block text-stone-100">ABOUT</span>
                  <span className="block outline-fill-light">ME</span>
                </h2>
                <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.22em] text-stone-400 mt-4 leading-relaxed">
                  Full-Stack · Mobile · Generative AI
                </p>
              </div>
              <div className="mt-6 h-[8px] w-48 sm:w-64 bg-stone-100 skew-x-[-20deg]" />
            </div>

            {/* Right Column */}
            <div className="lg:col-span-8">
              <p className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-[1.15] text-stone-400 mb-10">
                BUILDING PRODUCTS THAT{" "}
                <span className="relative inline-block group/sweep cursor-default text-stone-100 px-1.5 py-0.5">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-stone-100 origin-left scale-x-0 group-hover/sweep:scale-x-100 transition-transform duration-300"
                  />
                  <span className="relative z-10 group-hover/sweep:text-stone-950 transition-colors duration-300">
                    SCALE, PERFORM, DELIVER.
                  </span>
                </span>
              </p>

              {/* 2-Column Capabilities Sub-Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t-[4px] border-stone-800 pt-8 mb-10">
                <div>
                  <h3 className="text-xl font-black italic uppercase tracking-tight text-stone-100 mb-2">
                    01. FULL-STACK &amp; MOBILE{" "}
                    <span className="font-mono-tech not-italic text-[10px] font-bold tracking-[0.18em] text-stone-500">
                      // DJANGO &amp; FLUTTER
                    </span>
                  </h3>
                  <p className="text-sm text-stone-400 leading-relaxed">
                    Building end-to-end production platforms with{" "}
                    <strong className="text-stone-100 italic">
                      Django, PostgreSQL, Next.js, and Flutter
                    </strong>
                    . From atomic row-level locking and live WebSocket tracking to Google Play &amp;
                    App Store releases.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-black italic uppercase tracking-tight text-stone-100 mb-2">
                    02. GENERATIVE AI{" "}
                    <span className="font-mono-tech not-italic text-[10px] font-bold tracking-[0.18em] text-stone-500">
                      // LLMS &amp; STREAMING
                    </span>
                  </h3>
                  <p className="text-sm text-stone-400 leading-relaxed">
                    Shipping streaming AI applications powered by{" "}
                    <strong className="text-stone-100 italic">
                      Groq LLMs, Python, MongoDB, and React
                    </strong>
                    . Hardened with Google OAuth, JWT authentication, token tracking, and clean
                    cloud deployments.
                  </p>
                </div>
              </div>

              {/* Status Footer Strip */}
              <div className="border border-stone-800 px-4 py-3 flex items-center gap-3 font-mono-tech text-[10px] font-bold uppercase tracking-[0.26em] text-stone-400">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 shrink-0 animate-pulse" />
                <span>CO-FOUNDER &amp; CTO · FULL-STACK &amp; GENAI ENGINEER // BENGALURU, INDIA</span>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3. ACTIVE PROJECTS SHOWCASE — Dark Canvas with White Brutalist Cards */}
      <section className="bg-stone-950 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          {/* Thin top progress/accent strip */}
          <div className="w-full h-1 bg-stone-800 mb-8 overflow-hidden">
            <div className="h-full w-1/3 bg-red-600/80" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="border-l-[12px] border-stone-100 pl-6">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tighter leading-[0.9]">
                <span className="text-stone-100">ACTIVE </span>
                <span className="text-outline-light">PROJECTS</span>
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.24em] text-stone-500">
                Access_System_Logs // V.02
              </span>
              <Link
                href="/projects"
                className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] border border-stone-700 px-3 py-1.5 text-stone-200 hover:bg-stone-100 hover:text-black transition-colors"
              >
                VIEW ALL →
              </Link>
            </div>
          </div>

          {/* 3-Column Brutalist Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {PROJECTS.map((project, index) => (
              <MotionReveal key={project.id} delay={index * 0.05} className="h-full">
                <Link
                  href={`/projects#${project.id}`}
                  className="group flex flex-col h-full border-[4px] border-black bg-white text-black p-5 sm:p-6 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.16)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-150"
                >
                  {/* Preview Image Frame */}
                  <div className="relative aspect-video bg-stone-900 border-[3px] border-black overflow-hidden mb-5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 dot-grid-subtle opacity-25"
                    />
                    {/* Top-right skewed corner notch */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-6 -right-6 w-12 h-12 bg-black rotate-45"
                    />
                  </div>

                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-none group-hover:italic group-hover:underline group-hover:decoration-red-600 group-hover:decoration-[3px] group-hover:underline-offset-4 transition-all">
                      {project.title}
                    </h3>
                    <ExternalLink
                      className="w-5 h-5 shrink-0 text-black group-hover:rotate-12 group-hover:text-red-600 transition-all"
                      strokeWidth={2.2}
                    />
                  </div>

                  {/* Description with left vertical bar */}
                  <p className="border-l-[3px] border-black/30 pl-3 text-sm text-black/65 leading-relaxed mb-5 line-clamp-2">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="bg-black text-white px-2.5 py-1 font-mono-tech text-[9px] font-bold uppercase tracking-[0.14em]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECH STACK SECTION — Light White Interactive Tabs */}
      <TechStackSection />

      {/* 5. CORE COMMITMENTS & CTA — Dark Stone-950 */}
      <section className="bg-stone-950 text-stone-100 py-24 md:py-28 dot-grid-light">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <div className="flex items-center gap-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.26em] text-stone-500 mb-4">
            <FileText className="w-3.5 h-3.5" strokeWidth={2} />
            <span>{SITE.ventureName.toUpperCase()} // TECHNICAL_STANDARDS // 2026</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] mb-12">
            <span className="text-stone-100">CORE </span>
            <span className="text-outline-light">COMMITMENTS</span>
          </h2>

          {/* 3-Column Bordered Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-stone-800 border-2 border-stone-800">
            {COMMITMENTS.map((item) => (
              <div
                key={item.code}
                className="group bg-stone-950 p-7 sm:p-8 flex flex-col justify-between transition-colors hover:bg-stone-900/70"
              >
                <div>
                  <div className="mb-6">
                    <CommitmentIcon icon={item.icon} />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-stone-100 leading-[1.05] mb-7">
                    {item.title}
                  </h3>

                  {/* Standard */}
                  <div className="border-l-2 border-stone-700 pl-4 mb-6">
                    <p className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.24em] text-stone-500 mb-2">
                      OPERATING_STANDARD
                    </p>
                    <p className="text-sm text-stone-400 leading-relaxed">{item.standard}</p>
                  </div>

                  {/* Outcome */}
                  <div className="border-l-2 border-stone-100/25 group-hover:border-red-600 pl-4 mb-8 transition-colors">
                    <p className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.24em] text-stone-500 mb-2">
                      DELIVERED_OUTCOME
                    </p>
                    <p className="text-sm sm:text-base font-bold italic uppercase tracking-wide text-stone-100 leading-snug">
                      {item.outcome}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono-tech text-[10px] font-bold uppercase tracking-[0.22em] text-stone-600 pt-4 border-t border-stone-900">
                  <span>{item.code}</span>
                  <span className="w-6 h-px bg-stone-700 group-hover:bg-red-600 transition-colors" />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Row */}
          <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-stone-400 max-w-md leading-relaxed">
              Every system shipped under Tenlly and client AI engagements is engineered to stay
              resilient, auditable, and fast under real users.
            </p>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-5 w-fit"
            >
              <div className="text-right">
                <span className="block font-mono-tech text-[10px] font-bold uppercase tracking-[0.26em] text-stone-500 mb-1">
                  ESTABLISH_LINK
                </span>
                <span className="block text-4xl sm:text-5xl font-black italic uppercase tracking-tighter text-stone-100 group-hover:text-red-600 transition-colors">
                  CONNECT
                </span>
              </div>
              <span className="w-16 h-16 border-2 border-stone-100 flex items-center justify-center text-stone-100 group-hover:bg-red-700 group-hover:border-red-700 transition-colors">
                <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
