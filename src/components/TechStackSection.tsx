"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TECH_TABS, SITE } from "@/data/portfolio";
import TechIcon from "@/components/TechIcon";

export default function TechStackSection() {
  const [activeId, setActiveId] = useState(TECH_TABS[0].id);
  const current = TECH_TABS.find((t) => t.id === activeId) ?? TECH_TABS[0];

  return (
    <section className="bg-white text-black py-20 md:py-24 dot-grid-subtle">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        {/* Heading */}
        <div className="border-l-[12px] border-black pl-6 md:pl-8 mb-12">
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.88]">
            <span className="text-black">TECH </span>
            <span className="text-outline-black">STACK</span>
          </h2>
        </div>

        {/* 3-Tab Brutalist Bar */}
        <div className="border-[4px] border-black bg-white brutal-shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 border-b-[4px] border-black">
            {TECH_TABS.map((tab, idx) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`relative overflow-hidden text-left px-6 py-5 transition-colors duration-200 cursor-pointer ${
                    idx !== 0 ? "border-t-[3px] md:border-t-0 md:border-l-[3px] border-black" : ""
                  } ${
                    isActive
                      ? "bg-black text-white"
                      : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  {/* Decorative skewed hair line */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 right-4 h-full w-px skew-x-[-15deg] ${
                      isActive ? "bg-white/20" : "bg-black/15"
                    }`}
                  />
                  <span
                    className={`block font-mono-tech text-[9px] md:text-[10px] font-bold uppercase tracking-[0.22em] mb-1 ${
                      isActive ? "text-stone-300" : "text-black/50"
                    }`}
                  >
                    {tab.subtitle}
                  </span>
                  <span className="block text-xl md:text-2xl font-black italic uppercase tracking-tight">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Tab Panel */}
          <div className="p-6 md:p-10 min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Left Registry Summary */}
                <div className="lg:col-span-5">
                  <span className="inline-block border-2 border-black px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                    {current.registry}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-[1.12] text-black mb-5">
                    {current.headline}
                  </h3>
                  <p className="text-sm font-medium text-black/65 leading-relaxed max-w-md">
                    {current.description}
                  </p>
                </div>

                {/* Right 2-Column Tech Cards */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {current.items.map((item) => (
                    <div
                      key={item.name}
                      className="group relative border-[3px] border-black bg-white p-5 h-32 flex flex-col justify-between overflow-hidden hover:bg-black hover:text-white transition-colors duration-200"
                    >
                      {/* Centered subtle monochrome icon watermark */}
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15 group-hover:opacity-20 transition-opacity duration-200">
                        <TechIcon name={item.icon} />
                      </div>
                      <span className="relative z-10 font-mono-tech text-[9px] font-bold uppercase tracking-[0.22em] text-black/45 group-hover:text-stone-400">
                        {item.role}
                      </span>
                      <span className="relative z-10 text-xl font-bold tracking-tight">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="mt-6 flex items-center justify-between font-mono-tech text-[10px] font-bold uppercase tracking-[0.24em] text-black/45">
          <span>Full-Stack // GenAI // Mobile</span>
          <span>2026 // {SITE.fullName}</span>
        </div>
      </div>
    </section>
  );
}
