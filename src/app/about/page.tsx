import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, GraduationCap, Briefcase } from "lucide-react";
import { EDUCATION, EXPERIENCE, SITE, SKILL_GROUPS } from "@/data/portfolio";
import EditorialFrame from "@/components/EditorialFrame";

export const metadata = {
  title: "About — Santhosh Donthu",
  description: "Background, experience, education, and engineering philosophy of Santhosh Donthu.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-black dot-grid-subtle py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-6 space-y-16">
        {/* Top Brutalist Profile Hero Card */}
        <section className="border-[6px] border-black bg-white p-6 sm:p-10 md:p-12 brutal-shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <EditorialFrame
              badge={SITE.fullName}
              caption="SD // 01 — BENGALURU"
              aspectClass="aspect-square"
              shadowClass="shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
            />
          </div>

          <div className="lg:col-span-8">
            <span className="inline-block bg-black text-white px-3 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.26em] mb-5">
              FULL-STACK // MOBILE // GENERATIVE AI
            </span>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.86] mb-6">
              <span className="text-black">FULL-STACK </span>
              <span className="text-outline-black">&amp; AI</span>
              <span className="block text-black">ENGINEER</span>
            </h1>

            <p className="border-l-[4px] border-black pl-4 text-sm sm:text-base font-extrabold uppercase tracking-wide text-black/80 leading-relaxed mb-4">
              Built and launched Tenlly solo from 0→1 to 2,000+ customers and 1,500+ delivered
              orders.
            </p>
            <p className="text-sm sm:text-base text-black/65 leading-relaxed max-w-2xl">
              I&apos;m a B.Tech Computer Science graduate (2022–2026) from Amrita School of
              Engineering, Bengaluru. I thrive owning the complete vertical slice — Django and
              PostgreSQL concurrency, real-time WebSockets, React/Next.js web platforms, Flutter
              mobile apps, and production LLM applications with OAuth/JWT security.
            </p>
          </div>
        </section>

        {/* Main 2-Column Body */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sidebar */}
          <aside className="lg:col-span-5 space-y-8">
            {/* HOW I THINK card */}
            <div className="relative border-[4px] border-black bg-white p-7 brutal-shadow overflow-hidden">
              <span
                aria-hidden="true"
                className="absolute -top-5 -right-5 w-12 h-12 bg-black rotate-45"
              />
              <h2 className="text-3xl font-black italic uppercase tracking-tight mb-4">
                HOW I THINK
              </h2>
              <p className="text-sm italic font-medium text-black/70 leading-relaxed">
                &ldquo;Ship real software to real users early. Protect correctness with atomic
                database locks and clean auth. Keep architectures readable, observable, and
                boring where reliability matters most.&rdquo;
              </p>
            </div>

            {/* CURRENT FOCUS */}
            <div className="border-[4px] border-black bg-white p-7">
              <h2 className="font-mono-tech text-[11px] font-black uppercase tracking-[0.26em] text-black mb-5">
                CURRENT_FOCUS
              </h2>
              <ul className="space-y-4 text-sm font-bold text-black/80">
                {[
                  "Scaling high-concurrency backend & real-time WebSocket systems",
                  "Shipping cross-platform mobile & web products end-to-end",
                  "Building streaming Generative AI workflows with Groq & LLMs",
                ].map((item, idx) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="font-mono-tech text-xs font-black text-red-600 mt-0.5">
                      [0{idx + 1}]
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* EDUCATION */}
            <div className="border-[4px] border-black bg-white p-7">
              <div className="flex items-center gap-2 mb-5">
                <GraduationCap className="w-4 h-4" strokeWidth={2.5} />
                <h2 className="font-mono-tech text-[11px] font-black uppercase tracking-[0.26em]">
                  EDUCATION
                </h2>
              </div>
              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <div key={edu.school} className="border-l-[3px] border-black pl-4">
                    <p className="font-bold text-sm text-black">{edu.school}</p>
                    <p className="text-xs text-black/65 mt-0.5">{edu.degree}</p>
                    <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-black/45 mt-1">
                      {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CERTIFICATION */}
            <div className="border-[4px] border-black bg-white p-7">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-4 h-4" strokeWidth={2.5} />
                <h2 className="font-mono-tech text-[11px] font-black uppercase tracking-[0.26em]">
                  CERTIFICATION
                </h2>
              </div>
              <p className="text-sm font-bold text-black">Machine Learning A–Z (Udemy)</p>
              <p className="text-xs text-black/65 mt-1 leading-relaxed">
                Supervised &amp; unsupervised learning, data preprocessing, and model evaluation.
              </p>
              <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-red-600 mt-2">
                COMPLETED AUG 2023
              </p>
            </div>
          </aside>

          {/* Right Column: Experience + Skill Groups */}
          <div className="lg:col-span-7 space-y-12">
            {/* EXPERIENCE */}
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Briefcase className="w-5 h-5" strokeWidth={2.5} />
                <h2 className="text-3xl sm:text-4xl font-black italic uppercase tracking-tighter">
                  <span>WORK </span>
                  <span className="text-outline-black">EXPERIENCE</span>
                </h2>
              </div>

              <div className="space-y-6">
                {EXPERIENCE.map((exp) => (
                  <div
                    key={exp.org}
                    className="border-[4px] border-black bg-white p-6 sm:p-7 brutal-shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                          {exp.role}
                        </h3>
                        <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-red-600 mt-0.5">
                          {exp.orgUrl ? (
                            <a
                              href={exp.orgUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:underline"
                            >
                              {exp.org}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            exp.org
                          )}
                        </p>
                      </div>
                      <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] bg-black text-white px-2.5 py-1 h-fit w-fit shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5 border-l-2 border-black/20 pl-4">
                      {exp.bullets.map((b) => (
                        <li key={b} className="text-sm text-black/75 leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* SKILL GROUPS */}
            <div className="space-y-10">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title}>
                  <h2 className="text-3xl sm:text-4xl font-black italic uppercase tracking-tighter mb-2">
                    <span className="text-black">{group.title} </span>
                    <span className="text-outline-black">{group.accent}</span>
                  </h2>
                  <p className="border-l-[3px] border-black/30 pl-3 text-xs font-bold uppercase tracking-wider text-black/55 mb-4">
                    {group.description}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="cursor-crosshair border-[2.5px] border-black bg-white px-4 py-2 font-mono-tech text-[11px] font-black uppercase tracking-[0.12em] hover:bg-black hover:text-white transition-colors duration-150"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Venture Banner */}
        <section className="border-[6px] border-black bg-stone-950 text-stone-100 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 brutal-shadow">
          <div>
            <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.26em] text-red-500 mb-2">
              ACTIVE_STARTUP // TENLLY.IN
            </p>
            <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tighter leading-[0.9]">
              10-MINUTE FOOD DELIVERY
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={SITE.ventureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-stone-100 text-black px-6 py-3.5 text-xs font-black uppercase tracking-[0.24em] hover:bg-red-700 hover:text-white transition-colors"
            >
              VISIT_TENLLY
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-stone-100 px-6 py-3.5 text-xs font-black uppercase tracking-[0.24em] text-stone-100 hover:bg-stone-100 hover:text-black transition-colors"
            >
              GET_IN_TOUCH
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
