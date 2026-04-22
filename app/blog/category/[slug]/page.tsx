import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogListingSection from "@/components/blog/BlogListingSection";
import ContactSection from "@/components/shared/ContactSection";
import { getBlogs, getCategories } from "@/lib/api";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; search?: string }>;
}) {
  const { slug } = await params;
  const { page, search } = await searchParams;

  const [categories, blogsData] = await Promise.all([
    getCategories().catch(() => []),
    getBlogs({
      page: page ? parseInt(page) : 1,
      category: slug,
      search,
    }).catch(() => ({
      blogs: [],
      pagination: { total: 0, page: 1, limit: 6, totalPages: 1 },
    })),
  ]);

  const currentCategory = categories.find((c: { _id: string; name: string; slug: string }) => c.slug === slug);
  if (!currentCategory) notFound();

  return (
    <>
      <Navbar />

      {/* Category header */}
      <section className="w-full bg-[#FDF5EE] py-10 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-3">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[#666885]">
            <Link href="/blog" className="hover:text-[#042F87]">Blog</Link>
            <span>»</span>
            <span className="text-[#262626] font-medium">{currentCategory.name}</span>
          </nav>
          <h1 className="text-[#262626] text-3xl sm:text-4xl font-bold">
            {currentCategory.name}
          </h1>
          <p className="text-[#474967] text-base">
            {blogsData.pagination.total} articles
          </p>
        </div>
      </section>

      <BlogListingSection
        mode="filtered"
        categories={categories}
        blogs={blogsData.blogs}
        pagination={blogsData.pagination}
        initialCategory={slug}
        initialSearch={search || ""}
        baseUrl={`/blog/category/${slug}`}
      />

      <ContactSection bgColor="bg-gray-100" />
      <Footer />
    </>
  );
}