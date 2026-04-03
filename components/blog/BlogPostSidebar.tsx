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
        <div className="flex flex-col gap-6 p-5 rounded-2xl" style={{ outline: "1px solid #E2E0E5" }}>
          <h3 className="text-[#262626] text-2xl font-bold leading-snug">
            Latest news feed
          </h3>
          <div className="flex flex-col gap-6">
            {newsItems.map((item, i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="flex items-start gap-8" style={{ outline: "1px solid #EAEAF0", borderRadius: "8px", padding: "8px" }}>
                  <div className="flex flex-col gap-4 flex-1">
                    <div className="flex flex-col gap-2">
                      <p className="text-[#262626] text-base font-medium leading-6">
                        {item.title}
                      </p>
                      <p className="text-[#474967] text-xs font-normal leading-[18px]">
                        {item.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-full text-xs text-[#262626] bg-[#F9F9FB]"
                          style={{ outline: "1px solid #042F87" }}
                        >
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 2 && (
                        <span
                          className="px-2 py-1 rounded-full text-xs text-[#262626] bg-[#F9F9FB]"
                          style={{ outline: "1px solid #042F87" }}
                        >
                          +{item.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between items-start shrink-0" style={{ alignSelf: "stretch" }}>
                    <div style={{ width: "80px", height: "80px", position: "relative", borderRadius: "12px", overflow: "hidden", flexShrink: 0 }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ position: "absolute", top: 0, left: 0, width: "80px", height: "80px", objectFit: "cover" }}
                      />
                    </div>
                    <span className="text-[#262626] text-xs text-center leading-[18px]">{item.readTime}</span>
                  </div>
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