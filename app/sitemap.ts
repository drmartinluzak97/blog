import type { MetadataRoute } from "next"
import { blogPosts } from "@/lib/blog-data"

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blog.martinluzak.sk"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
