import { BlogHero } from "@/components/blog/blog-hero";
import { BlogList } from "@/components/blog/blog-list";
import { BlogSidebar } from "@/components/blog/blog-sidebar";
import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://blog.martinluzak.sk';

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles, practical insights, and thoughts where logic meets humanity. Exploring systems, IT support, and technology.",
  openGraph: {
    title: "Blog — Martin Lužák",
    description: "Technical articles, practical insights, and thoughts where logic meets humanity.",
    url: baseUrl,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Martin Lužák Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Martin Lužák",
    description: "Technical articles, practical insights, and thoughts where logic meets humanity.",
    images: [`${baseUrl}/og-image.png`],
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function BlogPage() {
  return (
    <div>
      <BlogHero />
      <section className="px-4 sm:px-6 py-16 sm:py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
            <BlogList />
            <BlogSidebar />
          </div>
        </div>
      </section>
    </div>
  );
}
