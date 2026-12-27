import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "1";
const canonicalDomain = "https://yakovdorozhkin.ru";
const domains = ["яковдорожкин.рф", "www.яковдорожкин.рф", "www.yakovdorozhkin.ru"];
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(staticExport ? {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  } : {
    cacheComponents: true,
    partialPrefetching: true,
    async redirects() {
      return domains.map(domain => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: new URL(`https://${domain}`).hostname.replaceAll(".", "[.]") }],
        destination: `${canonicalDomain}/:path*`,
        permanent: true,
      }));
    },
    async headers() {
      return [{ source: "/:path*", headers: securityHeaders }];
    },
  }),
};

export default nextConfig;
