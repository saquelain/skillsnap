"use client";

import React from "react";
import Link from "next/link";
import BlogCounselingForm from "@/components/blog/BlogCounselingForm";

interface RelatedPost {
  slug: string;
  title: string;
}

interface BlogPostSidebarProps {
  relatedPosts?: RelatedPost[];
}

export default function BlogPostSidebar({ relatedPosts = [] }: BlogPostSidebarProps) {
  const posts = relatedPosts.slice(0, 6);

  return (
    <aside className="w-full lg:w-[300px] xl:w-[320px] shrink-0 lg:sticky lg:top-10 self-start flex flex-col gap-8">
      {posts.length > 0 && (
        <div className="flex flex-col gap-0">
          <h3 className="text-[#042F87] text-xl font-bold pb-3"
            style={{ borderBottom: "2px solid #042F87" }}>
            Recent Posts
          </h3>
          <div className="flex flex-col">
            {posts.map((post, i) => (
            <React.Fragment key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="text-[#262626] text-sm font-medium leading-snug hover:text-[#042F87] transition-colors py-4"
              >
                {post.title}
              </Link>
              {i < posts.length - 1 && (
                <hr className="border-[#E2E0E5]" />
              )}
            </React.Fragment>
          ))}
          </div>
        </div>
      )}
      <BlogCounselingForm />
    </aside>
  );
}