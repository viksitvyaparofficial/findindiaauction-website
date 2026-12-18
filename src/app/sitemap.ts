import type { MetadataRoute } from "next";
import { AUCTIONS_DATA } from "@/data/auctions";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://findindiaauction.com";
  const staticRoutes = ["", "/auctions", "/about", "/contact", "/faq", "/blog", "/career", "/pricing"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })
  );

  const propertyRoutes = AUCTIONS_DATA.map((p) => ({
    url: `${baseUrl}/auction/${p.id}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...propertyRoutes];
}
