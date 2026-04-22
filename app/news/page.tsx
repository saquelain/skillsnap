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

  const blogs = newsData.news.map((item: any) => ({
    ...item,
  }));

  return (
    <>
      <Navbar />
      <BlogHero
        title="SkillSnap News"
        description="Stay up to date with the latest news and updates from SkillSnap Learning."
      />
      <BlogListingSection
        mode="filtered"
        categories={[]}
        blogs={blogs}
        pagination={newsData.pagination}
        initialCategory={category || "all"}
        initialSearch={search || ""}
        baseUrl="/news"
      />
      <ContactSection bgColor="bg-gray-100" />
      <Footer />
    </>
  );
}