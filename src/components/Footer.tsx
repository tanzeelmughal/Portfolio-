import { seoPortfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#262626] bg-[#050505]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 font-mono text-xs uppercase tracking-wider text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © 2026 {seoPortfolioData.name} — {seoPortfolioData.role}
        </p>
        <a
          href="#top"
          className="text-zinc-400 transition-colors hover:text-[#b8ff00]"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
