"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────

export interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "Is SkillSnap suitable for my child's grade and level?",
    answer:
      "Yes. Our learning paths are personalized based on the student's class, learning speed, and understanding level. Whether your child is in Class 6 or preparing for Class 10 boards, we have a structured plan that fits.",
  },
  {
    question: "How is SkillSnap different from tuition or other learning apps?",
    answer:
      "We combine structured learning, smart practice, and mentorship to ensure real progress — not just video lectures. Every student gets a clear plan, targeted practice, live doubt support, and parent progress reports.",
  },
  {
    question: "Will my child get downloadable notes and revision material?",
    answer:
      "Yes, every concept includes structured notes and revision-ready material your child can download anytime. No scrambling before exams — everything is organized and ready to go.",
  },
  {
    question: "How do parents track their child's progress?",
    answer:
      "Parents get real-time insights and progress reports through dedicated dashboards and regular updates. You'll always know exactly where your child stands and what needs attention.",
  },
  {
    question: "Can I switch plans or cancel anytime?",
    answer:
      "Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your parent dashboard — no questions asked, no hidden fees.",
  },
];

// ── Props ─────────────────────────────────────────────────────────────────────

interface FAQSectionProps {
  faqs?: FaqItem[];
  title?: string;
  subtitle?: string;
  hideImage?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function FAQSection({
  faqs = DEFAULT_FAQS,
  title = "Frequently Asked Questions",
  subtitle = "Everything parents and students want to know before getting started.",
  hideImage,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="w-full bg-white pt-6 pb-16 sm:pt-8 sm:pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          {/* <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
            FAQs
          </span> */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1C2333] mb-3 leading-tight">
            {title}
          </h2>
          {/* <p className="text-[#6B7280] text-sm sm:text-base max-w-md mx-auto">
            {subtitle}
          </p> */}
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-2xl overflow-hidden transition-all duration-200"
                style={{
                  border: isOpen ? "1.5px solid #1A3A8F" : "1.5px solid #E8ECF4",
                  boxShadow: isOpen ? "0 4px 20px rgba(26,58,143,0.08)" : "none",
                }}
              >
                {/* Question row */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left bg-transparent border-none cursor-pointer"
                  style={{ background: isOpen ? "#F8FAFF" : "white" }}
                >
                  <span
                    className="text-[14px] sm:text-[15px] font-semibold leading-snug transition-colors duration-200"
                    style={{ color: isOpen ? "#1A3A8F" : "#1C2333" }}
                  >
                    {item.question}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200"
                    style={{
                      background: isOpen ? "#1A3A8F" : "#F3F4F6",
                    }}
                  >
                    {isOpen
                      ? <Minus size={13} style={{ color: "white" }} />
                      : <Plus  size={13} style={{ color: "#6B7280" }} />
                    }
                  </div>
                </button>

                {/* Answer */}
                {isOpen && (
                  <div
                    className="px-5 sm:px-6 pb-5"
                    style={{
                      background: "#F8FAFF",
                      animation: "ssFaqIn 0.18s ease",
                    }}
                  >
                    {/* Divider */}
                    <div className="h-px mb-4" style={{ background: "#E8ECF4" }} />
                    <div
                      className="prose prose-sm max-w-none text-[13px] sm:text-[14px] text-[#4B5563] leading-relaxed
                        [&_p]:my-2 [&_a]:text-blue-600 [&_a]:underline
                        [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-1
                        [&_strong]:font-semibold [&_h3]:font-semibold [&_h4]:font-semibold"
                      dangerouslySetInnerHTML={{ __html: item.answer }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl"
          style={{ background: "#F8F9FC", border: "1px solid #E8ECF4" }}
        >
          <div>
            <p className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] mb-0.5">
              Still have questions?
            </p>
            <p className="text-[12.5px] sm:text-[13px] text-[#6B7280]">
              Talk to our academic mentors — we're happy to help.
            </p>
          </div>
          <a
            href="/contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13.5px] font-bold text-white flex-shrink-0 transition-all hover:-translate-y-0.5"
            style={{
              background: "#1A3A8F",
              boxShadow: "0 2px 10px rgba(26,58,143,0.25)",
              textDecoration: "none",
            }}
          >
            Contact Us →
          </a>
        </div>

      </div>

      <style>{`
        @keyframes ssFaqIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </section>
  );
}