import Image from "next/image";
import { seoPortfolioData } from "@/data/portfolio";
import { ArrowUpRightIcon, SearchIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative border-b border-[#262626]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
        {/* Top status bar */}
        <ScrollReveal delay={0} direction="up">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-[#ff3b30] bg-[#ff3b30]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#ff3b30]">
              <span className="h-2 w-2 bg-[#ff3b30]" />
              {seoPortfolioData.availability}
            </span>
            <span className="inline-flex items-center gap-2 border border-[#262626] bg-[#0d0d0d] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <SearchIcon className="h-3.5 w-3.5 text-[#b8ff00]" />
              {seoPortfolioData.role} · {seoPortfolioData.location}
            </span>
          </div>
        </ScrollReveal>

        {/* Main 2D Studio Split */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <ScrollReveal delay={80} direction="up">
              <h1 className="font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Scale{" "}
                <span className="inline-block bg-[#b8ff00] px-2 text-[#050505]">
                  Organic
                </span>{" "}
                Revenue.
                <span className="mt-2 block text-white">
                  Zero Guesswork.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={160} direction="up">
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                {seoPortfolioData.tagline}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={240} direction="up">
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#case-studies"
                  className="inline-flex items-center gap-2 border-2 border-[#b8ff00] bg-[#b8ff00] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#050505] transition-colors hover:bg-white hover:border-white"
                >
                  View Case Studies
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border-2 border-white bg-[#050505] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#050505]"
                >
                  Request SEO Audit
                </a>
                <a
                  href="/resume"
                  className="inline-flex items-center gap-2 border-2 border-[#262626] bg-transparent px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-300 transition-colors hover:border-[#b8ff00] hover:text-[#b8ff00]"
                >
                  View Resume
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right 2D Portrait — slides in from right */}
          <ScrollReveal className="relative flex items-end justify-center lg:col-span-4 lg:justify-end" delay={120} direction="right">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              <Image
                src="/tanzeel-mughal.png"
                alt={`${seoPortfolioData.name} — ${seoPortfolioData.role}`}
                width={520}
                height={520}
                priority
                className="relative z-10 h-auto w-full object-contain drop-shadow-none"
              />
              <div className="relative z-20 -mt-1 flex items-center justify-between border-2 border-[#262626] bg-[#050505] px-3.5 py-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  {seoPortfolioData.name}
                </span>
                <span className="bg-[#b8ff00] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#050505]">
                  SEO_LEAD
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* 4-Column KPI Strip — staggered cards */}
        <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {seoPortfolioData.heroStats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={300 + i * 80} direction="up">
              <div className="panel-2d p-5">
                <div
                  className={`font-display text-3xl font-bold sm:text-4xl ${
                    stat.tone === "green"
                      ? "text-[#b8ff00]"
                      : stat.tone === "red"
                      ? "text-[#ff3b30]"
                      : "text-white"
                  }`}
                >
                  {stat.value}
                </div>
                <div className="mt-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Niches & Certifications Bar */}
        <ScrollReveal delay={560} direction="up">
          <div className="mt-6 flex flex-col justify-between gap-4 border border-[#262626] bg-[#0d0d0d] px-4 py-3.5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                NICHES:
              </span>
              {seoPortfolioData.trustedBy.map((niche) => (
                <span
                  key={niche}
                  className="border border-[#262626] bg-[#050505] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {niche}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#b8ff00]">
                CERTIFIED:
              </span>
              {seoPortfolioData.certifications.slice(0, 3).map((cert) => (
                <span
                  key={cert}
                  className="font-mono text-[11px] text-zinc-400"
                >
                  • {cert}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
