import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";
import { getBlogBySlug, getBlogs } from "@/lib/api";
import Link from "next/link";
import { User, Calendar } from "lucide-react";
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

  // Related posts — title + slug only, max 6
  let relatedPosts = (blog.relatedPosts || [])
    .slice(0, 6)
    .map((post: any) => ({
      slug: post.slug,
      title: post.title,
    }));

  // If no related posts set, fall back to recent blogs
  if (relatedPosts.length === 0) {
  try {
    const recent = await getBlogs({ 
      limit: 7,
      category: categorySlug,
    });
    
    relatedPosts = recent.blogs
      .filter((p: any) => p.slug !== slug)
      .slice(0, 6)
      .map((p: any) => ({ slug: p.slug, title: p.title }));
      
  } catch (e) {
    console.error('Fallback fetch error:', e);
  }
}

  const faqsTitle = blog.faqsTitle || "Frequently asked questions";
  const faqs = (blog.faqs ?? []).map((f: any) => ({
    question: f.question,
    answer: f.answer,
  }));

  // Append FAQs to TOC if blog has faqs
  if (faqs.length > 0) {
    toc.push({
      id: "faq-section",
      text: faqsTitle,
      level: 2,
    });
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

      <section className="w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

          {/* ── TOC - Left ── */}
          <BlogTableOfContents items={toc} />

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-[#666885] flex-wrap">
              <Link href="/blog" className="hover:text-[#042F87] transition-colors">
                Blog
              </Link>
              <span>»</span>
              <span className="text-[#262626] line-clamp-1">{titlePreview}</span>
            </nav>

            {/* Title */}
            <h1 className="text-[#042F87] text-3xl sm:text-4xl font-bold leading-tight">
              {blog.title}
            </h1>

            {/* Author + Date */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-[#474967]">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-[#474967]" />
                <span>{blog.createdBy?.name ?? "SkillSnap Team"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#474967]" />
                <span>Updated on: {publishedDate}</span>
              </div>
            </div>

            {/* Divider */}
            <hr className="border-[#E2E0E5]" />

            {/* Blog Content */}
            <BlogPostContent
              title={blog.title}
              content={contentWithIds}
            />
          </div>

          {/* ── Sidebar ── */}
          <BlogPostSidebar relatedPosts={relatedPosts} />
        </div>
      </section>
      
      <div id="faq-section">
        {faqs.length > 0 && <FAQSection hideImage faqs={faqs} title={faqsTitle} />}
      </div>

      <Footer />
    </>
  );
}