import { seoPortfolioData } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

export function AboutTestimonialsSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* About Column */}
        <ScrollReveal className="lg:col-span-7" direction="left" delay={0}>
          <div className="panel-2d p-6 sm:p-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00]">
              04 // ABOUT ME
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
              {seoPortfolioData.about.heading}
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {seoPortfolioData.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {seoPortfolioData.about.principles.map((item) => (
                <div
                  key={item.label}
                  className="border border-[#262626] bg-[#050505] p-3.5"
                >
                  <span className="inline-block bg-[#ff3b30] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                    {item.tag}
                  </span>
                  <div className="mt-2 font-display text-sm font-bold text-white">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Testimonials Column */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {seoPortfolioData.testimonials.map((t, i) => (
            <ScrollReveal key={t.author} direction="right" delay={i * 120}>
              <blockquote className="panel-2d flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#262626] pb-3">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                      CLIENT_ENDORSEMENT
                    </span>
                    <span className="bg-[#b8ff00] px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-[#050505]">
                      {t.metricBadge}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-5 flex items-center justify-between border-t border-[#262626] pt-4">
                  <div>
                    <div className="font-display text-sm font-bold text-white">
                      {t.author}
                    </div>
                    <div className="font-mono text-xs text-zinc-400">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
