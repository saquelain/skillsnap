"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

/* ── Types ── */
interface BlogPost {
  _id: string;
  slug: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  category: "featured" | "new" | "hot";
  tags: string[];
  readTime: string | null;
}

interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface BlogListingSectionProps {
  blogs: BlogPost[];
  pagination: Pagination;
  initialCategory: string;
  initialSearch: string;
  baseUrl?: string;
}

const TABS = ["All", "Featured", "New", "Hot"] as const;
type Tab = typeof TABS[number];

/* ── Blog Card ── */
function BlogCard({ post, baseUrl }: { post: BlogPost; baseUrl: string }) {
  const date = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      className="flex flex-col gap-5 p-4 bg-white rounded-3xl"
      style={{ outline: "1px solid #E2E0E5", flex: "1 1 0", minWidth: "340px", maxWidth: "calc(25% - 18px)" }}
    >
      <img
        src={post.coverImage || "/blogs/blogImage.png"}
        alt={post.title}
        className="w-full rounded-xl object-cover"
        style={{ height: "222px" }}
      />
      <div className="flex flex-col gap-5 flex-1">
        <div className="flex flex-col gap-4 flex-1">
          <span className="text-[#666885] text-base font-normal leading-6">
            {date}
          </span>
          <div className="flex flex-col gap-3">
            <h3 className="text-[#262626] text-[28px] font-bold leading-[33.6px] line-clamp-2">
              {post.title}
            </h3>
            <p className="text-[#474967] text-base font-normal leading-6 line-clamp-3">
              {post.excerpt}
            </p>
          </div>
        </div>
        <Link
          href={`${baseUrl}/${post.slug}`}
          className="text-[#042F87] text-base font-medium leading-6 underline"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}

/* ── Pagination ── */
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const getPages = () => {
    if (totalPages <= 4) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 2) return [1, 2, "...", totalPages - 1, totalPages];
    if (currentPage >= totalPages - 1) return [1, 2, "...", totalPages - 1, totalPages];
    return [currentPage - 1, currentPage, "...", totalPages - 1, totalPages];
  };

  return (
    <div className="flex items-center justify-center gap-[11px]">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#EAEAF0]"
        style={{ outline: "1px solid #E2E0E5" }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path d="M19.0859 9.2625L13.3609 15L19.0859 20.7375L17.3234 22.5L9.82344 15L17.3234 7.5L19.0859 9.2625Z" fill="#262626" />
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
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-white"
        style={{ outline: "1px solid #E2E0E5" }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path d="M19.0859 9.2625L13.3609 15L19.0859 20.7375L17.3234 22.5L9.82344 15L17.3234 7.5L19.0859 9.2625Z" fill="#9899B3" />
        </svg>
      </button>
    </div>
  );
}

/* ── Main Section ── */
export default function BlogListingSection({
  blogs,
  pagination,
  initialCategory,
  initialSearch,
  baseUrl = "/blog",
}: BlogListingSectionProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState(initialSearch);

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    // Always reset to page 1 when filters change
    if (!updates.page) params.delete('page');

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  const activeTab = (initialCategory.charAt(0).toUpperCase() + initialCategory.slice(1)) as Tab;
  const validTab = TABS.includes(activeTab) ? activeTab : "All";

  const handleTabChange = (tab: Tab) => {
    updateParams({
      category: tab === "All" ? undefined : tab.toLowerCase(),
    });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  // Debounce search — trigger URL update on Enter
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
      <div className="max-w-7xl mx-auto flex flex-col gap-20">

        {/* ── Search + Tabs ── */}
        <div className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Search Blogs... (press Enter)"
            value={search}
            onChange={handleSearch}
            onKeyDown={handleSearchKeyDown}
            className="w-full sm:w-[480px] px-5 py-4 rounded-[10px] text-base text-[#262626] placeholder-[#9899B3] font-normal leading-6 outline-none"
            style={{ outline: "1px solid #E2E0E5" }}
          />

          <div className="flex flex-wrap items-center gap-4">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className="px-4 py-2 rounded-3xl text-lg font-medium leading-[27px] transition-colors"
                style={
                  validTab === tab
                    ? { background: "#042F87", color: "white" }
                    : { outline: "1px solid #042F87", color: "#042F87", background: "transparent" }
                }
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ── Blog Grid ── */}
        {isPending ? (
          <p className="text-[#474967] text-base">Loading...</p>
        ) : blogs.length > 0 ? (
          <div className="flex flex-wrap gap-10">
            {blogs.map((post) => (
              <BlogCard key={post._id} post={post} baseUrl={baseUrl} />
            ))}
          </div>
        ) : (
          <p className="text-[#474967] text-base">No blogs found.</p>
        )}

        {/* ── Pagination ── */}
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={handlePageChange}
        />

      </div>
    </section>
  );
}