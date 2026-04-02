import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogHero from "@/components/blog/BlogListingHero";
import BlogListingSection from "@/components/blog/BlogListingSection";
import ContactSection from "@/components/shared/ContactSection";
import { getNewsList } from "@/lib/api";

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string; search?: string }>;
}) {
  const { page, category, search } = await searchParams;

  let newsData = { news: [], pagination: { total: 0, page: 1, limit: 6, totalPages: 1 } };

  try {
    newsData = await getNewsList({
      page: page ? parseInt(page) : 1,
      category,
      search,
    });
  } catch (error) {
    console.error("Failed to fetch news:", error);
  }

  // Map news to blog shape for reusing BlogListingSection
  const blogs = newsData.news.map((item: any) => ({
    ...item,
    // BlogListingSection expects _id, slug, publishedAt, title, excerpt, coverImage
  }));

  return (
    <>
      <Navbar />
      <BlogHero
        title="SkillSnap News"
        description="Stay up to date with the latest news and updates from SkillSnap Learning."
      />
      <BlogListingSection
        blogs={blogs}
        pagination={newsData.pagination}
        initialCategory={category || "All"}
        initialSearch={search || ""}
        baseUrl="/news"
      />
      <ContactSection bgColor="bg-gray-100" />
      <Footer />
    </>
  );
}