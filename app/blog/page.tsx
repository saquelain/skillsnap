import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogHero from "@/components/blog/BlogListingHero";
import BlogListingSection from "@/components/blog/BlogListingSection";
import ContactSection from "@/components/shared/ContactSection";
import { getBlogs } from "@/lib/api";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { page?: string; category?: string; search?: string };
}) {
  let blogsData = { blogs: [], pagination: { total: 0, page: 1, limit: 6, totalPages: 1 } };

  try {
    blogsData = await getBlogs({
      page: searchParams.page ? parseInt(searchParams.page) : 1,
      category: searchParams.category,
      search: searchParams.search,
    });
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
  }

  return (
    <>
      <Navbar />
      <BlogHero
        title="Skillsnap Blogs"
        description="Anyone who isn't embarrassed of who they were last year probably isn't learning enough."
      />
      <BlogListingSection
        blogs={blogsData.blogs}
        pagination={blogsData.pagination}
        initialCategory={searchParams.category || "All"}
        initialSearch={searchParams.search || ""}
      />
      <ContactSection bgColor="bg-gray-100" />
      <Footer />
    </>
  );
}