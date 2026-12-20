"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Menu, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/projects", label: "PROJECTS", index: "01" },
  { href: "/about", label: "ABOUT", index: "02" },
  { href: "/contact", label: "CONTACT", index: "03" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-[60] bg-white text-black border-b-[6px] border-black">
        <div className="max-w-7xl mx-auto px-5 md:px-6 py-2.5 flex items-center justify-between gap-4">
          {/* Stacked Brutalist Brand Logo */}
          <Link href="/" className="group relative inline-flex flex-col leading-[0.82] select-none">
            <span className="text-2xl md:text-3xl font-semibold italic tracking-tighter text-black">
              {SITE.firstName}
            </span>
            <span className="text-2xl md:text-3xl font-black italic tracking-tighter outline-fill-black">
              {SITE.lastName}
            </span>
            <span className="absolute -bottom-1 left-0 h-[3px] w-0 bg-black transition-all duration-500 group-hover:w-full" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            <div className="flex items-center gap-5">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-mono-tech text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 transition-all duration-200 ${
                      isActive
                        ? "text-white bg-black skew-x-[-12deg] scale-105 shadow-[4px_4px_0px_rgba(220,38,38,0.22)]"
                        : "text-black/70 hover:text-black hover:italic"
                    }`}
                  >
                    <span className={isActive ? "inline-block skew-x-[12deg]" : ""}>
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Slanted Divider */}
            <span className="h-6 w-[2px] bg-black rotate-[20deg]" aria-hidden="true" />

            {/* Socials */}
            <div className="flex items-center gap-4">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-black hover:scale-125 transition-transform duration-200"
              >
                <Linkedin className="w-[18px] h-[18px]" strokeWidth={2.5} />
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-black hover:scale-125 transition-transform duration-200"
              >
                <Github className="w-[18px] h-[18px]" strokeWidth={2.5} />
              </a>
            </div>

            {/* Brutalist Resume CTA */}
            <a
              href={SITE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border-[3px] border-black bg-white px-6 py-2 text-[11px] font-black uppercase tracking-[0.28em] text-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-150"
            >
              RESUME
              <span className="inline-flex items-center font-mono-tech text-[10px] text-red-600">
                [
                <ChevronDown className="w-3 h-3 mx-0.5 transition-transform group-hover:translate-y-0.5" strokeWidth={3} />
                ]
              </span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Toggle menu"
            className="md:hidden border-[3px] border-black bg-white p-2 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            <Menu className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      </header>

      {/* Full-Screen Dark Dot-Grid Mobile Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-[100] bg-stone-950 text-stone-100 dot-grid-light flex flex-col justify-between p-6 md:hidden"
          >
            <div className="flex items-center justify-between border-b-2 border-stone-800 pb-4">
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400">
                NAV // MENU
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 border-2 border-stone-100 px-3 py-1.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-stone-100 hover:text-black transition-colors"
              >
                EXIT [ <X className="w-3.5 h-3.5" strokeWidth={2.5} /> ]
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto py-8">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`group flex items-baseline gap-4 transition-colors ${
                      isActive ? "text-white" : "text-stone-300 hover:text-white"
                    }`}
                  >
                    <span className="font-mono-tech text-sm font-bold text-red-600">
                      {link.index}
                    </span>
                    <span
                      className={`text-5xl font-black italic tracking-tighter uppercase ${
                        isActive ? "underline decoration-red-600 decoration-4 underline-offset-8" : ""
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                );
              })}

              <div className="border-t-2 border-stone-800 pt-6 mt-4 flex flex-col gap-4">
                <a
                  href={SITE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-black uppercase tracking-[0.22em] underline decoration-2 underline-offset-4 hover:text-red-500 transition-colors w-fit"
                >
                  VIEW_RESUME ↗
                </a>
                <div className="flex items-center gap-6 font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-stone-400">
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LINKEDIN
                  </a>
                  <span>//</span>
                  <a
                    href={SITE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GITHUB
                  </a>
                </div>
              </div>
            </nav>

            <div className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-stone-500 border-t border-stone-800 pt-4">
              {SITE.coordinates}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
