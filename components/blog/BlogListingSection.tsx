import React from "react";
import Link from "next/link";
import BlogCategoryFilter from "./BlogCategoryFilter";
import { ArrowRight } from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────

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

// ── Blog Card ─────────────────────────────────────────────────────────────────

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-xl overflow-hidden transition-all duration-200 hover:shadow-md"
      style={{
        background: "white",
        border: "1px solid #EBEBEB",
        textDecoration: "none",
      }}
    >
      {/* Image */}
      <div className="w-full flex-shrink-0" style={{ height: 160 }}>
        <img
          src={post.coverImage || "/skillsnap-logo.svg"}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 p-3.5">
        <h3
          className="text-[14px] font-bold leading-snug line-clamp-2 transition-colors duration-150 group-hover:text-[#1A3A8F]"
          style={{ color: "#1C2333" }}
        >
          {post.title}
        </h3>
        <p
          className="text-[12px] leading-relaxed line-clamp-2"
          style={{ color: "#6B7280" }}
        >
          {post.excerpt}
        </p>
      </div>
    </Link>
  );
}

// ── Category Section ──────────────────────────────────────────────────────────

function CategorySection({ group }: { group: GroupedData }) {
  return (
    <div className="flex flex-col gap-5">

      {/* Header */}
      <div className="flex items-center gap-4 pb-3" style={{ borderBottom: "1.5px solid #E8ECF4" }}>
        <h2
          className="text-[17px] sm:text-[19px] font-bold flex-shrink-0"
          style={{ color: "#1C2333" }}
        >
          {group.category.name}
        </h2>
        <div className="flex-1" />
        <Link
          href={`/blog?category=${group.category.slug}`}
          className="flex items-center gap-1 text-[12px] font-semibold flex-shrink-0 transition-colors hover:text-[#1A3A8F]"
          style={{ color: "#9CA3AF", textDecoration: "none" }}
        >
          View all <ArrowRight size={12} />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {group.blogs.map((post) => (
          <BlogCard key={post._id} post={post} />
        ))}
      </div>

    </div>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────

export default function BlogListingSection({
  categories,
  initialGrouped,
}: BlogListingSectionProps) {
  return (
    <section className="w-full py-8 sm:py-12 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">

        <BlogCategoryFilter categories={categories} />

        <div id="initial-blogs" className="flex flex-col gap-12">
          {initialGrouped.length > 0 ? (
            initialGrouped.map((group) => (
              <CategorySection key={group.category._id} group={group} />
            ))
          ) : (
            <p className="text-[14px]" style={{ color: "#6B7280" }}>
              No blogs found.
            </p>
          )}
        </div>

      </div>
    </section>
  );
}