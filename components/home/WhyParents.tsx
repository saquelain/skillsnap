import React, { useState } from "react";
import { FlaskConical } from "lucide-react";

const features = [
  {
    title: "Immersive Skill-Building Sessions",
    description:
      "These sessions are designed to develop real-world competencies through hands-on practice and guided learning.",
  },
  {
    title: "Tailored Learning Experiences",
    description:
      "We deliver tailored learning experiences that adapt to individual strengths and learning needs.",
  },
  {
    title: "Consistent Smart Progress Insights for Parents",
    description:
      "Parents receive consistent, data driven insights to confidently track their child's academic progress.",
  },
  {
    title: "Gamified Learning",
    description:
      "Our modern teaching approach blends visuals, quizzes, and gamified learning for better understanding.",
  },
  {
    title: "24x7 Mentor Support",
    description:
      "Our mentors provide one-on-one support to ensure every learner stays on track with our modern Ed-Tech approach.",
  },
  {
    title: "Downloadable Notes & Smart Revision Material",
    description:
      "Every concept is supported with structured notes and revision-ready resources, helping students revise efficiently and parents stay confident.",
  },
];

export default function SkillSnapSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const handleClick = (index: number | null) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="bg-white w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          Why Parents Trust SkillSnap?
        </h2>
        <p className="text-gray-500 text-sm sm:text-base">
          We balance academic rigour with modern skills.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-5 overflow-x-auto lg:grid lg:grid-cols-3 scrollbar-hide">
          {features.map((feature, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className={`
                  min-w-[260px] sm:min-w-[280px] lg:min-w-0
                  rounded-3xl p-6 sm:p-7 cursor-pointer
                  transition-all duration-300 border
                  flex flex-col h-full min-h-[240px]
                  ${
                    isActive
                      ? "bg-blue-900 text-white border-blue-900 shadow-xl"
                      : "bg-gray-100 text-gray-900 border-gray-200 hover:shadow-md"
                  }
                `}
              >
                {/* Icon */}
                <div className="mb-5">
                  <div
                    className={`w-14 h-14 flex items-center justify-center rounded-full ${
                      isActive ? "bg-orange-400" : "bg-orange-500"
                    }`}
                  >
                    <FlaskConical className="text-white w-6 h-6" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-grow">
                  <h3
                    className={`font-semibold text-base sm:text-lg mb-2 ${
                      isActive ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {feature.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isActive ? "text-gray-200" : "text-gray-600"
                    }`}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}