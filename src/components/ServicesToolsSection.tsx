import { seoPortfolioData } from "@/data/portfolio";
import { CheckIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

export function ServicesToolsSection() {
  return (
    <>
      {/* 02 // SEO Services */}
      <section
        id="services"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
      >
        <ScrollReveal direction="up" delay={0}>
          <div className="border-b border-[#262626] pb-6">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00]">
              02 // CORE SEO SERVICES
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              How I Grow Organic Channels
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {seoPortfolioData.services.map((service, i) => {
            const badgeStyle =
              service.accent === "green"
                ? "bg-[#b8ff00] text-[#050505]"
                : service.accent === "red"
                ? "bg-[#ff3b30] text-white"
                : "bg-white text-[#050505]";

            const hoverBorder =
              service.accent === "red"
                ? "hover:border-[#ff3b30]"
                : service.accent === "white"
                ? "hover:border-white"
                : "hover:border-[#b8ff00]";

            return (
              <ScrollReveal key={service.code} direction="up" delay={80 + i * 100}>
                <div
                  className={`panel-2d p-6 sm:p-8 transition-colors ${hoverBorder}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`px-2.5 py-1 font-mono text-xs font-bold uppercase ${badgeStyle}`}
                    >
                      MODULE {service.code}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                      SEO_SYSTEM
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#262626] pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-200"
                      >
                        <CheckIcon
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            service.accent === "red"
                              ? "text-[#ff3b30]"
                              : "text-[#b8ff00]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 03 // SEO Tool Stack */}
      <section
        id="tools"
        className="scroll-mt-20 border-y-2 border-[#050505] bg-white text-[#050505]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" delay={0}>
            <div className="flex flex-col justify-between gap-4 border-b-2 border-[#050505] pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block bg-[#050505] px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00]">
                  03 // SEO TOOL STACK
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#050505] sm:text-4xl">
                  Industry-Standard Software
                </h2>
              </div>
              <p className="max-w-md font-mono text-xs uppercase tracking-wider text-zinc-600">
                Crawling, keyword intelligence, log analysis &amp; attribution.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {seoPortfolioData.tools.map((tool, i) => (
              <ScrollReveal key={tool.name} direction="up" delay={80 + i * 60}>
                <div className="border-2 border-[#050505] bg-white p-5 transition-transform hover:-translate-y-1">
                  <span className="inline-block border border-[#050505] bg-[#b8ff00] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#050505]">
                    {tool.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#050505]">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
                    {tool.usage}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
