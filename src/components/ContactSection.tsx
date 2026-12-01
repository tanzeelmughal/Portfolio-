"use client";

import { useState, type FormEvent } from "react";
import { seoPortfolioData } from "@/data/portfolio";
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

const seoGoals = [
  "Full Technical SEO Audit",
  "Scale Organic Traffic & Content",
  "E-Commerce / SaaS SEO",
  "Local / Map Pack SEO",
  "Site Migration Support",
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [goal, setGoal] = useState(seoGoals[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(seoPortfolioData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject: `${goal} (${websiteUrl})`,
          message,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback("Audit request received! I'll reply within 24 hours.");
      setName("");
      setEmail("");
      setWebsiteUrl("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again or email directly.");
    }
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left column */}
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:col-span-5" direction="left" delay={0}>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#b8ff00]">
              05 // REQUEST AN SEO AUDIT
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              {seoPortfolioData.contact.headline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {seoPortfolioData.contact.subtext}
            </p>

            {/* Direct Email Box */}
            <div className="mt-6 flex items-center justify-between gap-3 border-2 border-[#262626] bg-[#0d0d0d] p-3.5">
              <span className="truncate font-mono text-sm text-white">
                {seoPortfolioData.contact.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 border border-[#b8ff00] bg-[#b8ff00] px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#050505] transition-colors hover:bg-white hover:border-white"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {seoPortfolioData.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label === "Email" ? undefined : "_blank"}
                rel={
                  social.label === "Email" ? undefined : "noopener noreferrer"
                }
                className="panel-2d panel-2d-hover flex min-w-0 items-center justify-between gap-2 p-4"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    {social.label}
                  </div>
                  <div className="truncate font-mono text-xs text-zinc-400">
                    {social.handle}
                  </div>
                </div>
                <ArrowUpRightIcon className="h-4 w-4 text-[#b8ff00]" />
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Right column: SEO Audit Form */}
        <ScrollReveal className="lg:col-span-7" direction="right" delay={120}>
          <form
            onSubmit={handleSubmit}
            className="panel-2d p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#262626] pb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                SEO_AUDIT_BRIEF
              </span>
              <span className="bg-[#ff3b30] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                24H RESPONSE
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="seo-name"
                  className="mb-1.5 block font-mono text-xs uppercase text-zinc-400"
                >
                  Your Name
                </label>
                <input
                  id="seo-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full border border-[#262626] bg-[#050505] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#b8ff00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="seo-email"
                  className="mb-1.5 block font-mono text-xs uppercase text-zinc-400"
                >
                  Work Email
                </label>
                <input
                  id="seo-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full border border-[#262626] bg-[#050505] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#b8ff00] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="seo-url"
                  className="mb-1.5 block font-mono text-xs uppercase text-zinc-400"
                >
                  Website URL
                </label>
                <input
                  id="seo-url"
                  type="url"
                  required
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://yoursite.com"
                  className="w-full border border-[#262626] bg-[#050505] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#b8ff00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="seo-goal"
                  className="mb-1.5 block font-mono text-xs uppercase text-zinc-400"
                >
                  Primary SEO Goal
                </label>
                <select
                  id="seo-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full border border-[#262626] bg-[#050505] px-4 py-2.5 text-sm text-white focus:border-[#b8ff00] focus:outline-none"
                >
                  {seoGoals.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="seo-message"
                className="mb-1.5 block font-mono text-xs uppercase text-zinc-400"
              >
                Current Traffic &amp; Challenges
              </label>
              <textarea
                id="seo-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your site, target keywords, or recent traffic drops..."
                className="w-full resize-y border border-[#262626] bg-[#050505] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#b8ff00] focus:outline-none"
              />
            </div>

            {feedback && (
              <p
                role="status"
                className={`mt-4 border px-3.5 py-2.5 font-mono text-xs font-bold uppercase ${
                  status === "success"
                    ? "border-[#b8ff00] bg-[#b8ff00]/10 text-[#b8ff00]"
                    : "border-[#ff3b30] bg-[#ff3b30]/10 text-[#ff3b30]"
                }`}
              >
                {feedback}
              </p>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 border-2 border-[#b8ff00] bg-[#b8ff00] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#050505] transition-colors hover:border-white hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Request Free Audit"}
                <ArrowUpRightIcon className="h-4 w-4" />
              </button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
