"use client";

import { useState } from "react";
import { seoPortfolioData } from "@/data/portfolio";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";

const navItems = [
  { label: "Case Studies", href: "#case-studies" },
  { label: "Services", href: "#services" },
  { label: "Tools", href: "#tools" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "/resume" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#262626] bg-[#050505]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-bold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#b8ff00] bg-[#b8ff00] font-mono text-xs font-bold text-[#050505] transition-colors group-hover:bg-white group-hover:border-white">
            {seoPortfolioData.initials}
          </span>
          <span className="font-display text-base uppercase tracking-wider">
            {seoPortfolioData.name}
          </span>
          <span className="hidden border border-[#262626] bg-[#0d0d0d] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#b8ff00] lg:inline-block">
            SEO
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-zinc-400 transition-colors hover:bg-[#141414] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 border border-[#b8ff00] bg-[#b8ff00] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#050505] transition-colors hover:bg-white hover:border-white sm:inline-flex"
          >
            Free SEO Audit
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#262626] bg-[#0d0d0d] text-white transition-colors hover:border-[#b8ff00] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#262626] bg-[#050505] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border border-transparent px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:border-[#262626] hover:bg-[#0d0d0d] hover:text-[#b8ff00]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
