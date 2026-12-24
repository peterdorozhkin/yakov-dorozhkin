import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "1";
const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
  ...(staticExport ? {} : { async redirects() {
    return ["яковдорожкин.рф", "www.яковдорожкин.рф", "www.yakovdorozhkin.ru"].map(
      (domain) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: new URL(`https://${domain}`).hostname.replaceAll(".", "[.]") }],
        destination: "https://yakovdorozhkin.ru/:path*",
        permanent: true,
      }),
    );
  },
  cacheComponents: true,
  partialPrefetching: true, }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
