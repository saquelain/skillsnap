"use client";

import { useState, useMemo } from "react";
import FAQItem from "./FAQItem";

/* ── Tabs ── */
const tabs = [
  "General Questions",
  "Courses & Content",
  "Pricing & Access",
  "Account & Usage",
  "Technical Support",
  "Parents Section",
];

/* ── FAQs ── */
const faqs = [
  { q: "Is Skillsnap suitable for my child's grade and level?", a: "Yes. Our learning paths are personalized based on the student's class, learning speed, and understanding level." },
  { q: "How is Skillsnap different from tuition or other learning apps?", a: "Skillsnap focuses on adaptive learning, interactive content, and personalized progress tracking instead of traditional one-size-fits-all teaching." },
  { q: "Will my child get downloadable notes and revision material?", a: "Yes, students receive downloadable notes, practice worksheets, and revision materials for better learning." },
  { q: "How do parents track their child's progress?", a: "Parents can track progress through dashboards, performance reports, and regular updates." },
  { q: "What subjects are covered in the Skillsnap program?", a: "We cover core academic subjects along with skill-based learning modules depending on the student's grade." },
  { q: "Are there any live sessions or interactive components?", a: "Yes, Skillsnap includes live sessions, quizzes, and interactive learning activities." },
  { q: "Can parents communicate with instructors directly?", a: "Yes, parents can connect with instructors for feedback and support." },
  { q: "Is there a free trial or demo available for new users?", a: "Yes, we offer demo sessions so you can experience the platform before subscribing." },
  { q: "What age group is Skillsnap designed for?", a: "Skillsnap is designed for school students across multiple grades." },
  { q: "How does Skillsnap ensure the quality of its content?", a: "All content is created and reviewed by experienced educators and subject experts." },
  { q: "What payment options are available for subscriptions?", a: "We support multiple payment options including cards, UPI, and net banking." },
];

/* ── Pagination Component ── */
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

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-[11px] mt-10">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#EAEAF0]"
        style={{ outline: "1px solid #E2E0E5" }}
      >
        <svg width="24" height="24" viewBox="0 0 30 30">
          <path d="M19 7L11 15L19 23" stroke="#262626" strokeWidth="2" fill="none" />
        </svg>
      </button>

      {getPages().map((page, i) =>
        page === "..." ? (
          <div
            key={i}
            className="w-10 h-10 flex items-center justify-center rounded-lg"
            style={{ outline: "1px solid #E2E0E5" }}
          >
            ...
          </div>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page as number)}
            className="w-10 h-10 flex items-center justify-center rounded-lg"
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
        <svg width="24" height="24" viewBox="0 0 30 30">
          <path d="M11 7L19 15L11 23" stroke="#9899B3" strokeWidth="2" fill="none" />
        </svg>
      </button>
    </div>
  );
}

/* ── Main Component ── */
export default function FAQSection() {
  const [activeTab, setActiveTab] = useState("General Questions");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const itemsPerPage = 5;

  // Filter FAQs based on search query (case-insensitive, matches q or a)
  const filteredFaqs = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return faqs;
    return faqs.filter(
      (item) =>
        item.q.toLowerCase().includes(trimmed) ||
        item.a.toLowerCase().includes(trimmed)
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredFaqs.length / itemsPerPage);

  const paginatedFaqs = filteredFaqs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to page 1 when search changes
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // Reset to page 1 when tab changes
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">

      {/* Search */}
      <div className="mb-8 flex">
        <div className="w-full max-w-2xl border border-gray-200 rounded-full px-5 py-3 flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#9899B3" strokeWidth="2" />
            <path d="M16.5 16.5L21 21" stroke="#9899B3" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search your question..."
            className="w-full outline-none text-sm text-[#262626] placeholder:text-[#9899B3]"
          />
          {searchQuery && (
            <button
              onClick={() => { setSearchQuery(""); setCurrentPage(1); }}
              className="text-[#9899B3] hover:text-[#262626] transition-colors text-lg leading-none"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`px-5 py-2 rounded-full text-sm border transition-all duration-200
              ${
                activeTab === tab
                  ? "bg-[#042F87] text-white border-[#042F87]"
                  : "text-[#042F87] border-[#042F87] hover:bg-[#042F87] hover:text-white"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* FAQ List */}
      <div className="p-2 sm:p-4">
        {paginatedFaqs.length > 0 ? (
          paginatedFaqs.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))
        ) : (
          <p className="text-center text-[#9899B3] py-10 text-sm">
            No results found for &quot;{searchQuery}&quot;
          </p>
        )}
      </div>

      {/* Search result count when filtering */}
      {searchQuery && filteredFaqs.length > 0 && (
        <p className="text-center text-xs text-[#9899B3] mt-2">
          {filteredFaqs.length} result{filteredFaqs.length !== 1 ? "s" : ""} found
        </p>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </section>
  );
}