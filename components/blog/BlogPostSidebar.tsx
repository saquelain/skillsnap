"use client";

import React from "react";
import Link from "next/link";

interface NewsItem {
  title: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  image: string;
}

interface RelatedPost {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  linkLabel?: string;
  baseUrl?: string;
}

interface BlogPostSidebarProps {
  newsItems?: NewsItem[];
  relatedPosts?: RelatedPost[];
}

export default function BlogPostSidebar({ newsItems = [], relatedPosts = [] }: BlogPostSidebarProps) {
  return (
    <div className="flex flex-col gap-10 w-full lg:w-[380px] shrink-0">

      {/* ── Latest News Feed ── */}
      {newsItems.length > 0 && (
        <div className="flex flex-col gap-6">
          <h3 className="text-[#262626] text-2xl font-bold leading-snug">
            Latest news feed
          </h3>
          <div className="flex flex-col gap-6">
            {newsItems.map((item, i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex flex-col gap-1 flex-1">
                    <p className="text-[#262626] text-base font-semibold leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[#474967] text-sm font-normal leading-5">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs text-[#262626]"
                          style={{ outline: "1px solid #E2E0E5" }}
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="text-[#666885] text-xs ml-auto">{item.readTime}</span>
                    </div>
                  </div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                </div>
                {i < newsItems.length - 1 && <hr className="border-[#E2E0E5]" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Related Blog ── */}
      {relatedPosts.length > 0 && (
        <div className="flex flex-col gap-6">
          <h3 className="text-[#262626] text-2xl font-bold leading-snug">
            Related Blog
          </h3>
          <div className="flex flex-col gap-6">
            {relatedPosts.map((post) => (
              <div key={post.slug} className="flex flex-col gap-3 p-4 rounded-2xl" style={{ outline: "1px solid #E2E0E5" }}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[180px] rounded-xl object-cover"
                />
                <span className="text-[#666885] text-sm">{post.date}</span>
                <h4 className="text-[#262626] text-lg font-bold leading-snug">{post.title}</h4>
                <p className="text-[#474967] text-sm font-normal leading-5 line-clamp-2">{post.excerpt}</p>
                <Link
                  href={`${post.baseUrl ?? "/blog"}/${post.slug}`}
                  className="text-[#FE6006] text-sm font-medium underline"
                >
                  {post.linkLabel ?? "Explore Further"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}