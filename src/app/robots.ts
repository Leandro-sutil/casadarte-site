import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/pt/checkout", "/en/checkout", "/pt/carrinho", "/en/cart", "/pt/obrigado", "/en/thank-you"],
      },
    ],
    sitemap: `${siteOrigin()}/sitemap.xml`,
  };
}
