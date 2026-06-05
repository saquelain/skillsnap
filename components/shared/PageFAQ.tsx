"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface PageFAQProps {
  faqs: FaqItem[];
}

export default function FAQ({ faqs }: PageFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Frequently Asked Questions
      </h2>
      <div className="flex flex-col gap-3">
        {faqs.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className="rounded-2xl overflow-hidden border transition-all duration-200"
              style={{
                border: isOpen ? "1.5px solid #1A3A8F" : "1.5px solid #E8ECF4",
                boxShadow: isOpen ? "0 4px 20px rgba(26,58,143,0.08)" : "none",
              }}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                style={{ background: isOpen ? "#F8FAFF" : "white" }}
              >
                <span
                  className="text-[14px] font-semibold leading-snug"
                  style={{ color: isOpen ? "#1A3A8F" : "#1C2333" }}
                >
                  {item.question}
                </span>
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: isOpen ? "#1A3A8F" : "#F3F4F6" }}
                >
                  {isOpen
                    ? <Minus size={13} color="white" />
                    : <Plus size={13} color="#6B7280" />
                  }
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5" style={{ background: "#F8FAFF" }}>
                  <div className="h-px mb-4" style={{ background: "#E8ECF4" }} />
                  <div
                    className="prose prose-sm max-w-none text-[13px] text-[#4B5563] leading-relaxed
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
    </section>
  );
}