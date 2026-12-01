import type { Metadata } from "next";
import Link from "next/link";
import { seoPortfolioData } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";
import { ScrollReveal } from "@/components/ScrollReveal";

const pageTitle = "Resume";
const fullTitle = `${pageTitle} — ${seoPortfolioData.name}`;
const description = `Resume for ${seoPortfolioData.name}, ${seoPortfolioData.role}. ${seoPortfolioData.tagline}`;

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: fullTitle,
    description,
    url: `${SITE_URL}/resume`,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description,
  },
};

export default function ResumePage() {
  const { name, role, location, tagline, about, services, caseStudies, testimonials, contact, socials } =
    seoPortfolioData;

  const primarySocials = socials.filter((s) =>
    ["Email", "X / Twitter"].includes(s.label)
  );

  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-[#050505] px-6 py-12 text-white print:min-h-0 print:bg-white print:px-0 print:py-0 print:text-black">
      {/* Print-only controls live outside this element */}
      <div className="mb-8 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 transition-colors hover:text-[#b8ff00]"
        >
          <span aria-hidden="true">←</span> Back to Home
        </Link>
      </div>

      <ScrollReveal direction="none">
        <header className="mb-10 border-b-2 border-[#262626] pb-6 print:border-black">
          <h1 className="font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
            {name}
          </h1>
          <p className="mt-1 font-mono text-sm uppercase tracking-wider text-[#b8ff00] print:text-black">
            {role}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 print:text-zinc-700">
            {tagline}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-zinc-400 print:text-zinc-700">
            <span>{location}</span>
            {primarySocials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="underline decoration-dotted underline-offset-2 hover:text-[#b8ff00] print:text-black"
              >
                {s.handle}
              </a>
            ))}
          </div>
        </header>
      </ScrollReveal>

      <ScrollReveal direction="up">
        <section className="mb-10">
          <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00] print:text-black">
            Summary
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-zinc-300 print:text-zinc-800">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal direction="up">
        <section className="mb-10">
          <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00] print:text-black">
            Core Services
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.code}>
                <h3 className="text-sm font-bold text-white print:text-black">
                  {service.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400 print:text-zinc-700">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal direction="left">
        <section className="mb-10">
          <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00] print:text-black">
            Selected Results
          </h2>
          <ul className="space-y-3">
            {caseStudies.map((cs) => (
              <li
                key={cs.id}
                className="border-l-2 border-[#262626] pl-4 print:border-black"
              >
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="font-mono text-sm font-bold text-[#b8ff00] print:text-black">
                    {cs.headlineMetric}
                  </span>
                  <span className="text-xs text-zinc-500 print:text-zinc-600">
                    {cs.niche} · {cs.timeframe}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400 print:text-zinc-700">
                  {cs.secondaryMetric}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal direction="right">
        <section className="mb-10">
          <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00] print:text-black">
            Client Feedback
          </h2>
          <div className="space-y-4">
            {testimonials.map((t) => (
              <blockquote key={t.author} className="text-sm italic leading-relaxed text-zinc-300 print:text-zinc-800">
                &ldquo;{t.quote}&rdquo;
                <footer className="mt-1 text-xs not-italic text-zinc-500 print:text-zinc-600">
                  — {t.author}, {t.role} at {t.company}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal direction="up">
        <footer className="border-t-2 border-[#262626] pt-6 text-sm text-zinc-400 print:border-black print:text-zinc-700">
          <p>{contact.email}</p>
        </footer>
      </ScrollReveal>
    </main>
  );
}
