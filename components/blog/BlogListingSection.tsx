"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

/* ── Types ── */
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

interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface BlogListingSectionProps {
  mode: "grouped" | "filtered";
  categories: Category[];
  grouped?: GroupedData[];
  blogs?: BlogPost[];
  pagination?: Pagination;
  initialCategory: string;
  initialSearch: string;
  baseUrl?: string;
}

/* ── Blog Card ── */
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
        src={post.coverImage || "/blogs/blogImage.png"}
        alt={post.title}
        className="w-full rounded-xl object-cover"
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

/* ── Category Section (used in grouped mode) ── */
function CategorySection({ group }: { group: GroupedData }) {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-[#E2E0E5] pb-3">
        <h2 className="text-[#262626] text-2xl font-bold">
          {group.category.name}
        </h2>
        <button
          onClick={() =>
            router.push(`/blog/category/${group.category.slug}`)
          }
          className="text-[#042F87] text-sm font-medium hover:underline"
        >
          View All →
        </button>
      </div>
      <div className="flex flex-wrap gap-6">
        {group.blogs.map((post) => (
          <BlogCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
}

/* ── Pagination Bar ── */
function PaginationBar({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const getPages = (): (number | "...")[] => {
    if (totalPages <= 5)
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 3) return [1, 2, 3, "...", totalPages];
    if (currentPage >= totalPages - 2)
      return [1, "...", totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  };

  return (
    <div className="flex items-center justify-center gap-[11px]">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#EAEAF0] disabled:opacity-40"
        style={{ outline: "1px solid #E2E0E5" }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path
            d="M19.0859 9.2625L13.3609 15L19.0859 20.7375L17.3234 22.5L9.82344 15L17.3234 7.5L19.0859 9.2625Z"
            fill="#262626"
          />
        </svg>
      </button>

      {getPages().map((page, i) =>
        page === "..." ? (
          <div
            key={`dots-${i}`}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white"
            style={{ outline: "1px solid #E2E0E5" }}
          >
            <span className="text-[#666885] text-[17.5px] font-bold">...</span>
          </div>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page as number)}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-base"
            style={{
              outline: `1px solid ${currentPage === page ? "#042F87" : "#E2E0E5"}`,
              color: currentPage === page ? "#042F87" : "#666885",
            }}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-white disabled:opacity-40"
        style={{ outline: "1px solid #E2E0E5" }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path
            d="M19.0859 9.2625L13.3609 15L19.0859 20.7375L17.3234 22.5L9.82344 15L17.3234 7.5L19.0859 9.2625Z"
            fill="#9899B3"
            transform="rotate(180 15 15)"
          />
        </svg>
      </button>
    </div>
  );
}

/* ── Main Section ── */
export default function BlogListingSection({
  mode,
  categories,
  grouped,
  blogs,
  pagination,
  initialCategory,
  initialSearch,
  baseUrl,
}: BlogListingSectionProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(initialSearch);

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });

    // Reset to page 1 when filters change (unless explicitly setting page)
    if (!updates.page) params.delete("page");

    startTransition(() => {
      router.push(`${baseUrl ?? pathname}?${params.toString()}`);
    });
  };

  const handleCategoryClick = (slug: string) => {
    if (slug === "all") {
      // Go back to main blog listing page
      startTransition(() => router.push("/blog"));
    } else {
      // Go to dedicated category page
      startTransition(() => router.push(`/blog/category/${slug}`));
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      updateParams({ search: search || undefined });
    }
  };

  const handlePageChange = (page: number) => {
    updateParams({ page: page.toString() });
  };

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">

        {/* ── Search + Category Pills ── */}
        <div className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Search Blogs... (press Enter)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            className="w-full sm:w-[480px] px-5 py-4 rounded-[10px] text-base text-[#262626] placeholder-[#9899B3] font-normal leading-6 outline-none"
            style={{ outline: "1px solid #E2E0E5" }}
          />

          {/* Dynamic category pills from DB */}
          <div className="flex flex-wrap items-center gap-3">
            {/* All pill */}
            <button
              onClick={() => handleCategoryClick("all")}
              className="px-4 py-2 rounded-3xl text-base font-medium transition-colors"
              style={
                mode === "grouped"
                  ? { background: "#042F87", color: "white" }
                  : { outline: "1px solid #042F87", color: "#042F87", background: "transparent" }
              }
            >
              All
            </button>

            {/* Category pills */}
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => handleCategoryClick(cat.slug)}
                className="px-4 py-2 rounded-3xl text-base font-medium transition-colors"
                style={
                  mode === "filtered" && initialCategory === cat.slug
                    ? { background: "#042F87", color: "white" }
                    : { outline: "1px solid #042F87", color: "#042F87", background: "transparent" }
                }
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* ── Content ── */}
        {isPending ? (
          <p className="text-[#474967] text-base">Loading...</p>
        ) : mode === "grouped" ? (
          /* Grouped mode — show each category with its latest 6 blogs */
          <div className="flex flex-col gap-16">
            {grouped && grouped.length > 0 ? (
              grouped.map((group) => (
                <CategorySection key={group.category._id} group={group} />
              ))
            ) : (
              <p className="text-[#474967] text-base">No blogs found.</p>
            )}
          </div>
        ) : (
          /* Filtered mode — show all blogs of selected category with pagination */
          <div className="flex flex-col gap-10">
            {blogs && blogs.length > 0 ? (
              <div className="flex flex-wrap gap-6">
                {blogs.map((post) => (
                  <BlogCard key={post._id} post={post} />
                ))}
              </div>
            ) : (
              <p className="text-[#474967] text-base">
                No blogs found in this category.
              </p>
            )}

            {pagination && (
              <PaginationBar
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        )}

      </div>
    </section>
  );
}