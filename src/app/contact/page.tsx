"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Phone } from "lucide-react";
import { SITE } from "@/data/portfolio";
import EditorialFrame from "@/components/EditorialFrame";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black dot-grid-subtle py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Frame */}
          <div className="lg:col-span-5">
            <EditorialFrame
              badge={SITE.fullName}
              caption="OPEN FOR ROLES & COLLAB"
              aspectClass="aspect-[4/5]"
              shadowClass="shadow-[15px_15px_0px_0px_rgba(0,0,0,1)]"
            />
          </div>

          {/* Right Contact Content */}
          <div className="lg:col-span-7">
            <span className="inline-block bg-black text-white px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.28em] mb-5">
              CONTACT // COLLABORATION
            </span>

            <h1 className="text-[clamp(3.6rem,9vw,6.8rem)] font-semibold italic leading-[0.84] tracking-tighter uppercase mb-5">
              <span className="text-black">CON</span>
              <span className="text-outline-black">TACT</span>
            </h1>

            <div className="h-[5px] w-full bg-black mb-8" />

            <p className="text-lg sm:text-xl font-extrabold uppercase tracking-wide text-black/45 leading-relaxed mb-10 max-w-2xl">
              BUILDING SYSTEMS WHERE{" "}
              <span className="inline-block bg-black text-white px-2 py-0.5 italic">
                CORRECTNESS
              </span>{" "}
              AND SPEED MATTER. OPEN TO FULL-STACK, MOBILE, AND GENERATIVE AI ENGINEERING
              OPPORTUNITIES.
            </p>

            {/* Email + Copy Button */}
            <div className="mb-8">
              <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.28em] text-black/45 mb-2">
                EMAIL
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight border-b-[3px] border-black pb-1 hover:text-red-600 hover:border-red-600 transition-colors break-all inline-flex items-center gap-2"
                >
                  {SITE.email}
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="cursor-pointer inline-flex items-center gap-2 border-[3px] border-black bg-white px-4 py-2 font-mono-tech text-[10px] font-black uppercase tracking-[0.18em] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-red-600" strokeWidth={3} />
                      COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={2.5} />
                      COPY_EMAIL
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone */}
            <div className="mb-10 flex items-center gap-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-black/65">
              <Phone className="w-4 h-4 text-black" strokeWidth={2.5} />
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="hover:text-black">
                {SITE.phone}
              </a>
            </div>

            {/* Connect Row */}
            <a
              href={`mailto:${SITE.email}`}
              className="group inline-flex items-center gap-5 mb-12"
            >
              <div>
                <span className="block font-mono-tech text-[9px] font-bold uppercase tracking-[0.26em] text-black/45 mb-1">
                  AVAILABLE FOR COLLABORATION
                </span>
                <span className="block text-4xl sm:text-5xl font-normal italic uppercase tracking-tight text-black/75 group-hover:text-red-600 transition-colors">
                  CONNECT
                </span>
              </div>
              <span className="w-14 h-14 border-2 border-black/40 group-hover:border-black group-hover:bg-black group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </span>
            </a>

            {/* Tenlly Banner */}
            <a
              href={SITE.ventureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-[4px] border-black bg-stone-950 text-stone-100 p-6 mb-6 hover:bg-red-800 transition-colors brutal-shadow-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.26em] text-stone-400 group-hover:text-white/80 mb-1">
                    LIVE VENTURE // {SITE.ventureUrl.replace("https://", "").replace("/", "")}
                  </p>
                  <p className="text-xl sm:text-2xl font-black italic uppercase tracking-tight">
                    CHECK OUT TENLLY — 10-MIN DELIVERY
                  </p>
                </div>
                <ArrowUpRight className="w-6 h-6 shrink-0" strokeWidth={2.5} />
              </div>
            </a>

            {/* LinkedIn & GitHub Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-[4px] border-black bg-white p-5 flex items-center justify-between hover:bg-black hover:text-white transition-colors duration-200 brutal-shadow-sm hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5" strokeWidth={2.2} />
                  <span className="text-lg font-black italic uppercase tracking-tight">
                    LINKEDIN
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
              </a>

              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-[4px] border-black bg-white p-5 flex items-center justify-between hover:bg-black hover:text-white transition-colors duration-200 brutal-shadow-sm hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5" strokeWidth={2.2} />
                  <span className="text-lg font-black italic uppercase tracking-tight">
                    GITHUB
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
            </div>

            {/* Bottom Transmission Line */}
            <div className="pt-5 border-t-2 border-black/15 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.26em] text-black/45">
              <span>{SITE.coordinates}</span>
              <span>END_OF_TRANS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
