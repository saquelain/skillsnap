import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogPostHero from "@/components/blog/BlogPostHero";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";
import { getNewsBySlug, getNewsList } from "@/lib/api";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let news = null;
  let latestNews: any[] = [];

  try {
    news = await getNewsBySlug(slug);
  } catch (error) {
    notFound();
  }

  try {
    const data = await getNewsList({ limit: 3 });
    latestNews = data.news.filter((n: any) => n.slug !== slug);
  } catch (error) {
    console.error("Failed to fetch latest news:", error);
  }

  const relatedPosts = (news.relatedNews || []).map((item: any) => ({
    slug: item.slug,
    date: new Date(item.publishedAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    title: item.title,
    excerpt: item.excerpt,
    image: item.coverImage || "/blogs/blogImage.png",
    linkLabel: "Read More",
    baseUrl: "/news",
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
        title={news.title}
        category={news.category}
        tags={news.tags || []}
      />
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <div className="flex-1 min-w-0">
            <BlogPostContent
              title={news.title}
              content={news.content || ""}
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