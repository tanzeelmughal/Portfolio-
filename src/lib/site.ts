/**
 * Canonical site URL, used for metadataBase, sitemap, robots and OG tags.
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment once the real
 * domain is live; this placeholder keeps local dev/build working until then.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tanzeelmughal.com";
