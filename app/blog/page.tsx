import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogHero from "@/components/blog/BlogListingHero";
import BlogListingSection from "@/components/blog/BlogListingSection";
import ContactSection from "@/components/shared/ContactSection";
import { getBlogs, getBlogsGrouped, getCategories } from "@/lib/api";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string; search?: string }>;
}) {
  const { page, category, search } = await searchParams;
  const isFiltered = !!(category && category !== "all");

  // Always fetch categories for the pills
  const categories = await getCategories().catch(() => []);

  let blogsData = {
    blogs: [],
    pagination: { total: 0, page: 1, limit: 6, totalPages: 1 },
  };
  let grouped: any[] = [];

  if (isFiltered) {
    blogsData = await getBlogs({
      page: page ? parseInt(page) : 1,
      category,
      search,
      isPublished: "true",
    }).catch(() => blogsData);
  } else {
    grouped = await getBlogsGrouped().catch(() => []);
  }

  return (
    <>
      <Navbar />
      <BlogHero
        title="SkillSnap Blogs"
        description="Anyone who isn't embarrassed of who they were last year probably isn't learning enough."
      />
      <BlogListingSection
        mode={isFiltered ? "filtered" : "grouped"}
        categories={categories}           // ← this was missing
        grouped={isFiltered ? undefined : grouped}
        blogs={isFiltered ? blogsData.blogs : undefined}
        pagination={isFiltered ? blogsData.pagination : undefined}
        initialCategory={category || "all"}
        initialSearch={search || ""}
      />
      <ContactSection bgColor="bg-gray-100" />
      <Footer />
    </>
  );
}