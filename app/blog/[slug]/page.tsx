import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogPostHero from "@/components/blog/BlogPostHero";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";
import { getBlogBySlug, getBlogs } from "@/lib/api";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let blog = null;
  let latestBlogs: any[] = [];

  try {
    blog = await getBlogBySlug(slug);
  } catch (error) {
    notFound();
  }

  try {
    const data = await getBlogs({ limit: 3 });
    latestBlogs = data.blogs.filter((b: any) => b.slug !== slug);
  } catch (error) {
    console.error("Failed to fetch latest blogs:", error);
  }

  // rest of the file stays exactly the same

  const relatedPosts = (blog.relatedPosts || []).map((post: any) => ({
    slug: post.slug,
    date: new Date(post.publishedAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    title: post.title,
    excerpt: post.excerpt,
    image: post.coverImage || "/blogs/blogImage.png",
    linkLabel: "Explore Further",
  }));

  const newsItems = latestBlogs.map((post: any) => ({
    title: post.title,
    excerpt: post.excerpt,
    tags: post.tags || [],
    readTime: post.readTime || "5 min read",
    image: post.coverImage || "/blogs/blogImage.png",
  }));

  return (
    <>
      <Navbar />
      <BlogPostHero
        title={blog.title}
        category={blog.category}
        tags={blog.tags || []}
      />
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <div className="flex-1 min-w-0">
            <BlogPostContent
              title={blog.title}
              blocks={blog.blocks || []}
            />
          </div>
          <BlogPostSidebar
            newsItems={newsItems}
            relatedPosts={relatedPosts}
          />
        </div>
      </section>
      <Footer />
    </>
  );
}