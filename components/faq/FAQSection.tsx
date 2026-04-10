"use client";

import { useState } from "react";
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

  return (
    <div className="flex items-center justify-center gap-[11px] mt-10">
      
      {/* Prev */}
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#EAEAF0]"
        style={{ outline: "1px solid #E2E0E5" }}
      >
        <svg width="24" height="24" viewBox="0 0 30 30">
          <path d="M19 7L11 15L19 23" stroke="#262626" strokeWidth="2" fill="none" />
        </svg>
      </button>

      {/* Pages */}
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

      {/* Next */}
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

  const itemsPerPage = 5;

  const totalPages = Math.ceil(faqs.length / itemsPerPage);

  const paginatedFaqs = faqs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">

      {/* Search */}
      <div className="mb-8 flex">
        <div className="w-full max-w-2xl border border-gray-200 rounded-full px-5 py-3 flex items-center">
          <input
            placeholder="Search your question..."
            className="w-full outline-none text-sm text-[#262626]"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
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
        {paginatedFaqs.map((item, i) => (
          <FAQItem key={i} q={item.q} a={item.a} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

    </section>
  );
}