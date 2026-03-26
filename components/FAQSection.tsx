import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
const kidImage = "/assets/kid.png";

const faqs = [
  {
    question: "Is Skillsnap suitable for my child's grade and level?",
    answer:
      "Yes. Our learning paths are personalized based on the student's class, learning speed, and understanding level.",
  },
  {
    question: "How is Skillsnap different from tuition or other learning apps?",
    answer:
      "We combine structured learning, smart practice, and mentorship to ensure real progress.",
  },
  {
    question: "Will my child get downloadable notes and revision material?",
    answer:
      "Yes, every concept includes structured notes and revision-ready material.",
  },
  {
    question: "How do parents track their child's progress?",
    answer:
      "Parents get real-time insights and progress reports through dashboards.",
  },
  {
    question: "How do parents track their child's progress?",
    answer:
      "Progress is tracked using analytics and regular performance updates.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="flex justify-center lg:justify-start order-1 lg:order-none">
          <div className="relative flex items-end justify-center w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[560px]">
            {/* Yellow Circle Background */}
            <div className="absolute bottom-0 w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] md:w-[340px] md:h-[340px] lg:w-[400px] lg:h-[400px] bg-yellow-400 rounded-full z-0"></div>

            {/* Image */}
            <img
              src={kidImage}
              alt="kid"
              className="relative z-10 w-[220px] sm:w-[280px] md:w-[320px] lg:w-[380px] xl:w-[420px] object-contain"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="order-2">
          <div className="mb-8">
            <p className="text-red-400 font-semibold text-sm mb-2">
              Frequently asked questions
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              One time in high school.
            </h2>
          </div>

          {/* FAQ List */}
          <div className="space-y-5">
            {faqs.map((item, index) => {
              const isOpen = index === openIndex;

              return (
                <div
                  key={index}
                  className="border-b border-gray-300 pb-5"
                >
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between text-left gap-4"
                  >
                    <span className="text-gray-800 font-medium text-sm sm:text-base md:text-lg">
                      {item.question}
                    </span>

                    <span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-red-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-gray-500 leading-relaxed max-w-xl">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
