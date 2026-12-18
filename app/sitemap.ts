import type { MetadataRoute } from "next";
import { getBlogs } from "@/lib/blogs";
import { LANDINGS } from "@/lib/landing";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export const revalidate = 3600;//

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const blogs = await getBlogs();
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/product`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...PRODUCTS.map((p) => ({
      url: `${SITE.url}/product/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${SITE.url}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...LANDINGS.map((l) => ({
      url: `${SITE.url}/${l.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE.url}/blogs`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...blogs.map((b) => ({
      url: `${SITE.url}/blog/${encodeURIComponent(b.slug)}`,
      lastModified: new Date((b.updatedAt ?? b.publishedAt ?? now) as string | Date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
