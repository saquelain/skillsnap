import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";
import { getBlogBySlug, getBlogs } from "@/lib/api";
import Link from "next/link";
import { User, Calendar, Clock, ChevronRight } from "lucide-react";
import FAQSection from "@/components/shared/FAQSection";
import { extractToc, injectHeadingIds } from "@/lib/toc";
import BlogTableOfContents from "@/components/blog/BlogTableOfContents";
import type { Metadata } from "next";
import BlogStructuredData from "@/components/blog/BlogStructuredData";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let blog = null;
  try {
    blog = await getBlogBySlug(slug);
  } catch {
    return {};
  }

  const title = blog.metaTitle || `${blog.title} | SkillSnap Learning`;
  const description = blog.metaDescription || blog.excerpt;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.skillsnaplearning.com/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      images: blog.coverImage ? [blog.coverImage] : [],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let blog = null;

  try {
    blog = await getBlogBySlug(slug);
  } catch {
    notFound();
  }

  const categoryName =
    typeof blog.category === "object" ? blog.category.name : blog.category;
  const categorySlug =
    typeof blog.category === "object" ? blog.category.slug : blog.category;

  const publishedDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const toc = extractToc(blog.content || "");
  const contentWithIds = injectHeadingIds(blog.content || "");

  const titlePreview =
    blog.title.length > 55 ? blog.title.slice(0, 55) + "…" : blog.title;

  let relatedPosts = (blog.relatedPosts || [])
    .slice(0, 6)
    .map((post: any) => ({ slug: post.slug, title: post.title }));

  if (relatedPosts.length === 0) {
    try {
      const recent = await getBlogs({ limit: 7, category: categorySlug });
      relatedPosts = recent.blogs
        .filter((p: any) => p.slug !== slug)
        .slice(0, 6)
        .map((p: any) => ({ slug: p.slug, title: p.title }));
    } catch (e) {
      console.error("Fallback fetch error:", e);
    }
  }

  const faqsTitle = blog.faqsTitle || "Frequently asked questions";
  const faqs = (blog.faqs ?? []).map((f: any) => ({
    question: f.question,
    answer: f.answer,
  }));

  if (faqs.length > 0) {
    toc.push({ id: "faq-section", text: faqsTitle, level: 2 });
  }

  return (
    <>
      <Navbar />

      <BlogStructuredData
        title={blog.title}
        slug={slug}
        excerpt={blog.excerpt}
        coverImage={blog.coverImage}
        publishedAt={blog.publishedAt}
        updatedAt={blog.updatedAt}
        authorName={blog.createdBy?.name ?? "SkillSnap Team"}
        categoryName={categoryName}
        categorySlug={categorySlug}
        faqs={faqs}
      />

      <section className="w-full bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-row gap-8 lg:gap-10 items-start">

          {/* TOC — Left, hidden below xl */}
          <BlogTableOfContents items={toc} />

          {/* Main content */}
          <div className="flex-1 min-w-0 flex flex-col gap-5">

            {/* Breadcrumb */}
            <nav
              className="flex items-center gap-1.5 flex-wrap"
              style={{ fontSize: 12.5, color: "#9CA3AF" }}
            >
              <Link
                href="/blog"
                className="hover:text-[#1A3A8F] transition-colors"
                style={{ textDecoration: "none", color: "#9CA3AF" }}
              >
                Blog
              </Link>
              <ChevronRight size={11} />
              {categoryName && (
                <>
                  <Link
                    href={`/blog?category=${categorySlug}`}
                    className="hover:text-[#1A3A8F] transition-colors"
                    style={{ textDecoration: "none", color: "#9CA3AF" }}
                  >
                    {categoryName}
                  </Link>
                  <ChevronRight size={11} />
                </>
              )}
              <span className="line-clamp-1" style={{ color: "#6B7280" }}>
                {titlePreview}
              </span>
            </nav>

            {/* Title */}
            <h1
              className="text-[22px] sm:text-[26px] md:text-[30px] font-bold leading-tight"
              style={{ color: "#1C2333" }}
            >
              {blog.title}
            </h1>

            {/* Meta */}
            <div
              className="flex flex-wrap items-center gap-3 pb-4"
              style={{ borderBottom: "1px solid #F3F4F6" }}
            >
              <div
                className="flex items-center gap-1.5"
                style={{ fontSize: 13, color: "#6B7280" }}
              >
                <User size={13} style={{ color: "#9CA3AF" }} />
                {blog.createdBy?.name ?? "SkillSnap Team"}
              </div>

              {publishedDate && (
                <div
                  className="flex items-center gap-1.5"
                  style={{ fontSize: 13, color: "#6B7280" }}
                >
                  <Calendar size={13} style={{ color: "#9CA3AF" }} />
                  Updated: {publishedDate}
                </div>
              )}

              {blog.readTime && (
                <div
                  className="flex items-center gap-1.5"
                  style={{ fontSize: 13, color: "#6B7280" }}
                >
                  <Clock size={13} style={{ color: "#9CA3AF" }} />
                  {blog.readTime}
                </div>
              )}

              {categoryName && (
                <Link
                  href={`/blog?category=${categorySlug}`}
                  className="transition-colors"
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "2px 10px",
                    borderRadius: 100,
                    background: "#EEF3FF",
                    color: "#1A3A8F",
                    textDecoration: "none",
                  }}
                >
                  {categoryName}
                </Link>
              )}
            </div>

            {/* Blog content */}
            <BlogPostContent title={blog.title} content={contentWithIds} />
          </div>

          {/* Sidebar — Right */}
          <BlogPostSidebar relatedPosts={relatedPosts} />
        </div>
      </section>

      <div id="faq-section">
        {faqs.length > 0 && (
          <FAQSection hideImage faqs={faqs} title={faqsTitle} />
        )}
      </div>

      <Footer />
    </>
  );
}