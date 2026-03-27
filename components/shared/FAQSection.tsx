"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const kidImage = "/assets/faq-boy.png";

export interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "Is Skillsnap suitable for my child's grade and level?",
    answer:
      "Yes. Our learning paths are personalized based on the student's class, learning speed, and understanding level.",
  },
  {
    question: "How is Skillsnap different from tuition or other learning apps?",
    answer:
      "We combine structured learning, smart practice, and mentorship to ensure real progress — not just video lectures.",
  },
  {
    question: "Will my child get downloadable notes and revision material?",
    answer:
      "Yes, every concept includes structured notes and revision-ready material your child can download anytime.",
  },
  {
    question: "How do parents track their child's progress?",
    answer:
      "Parents get real-time insights and progress reports through dedicated dashboards and regular updates.",
  },
  {
    question: "Can I switch plans or cancel anytime?",
    answer:
      "Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your parent dashboard.",
  },
];

interface FAQSectionProps {
  /** Hides the image/circle — used on course detail pages */
  hideImage?: boolean;
  /** Custom FAQ list; falls back to the default home-page FAQs */
  faqs?: FaqItem[];
  /** Heading shown above the accordion (hideImage mode only) */
  title?: string;
}

/* ── Shared accordion ─────────────────────────────────────────── */
function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col">
      {faqs.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="border-b border-[#968DA6] pb-8 mb-8 last:mb-0">
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between gap-4 text-left bg-transparent border-none cursor-pointer p-0"
            >
              <span className="text-[#262626] text-base sm:text-lg lg:text-xl font-normal leading-[30px]">
                {item.question}
              </span>
              <span
                className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors duration-200 ${
                  isOpen ? "border-[#FF5E54]" : "border-[#968DA6]"
                }`}
              >
                {isOpen ? (
                  <ChevronUp size={15} className="text-[#FF5E54]" strokeWidth={1.5} />
                ) : (
                  <ChevronDown size={15} className="text-[#968DA6]" strokeWidth={1.5} />
                )}
              </span>
            </button>

            {isOpen && item.answer && (
              <p className="mt-2 text-[#474967] text-sm sm:text-base leading-6 font-normal">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Main export ──────────────────────────────────────────────── */
export default function FAQSection({
  hideImage = false,
  faqs = DEFAULT_FAQS,
  title = "Frequently asked questions",
}: FAQSectionProps) {

  /* ── Course-detail variant: no image, centered heading ── */
  if (hideImage) {
    return (
      <section className="w-full overflow-hidden bg-[#F2F2F7] py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-14">
          <h2 className="text-[#262626] text-3xl sm:text-4xl lg:text-[48px] font-bold text-center leading-tight lg:leading-[57.6px]">
            {title}
          </h2>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
    );
  }

  /* ── Home-page variant: image on left, text on right ── */
  return (
    <section className="w-full overflow-hidden bg-[#F2F2F7] py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-14">

        {/* Left: Circle + Image */}
        <div className="relative flex-shrink-0 flex items-end justify-center w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[440px] lg:h-[440px] bg-[#F2C855] rounded-full" />
          <div className="relative z-10" style={{ clipPath: "inset(0 0 0 0 round 0 0 50% 50%)" }}>
            <img
              src={kidImage}
              alt="Student with skateboard"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* Right: FAQ Content */}
        <div className="flex-1 flex flex-col gap-14 min-w-0">
          <div className="flex flex-col gap-2">
            <p className="text-[#FF5E54] text-xl sm:text-2xl lg:text-[32px] font-bold leading-tight">
              Frequently asked questions
            </p>
            <h2 className="text-[#262626] text-2xl sm:text-3xl lg:text-[48px] font-bold leading-tight">
              One time in high school.
            </h2>
          </div>
          <FaqAccordion faqs={faqs} />
        </div>

      </div>
    </section>
  );
}
