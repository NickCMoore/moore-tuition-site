import Script from "next/script";
import { cloudflareAnalyticsToken } from "@/lib/site";

/**
 * Cloudflare Web Analytics: counts visits and top pages without cookies,
 * so no cookie banner is needed. Renders nothing until a token is set.
 */
export function Analytics() {
  if (!cloudflareAnalyticsToken) return null;
  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token: cloudflareAnalyticsToken })}
    />
  );
}
