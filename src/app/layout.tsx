import type { Metadata } from "next";
import { Inter, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { seoPortfolioData } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const siteTitle = `${seoPortfolioData.name} — ${seoPortfolioData.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: `%s — ${seoPortfolioData.name}`,
  },
  description: seoPortfolioData.tagline,
  keywords: [
    "SEO Specialist",
    "Technical SEO",
    "Organic Growth",
    "Content Strategy",
    "SEO Consultant",
    "SEO Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: seoPortfolioData.tagline,
    url: SITE_URL,
    siteName: seoPortfolioData.name,
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: seoPortfolioData.tagline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: seoPortfolioData.name,
    jobTitle: seoPortfolioData.role,
    description: seoPortfolioData.tagline,
    email: `mailto:${seoPortfolioData.contact.email}`,
    sameAs: seoPortfolioData.socials
      .filter((s) => s.href.startsWith("http"))
      .map((s) => s.href),
    knowsAbout: [
      "Technical SEO",
      "Content Strategy",
      "Link Building",
      "Google Search Console",
      "Core Web Vitals",
      "Schema Markup",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${spaceMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
