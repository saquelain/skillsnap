import React from "react";
import Link from "next/link";
import BlogCategoryFilter from "./BlogCategoryFilter";

interface Category {
  _id: string;
  name: string;
  slug: string;
}

interface BlogPost {
  _id: string;
  slug: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  tags: string[];
  readTime: string | null;
}

interface GroupedData {
  category: Category;
  blogs: BlogPost[];
}

interface BlogListingSectionProps {
  categories: Category[];
  initialGrouped: GroupedData[];
}

// ── Blog Card (Server) ──
function BlogCard({ post }: { post: BlogPost }) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex flex-col gap-4 p-4 bg-white rounded-3xl hover:shadow-md transition-shadow cursor-pointer"
      style={{
        outline: "1px solid #E2E0E5",
        flex: "1 1 0",
        minWidth: "300px",
        maxWidth: "calc(33.33% - 16px)",
      }}
    >
      <img
        src={post.coverImage || "/blogs/skillsnap-logo.svg"}
        alt={post.title}
        className="w-full rounded-xl object-contain"
        style={{ height: "200px" }}
      />
      <div className="flex flex-col gap-3 flex-1">
        <span className="text-[#666885] text-sm">{date}</span>
        <h3 className="text-[#262626] text-xl font-bold leading-snug line-clamp-2">
          {post.title}
        </h3>
        <p className="text-[#474967] text-sm leading-6 line-clamp-2 flex-1">
          {post.excerpt}
        </p>
        <span className="text-[#042F87] text-sm font-medium underline">
          Read More
        </span>
      </div>
    </Link>
  );
}

// ── Category Section (Server) ──
function CategorySection({ group }: { group: GroupedData }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-[#E2E0E5] pb-3">
        <h2 className="text-[#262626] text-2xl font-bold">
          {group.category.name}
        </h2>
      </div>
      <div className="flex flex-wrap gap-6">
        {group.blogs.map((post) => (
          <BlogCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
}

// ── Main Server Component ──
export default function BlogListingSection({
  categories,
  initialGrouped,
}: BlogListingSectionProps) {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">

        {/* Client component handles category filter + filtered results */}
        <BlogCategoryFilter categories={categories} />

        {/* Server-rendered initial grouped blogs — Googlebot sees all these links */}
        <div id="initial-blogs" className="flex flex-col gap-16">
          {initialGrouped.length > 0 ? (
            initialGrouped.map((group) => (
              <CategorySection key={group.category._id} group={group} />
            ))
          ) : (
            <p className="text-[#474967] text-base">No blogs found.</p>
          )}
        </div>

      </div>
    </section>
  );
}