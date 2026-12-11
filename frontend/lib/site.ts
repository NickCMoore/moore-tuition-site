export const siteUrl = "https://mooretuition.com";

export const siteName = "Moore Tuition";

export const defaultDescription =
  "1-to-1 tutoring for 7+, 8+, 11+ and 13+ entrance exams, plus KS1–KS3 English and Maths support, in person in Lymm, Cheshire or online across the UK.";

export const contactEmail = "moorenickc@protonmail.com";
export const contactPhoneDisplay = "07782 216304";
export const contactPhoneTel = "+447782216304";

/** Stable sitemap dates (YYYY-MM-DD) so builds don't look artificially fresh. */
export const sitemapLastModified = "2026-07-12";

/**
 * Google Business Profile "write a review" link (Business Profile → Ask for reviews → copy link).
 * Leave empty until the profile is verified; the reviews link on the home page only shows once set.
 */
export const googleReviewUrl = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "";

/** Google Search Console HTML-tag verification code (content="..." value only). */
export const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

/** Cloudflare Web Analytics beacon token: free, cookie-free visitor counts. */
export const cloudflareAnalyticsToken =
  process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN ?? "";

/** Towns near Lymm used in local wording and structured data. */
export const nearbyAreas = [
  "Lymm",
  "Warrington",
  "Altrincham",
  "Sale",
  "Knutsford",
  "Grappenhall",
  "Thelwall",
  "Stockton Heath",
  "High Legh",
];
