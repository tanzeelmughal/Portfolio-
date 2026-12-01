export interface CaseStudy {
  id: string;
  niche: string;
  clientLabel: string;
  timeframe: string;
  headlineMetric: string;
  secondaryMetric: string;
  problem: string;
  strategy: string[];
  results: string[];
  chartPoints: number[]; // Monthly organic clicks (normalized 0-100 for 2D bar/line chart)
  chartLabels: string[];
}

export interface SeoService {
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  accent: "green" | "red" | "white";
}

export interface SeoTool {
  name: string;
  category: "Crawling & Tech" | "Research & Links" | "Analytics & Data" | "CMS & Platforms";
  usage: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  metricBadge: string;
}

export const seoPortfolioData = {
  name: "Tanzeel Mughal",
  initials: "TM",
  role: "Technical & Growth SEO Specialist",
  availability: "OPEN FOR Q4 SEO AUDITS",
  location: "Remote · Global",
  tagline:
    "I turn search intent into compounding organic revenue—combining technical site architecture, topical authority, and conversion-focused content.",
  heroStats: [
    { value: "+240%", label: "Avg. Organic Traffic Lift", tone: "green" as const },
    { value: "1.8M+", label: "Monthly Organic Clicks Driven", tone: "white" as const },
    { value: "420+", label: "Page-1 Money Keywords", tone: "green" as const },
    { value: "0", label: "Manual Penalties / Lost Migrations", tone: "red" as const },
  ],
  trustedBy: [
    "B2B SaaS",
    "E-Commerce & DTC",
    "Fintech",
    "Healthcare",
    "Local Multi-Location",
    "Marketplaces",
  ],
  certifications: [
    "Google Analytics 4 Certified",
    "Semrush Technical SEO",
    "Ahrefs SEO Specialist",
    "Core Web Vitals & Schema",
  ],
  caseStudies: [
    {
      id: "b2b-saas",
      niche: "B2B SaaS · Workflow Automation",
      clientLabel: "Confidential B2B SaaS",
      timeframe: "6 Months",
      headlineMetric: "+312% Organic Traffic",
      secondaryMetric: "48 Top-3 Money Keywords",
      problem:
        "Traffic had plateaued at 14k/mo due to severe keyword cannibalization, 4,200+ thin tag pages wasting crawl budget, and zero bottom-of-funnel comparison pages.",
      strategy: [
        "Pruned and consolidated 3,800+ low-value URLs with 301s and canonicals.",
        "Built a 45-page programmatic & BOFU comparison hub ('[Tool] vs [Competitor]').",
        "Implemented SoftwareApplication & FAQ JSON-LD schema across product pages.",
      ],
      results: [
        "Grew non-branded organic clicks from 14,200 to 58,500/mo in 6 months.",
        "Generated $180k+ in attributed organic pipeline from comparison pages.",
        "Improved Core Web Vitals (LCP) from 4.1s to 1.4s across key templates.",
      ],
      chartPoints: [18, 22, 31, 48, 67, 84, 100],
      chartLabels: ["M1", "M2", "M3", "M4", "M5", "M6", "M7"],
    },
    {
      id: "ecommerce-dtc",
      niche: "E-Commerce · Consumer Gear",
      clientLabel: "DTC Outdoor Brand",
      timeframe: "8 Months",
      headlineMetric: "+185% Organic Revenue",
      secondaryMetric: "+140% Collection Page Clicks",
      problem:
        "Faceted filter URLs created 90,000+ duplicate indexable pages, cannibalizing high-intent category pages and tanking crawl efficiency.",
      strategy: [
        "Locked down faceted navigation parameters via robots.txt, canonicals, and noindex rules.",
        "Rebuilt collection page copy, H1/H2 hierarchy, and internal breadcrumb linking.",
        "Deployed Product, Review, and MerchantReturnPolicy schema for rich SERP snippets.",
      ],
      results: [
        "Reduced indexed bloat by 88% while doubling impressions on core category pages.",
        "Increased organic revenue by 185% YoY heading into Q4 peak season.",
        "Won rich product star ratings on 92% of active SKU pages.",
      ],
      chartPoints: [24, 29, 36, 44, 61, 78, 96],
      chartLabels: ["M1", "M2", "M3", "M4", "M5", "M6", "M7"],
    },
    {
      id: "local-service",
      niche: "Multi-Location · Health & Clinics",
      clientLabel: "Regional Clinic Network",
      timeframe: "5 Months",
      headlineMetric: "+220% Map Pack Calls",
      secondaryMetric: "Top 3 in 14 Cities",
      problem:
        "Inconsistent NAP citations, duplicate location pages, and unoptimized Google Business Profiles caused poor local pack visibility.",
      strategy: [
        "Built unique, conversion-focused city landing pages with LocalBusiness schema.",
        "Cleaned up 120+ directory citations and standardized GBP categories & services.",
        "Launched a localized review velocity & Q&A workflow across 14 clinics.",
      ],
      results: [
        "Ranked Top 3 in Google Map Pack across 14 target metro areas.",
        "Organic phone calls & appointment bookings grew +220% in 5 months.",
        "Cut paid search (PPC) dependency by 35% on branded & local terms.",
      ],
      chartPoints: [15, 25, 42, 58, 72, 88, 98],
      chartLabels: ["M1", "M2", "M3", "M4", "M5", "M6", "M7"],
    },
  ] satisfies CaseStudy[],
  services: [
    {
      code: "01",
      title: "Technical SEO & Migrations",
      description:
        "Eliminate crawl traps, index bloat, and slow templates so search engines discover and rank your highest-margin pages.",
      deliverables: [
        "Full Screaming Frog & log-file crawl audits",
        "Core Web Vitals & rendering optimization",
        "Zero-loss domain / CMS migrations",
        "Structured data (JSON-LD) architecture",
      ],
      accent: "green",
    },
    {
      code: "02",
      title: "Topical Authority & Content SEO",
      description:
        "Build content ecosystems mapped to real buyer intent—from comparison pages to programmatic hubs that convert.",
      deliverables: [
        "Semantic keyword & entity mapping",
        "BOFU & comparison page frameworks",
        "Content pruning & cannibalization fixes",
        "Internal linking & hub-spoke architecture",
      ],
      accent: "white",
    },
    {
      code: "03",
      title: "Off-Page & Authority Building",
      description:
        "Earn editorial, high-relevance backlinks and brand mentions that move the needle on competitive commercial SERPs.",
      deliverables: [
        "Competitor link-gap & anchor audits",
        "Digital PR & data-study outreach",
        "Unlinked brand mention reclamation",
        "Toxic link & penalty risk monitoring",
      ],
      accent: "red",
    },
    {
      code: "04",
      title: "SEO Analytics & Revenue Attribution",
      description:
        "Connect rankings to pipeline and revenue—no vanity traffic reports, only clear business impact.",
      deliverables: [
        "GA4 & Google Search Console setup",
        "Looker Studio executive dashboards",
        "Keyword-to-conversion tracking",
        "Monthly growth & ROI roadmaps",
      ],
      accent: "green",
    },
  ] satisfies SeoService[],
  tools: [
    {
      name: "Google Search Console",
      category: "Analytics & Data",
      usage: "Index coverage, query CTR & regex opportunity mining",
    },
    {
      name: "GA4 & Looker Studio",
      category: "Analytics & Data",
      usage: "Revenue attribution & executive KPI reporting",
    },
    {
      name: "Screaming Frog",
      category: "Crawling & Tech",
      usage: "JS rendering, redirect chains, canonical & schema audits",
    },
    {
      name: "Sitebulb",
      category: "Crawling & Tech",
      usage: "Crawl depth visualization & internal link equity",
    },
    {
      name: "Ahrefs",
      category: "Research & Links",
      usage: "Link-gap analysis, SERP overview & content explorer",
    },
    {
      name: "Semrush",
      category: "Research & Links",
      usage: "Keyword clustering, position tracking & competitive intel",
    },
    {
      name: "Shopify / WordPress",
      category: "CMS & Platforms",
      usage: "Faceted nav control, template SEO & plugin cleanup",
    },
    {
      name: "Webflow / Next.js",
      category: "CMS & Platforms",
      usage: "SSR/SSG metadata, dynamic sitemaps & Core Web Vitals",
    },
  ] satisfies SeoTool[],
  about: {
    heading: "Search strategy built on data, not guesswork.",
    paragraphs: [
      "I'm an SEO specialist obsessed with measurable organic growth. Too many SEO campaigns chase empty blog traffic that never converts. My approach starts with your highest-intent revenue pages, fixes the technical foundation holding them back, and builds topical authority that compounds month after month.",
      "Whether rescuing a botched site migration, cleaning up 50,000+ indexed URLs, or scaling a SaaS content engine from scratch, I bridge the gap between marketing goals and technical execution.",
    ],
    principles: [
      { label: "Revenue > Vanity Clicks", tag: "INTENT" },
      { label: "Clean Crawlability First", tag: "TECH" },
      { label: "Transparent GSC/GA4 Data", tag: "PROOF" },
    ],
  },
  testimonials: [
    {
      quote:
        "Tanzeel uncovered crawl and cannibalization issues our previous agency missed for two years. Within 6 months, organic became our #1 acquisition channel.",
      author: "Sarah Jenkins",
      role: "VP of Marketing",
      company: "Nimbus SaaS",
      metricBadge: "+312% Traffic",
    },
    {
      quote:
        "Clear roadmaps, zero fluff, and direct collaboration with our product team. Our Q4 organic revenue beat projections by 40%.",
      author: "Marcus Vance",
      role: "Founder",
      company: "Verve Gear",
      metricBadge: "+185% Revenue",
    },
  ] satisfies Testimonial[],
  contact: {
    email: "tanzeelmughal504@gmail.com",
    headline: "Want to see what's holding your organic traffic back?",
    subtext:
      "Send me your website URL and your main growth goal. I'll review your search footprint and reply within 24 hours with 3 actionable quick wins.",
  },
  socials: [
    { label: "Email", handle: "tanzeelmughal504@gmail.com", href: "mailto:tanzeelmughal504@gmail.com" },
    { label: "X / Twitter", handle: "@MrTanzeelMughal", href: "https://x.com/MrTanzeelMughal" },
    { label: "Instagram", handle: "@mr.tm.pk", href: "https://www.instagram.com/mr.tm.pk/" },
    { label: "Facebook", handle: "/Mrtmpk1", href: "https://www.facebook.com/Mrtmpk1/" },
    { label: "YouTube", handle: "@MrTM_1", href: "https://www.youtube.com/@MrTM_1" },
    { label: "Threads", handle: "@mr.tm.pk", href: "https://www.threads.com/@mr.tm.pk" },
    { label: "TikTok", handle: "@mr.tm.pk", href: "https://www.tiktok.com/@mr.tm.pk" },
    { label: "Pinterest", handle: "/Mr_Tm_Pk", href: "https://www.pinterest.com/Mr_Tm_Pk/" },
    { label: "Snapchat", handle: "mrtanzeelmughal", href: "https://www.snapchat.com/add/mrtanzeelmughal" },
  ],
};
