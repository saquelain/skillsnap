"use client";

import React, { useState } from "react";
import Link from "next/link";

/* ── Types ── */
interface BlogPost {
  id: string;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  category: "featured" | "new" | "hot" | "all";
}

/* ── Data ── */
const ALL_BLOGS: BlogPost[] = [
  {
    id: "1",
    slug: "cultivating-curiosity",
    date: "December 12, 2023",
    title: "Cultivating Curiosity: The Key to Kids' Success",
    excerpt: "As technology shapes the future, modern education transforms how kids learn, fostering creativity, adaptability, and essential skills for a changing world...",
    image: "/blogs/blogImage.png",
    category: "featured",
  },
  {
    id: "2",
    slug: "rise-of-environmental-education",
    date: "January 5, 2024",
    title: "The Rise of Environmental Education",
    excerpt: "With climate change at the forefront, schools are integrating environmental studies into their curriculums, encouraging students to become stewards of the planet...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "3",
    slug: "role-of-play-in-learning",
    date: "February 15, 2024",
    title: "The Role of Play in Learning",
    excerpt: "Research shows that play is essential for children's social, emotional, and cognitive development, leading to innovative teaching methods that emphasize playful learning...",
    image: "/blogs/blogImage.png",
    category: "hot",
  },
  {
    id: "4",
    slug: "harnessing-technology-personalized-learning",
    date: "March 30, 2024",
    title: "Harnessing Technology for Personalized Learning",
    excerpt: "Technology is enabling personalized learning experiences, allowing students to learn at their own pace and according to their unique interests and needs...",
    image: "/blogs/blogImage.png",
    category: "featured",
  },
  {
    id: "5",
    slug: "importance-of-mental-health-in-schools",
    date: "April 22, 2024",
    title: "The Importance of Mental Health in Schools",
    excerpt: "As awareness grows, schools are implementing mental health programs to support students, recognizing the critical link between mental wellness and academic success...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "6",
    slug: "fostering-diversity-inclusive-education",
    date: "May 18, 2024",
    title: "Fostering Diversity Through Inclusive Education",
    excerpt: "Inclusion initiatives are reshaping classrooms, creating environments where every student feels valued and empowered to contribute to their learning community...",
    image: "/blogs/blogImage.png",
    category: "hot",
  },
  {
    id: "7",
    slug: "impact-of-global-learning-experiences",
    date: "June 10, 2024",
    title: "The Impact of Global Learning Experiences",
    excerpt: "Studying abroad or participating in exchange programs broadens perspectives and enhances students' understanding of global citizenship...",
    image: "/blogs/blogImage.png",
    category: "featured",
  },
  {
    id: "8",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "9",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "10",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "11",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "12",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "13",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "14",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "15",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
  {
    id: "16",
    slug: "building-resilience-through-education",
    date: "July 25, 2024",
    title: "Building Resilience Through Education",
    excerpt: "Teaching resilience helps students navigate challenges, fostering a growth mindset that prepares them for future hurdles in life and career...",
    image: "/blogs/blogImage.png",
    category: "new",
  },
];

const TABS = ["All", "Featured", "New", "Hot"] as const;
type Tab = typeof TABS[number];

const POSTS_PER_PAGE = 6;

/* ── Blog Card ── */
function BlogCard({ post }: { post: BlogPost }) {
  return (
    <div
      className="flex flex-col gap-5 p-4 bg-white rounded-3xl"
      style={{ outline: "1px solid #E2E0E5", flex: "1 1 0", minWidth: "340px", maxWidth: "calc(25% - 18px)" }}
    >
      {/* Image */}
      <img
        src={post.image}
        alt={post.title}
        className="w-full rounded-xl object-cover"
        style={{ height: "222px" }}
      />

      {/* Text */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4">
          <span className="text-[#666885] text-base font-normal leading-6">
            {post.date}
          </span>
          <div className="flex flex-col gap-3">
            <h3 className="text-[#262626] text-[28px] font-bold leading-[33.6px]">
              {post.title}
            </h3>
            <p className="text-[#474967] text-base font-normal leading-6">
              {post.excerpt}
            </p>
          </div>
        </div>
        <Link
          href={`/blog/${post.slug}`}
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
      {/* Prev */}
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#EAEAF0]"
        style={{ outline: "1px solid #E2E0E5" }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path d="M19.0859 9.2625L13.3609 15L19.0859 20.7375L17.3234 22.5L9.82344 15L17.3234 7.5L19.0859 9.2625Z" fill="#262626" />
        </svg>
      </button>

      {/* Pages */}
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

      {/* Next */}
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-white"
        style={{ outline: "1px solid #E2E0E5" }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path d="M11.0508 9.2625L16.7758 15L11.0508 20.7375L12.8133 22.5L20.3133 15L12.8133 7.5L11.0508 9.2625Z" fill="#9899B3" />
        </svg>
      </button>
    </div>
  );
}

/* ── Main Section ── */
export default function BlogListingSection() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = ALL_BLOGS.filter((post) => {
    const matchesTab = activeTab === "All" || post.category === activeTab.toLowerCase();
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const paginated = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">

        {/* ── Search + Tabs ── */}
        <div className="flex flex-col gap-6">
          {/* Search */}
          <input
            type="text"
            placeholder="Search Blogs..."
            value={search}
            onChange={handleSearch}
            className="w-full sm:w-[480px] px-5 py-4 rounded-[10px] text-base text-[#262626] placeholder-[#9899B3] font-normal leading-6 outline-none"
            style={{ outline: "1px solid #E2E0E5" }}
          />

          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-4">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className="px-4 py-2 rounded-3xl text-lg font-medium leading-[27px] transition-colors"
                style={
                  activeTab === tab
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
        {paginated.length > 0 ? (
          <div className="flex flex-wrap gap-10">
            {paginated.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-[#474967] text-base">No blogs found.</p>
        )}

        {/* ── Pagination ── */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />

      </div>
    </section>
  );
}