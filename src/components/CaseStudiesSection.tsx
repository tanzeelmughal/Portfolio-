"use client";

import { useState } from "react";
import { seoPortfolioData } from "@/data/portfolio";
import { AlertIcon, CheckIcon, TrendUpIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

export function CaseStudiesSection() {
  const [selectedId, setSelectedId] = useState(
    seoPortfolioData.caseStudies[0].id
  );

  const activeStudy =
    seoPortfolioData.caseStudies.find((c) => c.id === selectedId) ??
    seoPortfolioData.caseStudies[0];

  return (
    <section
      id="case-studies"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <ScrollReveal direction="up" delay={0}>
        <div className="flex flex-col gap-6 border-b border-[#262626] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00]">
              01 // VERIFIED SEO CASE STUDIES
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Proven Organic Growth
            </h2>
          </div>

          {/* Tab Switcher */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="SEO Case Studies"
          >
            {seoPortfolioData.caseStudies.map((study, idx) => {
              const isActive = study.id === activeStudy.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(study.id)}
                  className={`border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? "border-[#b8ff00] bg-[#b8ff00] text-[#050505]"
                      : "border-[#262626] bg-[#0d0d0d] text-zinc-400 hover:border-white hover:text-white"
                  }`}
                >
                  0{idx + 1}. {study.clientLabel}
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Active Case Study Bento Panel */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Left panel */}
        <ScrollReveal className="lg:col-span-8" direction="left" delay={80}>
          <div className="panel-2d p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  {activeStudy.niche}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeStudy.clientLabel}
                </h3>
              </div>
              <span className="border border-[#262626] bg-[#050505] px-3 py-1 font-mono text-xs uppercase text-white">
                Timeframe: {activeStudy.timeframe}
              </span>
            </div>

            <div className="mt-6 border-2 border-[#ff3b30] bg-[#ff3b30]/10 p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#ff3b30]">
                <AlertIcon className="h-4 w-4" />
                The SEO Bottleneck
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                {activeStudy.problem}
              </p>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="border border-[#262626] bg-[#050505] p-5">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                  Execution &amp; Strategy
                </div>
                <ul className="mt-4 space-y-3">
                  {activeStudy.strategy.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold text-[#b8ff00]">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#b8ff00]/40 bg-[#b8ff00]/5 p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00]">
                  <TrendUpIcon className="h-4 w-4" />
                  Verified Results
                </div>
                <ul className="mt-4 space-y-3">
                  {activeStudy.results.map((res, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-white"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#b8ff00]" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right: GSC Panel */}
        <ScrollReveal className="lg:col-span-4" direction="right" delay={160}>
          <div className="panel-2d flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                GSC ORGANIC CLICKS
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-[#b8ff00] sm:text-4xl">
                {activeStudy.headlineMetric}
              </div>
              <div className="mt-1 font-mono text-xs text-white">
                {activeStudy.secondaryMetric}
              </div>
            </div>

            {/* Pure 2D Bar Chart */}
            <div className="my-8 border border-[#262626] bg-[#050505] p-4">
              <div className="flex h-44 items-end gap-2">
                {activeStudy.chartPoints.map((val, idx) => (
                  <div
                    key={idx}
                    className="flex h-full flex-1 flex-col items-center gap-2"
                  >
                    <div className="flex w-full flex-1 items-end">
                      <div
                        className={`w-full transition-all duration-300 ${
                          idx === activeStudy.chartPoints.length - 1
                            ? "bg-[#b8ff00]"
                            : idx === 0
                            ? "bg-[#ff3b30]"
                            : "bg-white/80"
                        }`}
                        style={{ height: `${val}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {activeStudy.chartLabels[idx]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#262626] pt-2.5 font-mono text-[10px] uppercase">
                <span className="text-[#ff3b30]">■ Audit Start</span>
                <span className="text-[#b8ff00]">■ Current Peak</span>
              </div>
            </div>

            <a
              href="#contact"
              className="block w-full border-2 border-white bg-white py-3 text-center font-mono text-xs font-bold uppercase tracking-wider text-[#050505] transition-colors hover:border-[#b8ff00] hover:bg-[#b8ff00]"
            >
              Want similar results? →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
