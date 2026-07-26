import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard", "/success"],
      },
    ],
    sitemap: "https://www.feature101.dev/sitemap.xml",
  };
}
