import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogPostHero from "@/components/blog/BlogPostHero";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";
import { getBlogBySlug, getNewsList } from "@/lib/api";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let blog = null;
  let latestNews: any[] = [];

  try {
    blog = await getBlogBySlug(slug);
  } catch (error) {
    notFound();
  }

  try {
    const data = await getNewsList({ limit: 3 });
    latestNews = data.news.filter((n: any) => n.slug !== slug);
  } catch (error) {
    console.error("Failed to fetch latest news:", error);
  }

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
    baseUrl: "/blog",
  }));

  const newsItems = latestNews.map((item: any) => ({
    title: item.title,
    excerpt: item.excerpt,
    tags: item.tags || [],
    readTime: item.readTime || "5 min read",
    image: item.coverImage || "/blogs/blogImage.png",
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
              content={blog.content || ""}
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