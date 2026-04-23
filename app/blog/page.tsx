import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogHero from "@/components/blog/BlogListingHero";
import BlogListingSection from "@/components/blog/BlogListingSection";
import ContactSection from "@/components/shared/ContactSection";
import { getBlogs, getBlogsGrouped, getCategories } from "@/lib/api";
import { BookOpen } from "lucide-react";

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
  }).catch(() => blogsData);
  } else {
    grouped = await getBlogsGrouped().catch(() => []);
  }

  return (
    <>
      <Navbar />
      {/* <BlogHero
        title="SkillSnap Blogs"
        description="Anyone who isn't embarrassed of who they were last year probably isn't learning enough."
      /> */}
      {/* Header */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-8 pb-2">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#042F87]" />
          <h1 className="text-[#042F87] text-xl font-bold">SkillSnap Blog</h1>
        </div>
      </div>
      {/* Promo Banner */}
      <div className="w-full px-4 sm:px-6 lg:px-10 py-6">
        <div className="max-w-7xl mx-auto">
          <a href="/admission" className="block w-full">
            <img
              src="/promo.webp"
              alt="SkillSnap – Enroll Now"
              className="w-full h-[120px] sm:h-[160px] object-cover rounded-2xl"
            />
          </a>
        </div>
      </div>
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