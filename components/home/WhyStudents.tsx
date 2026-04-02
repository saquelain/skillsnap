import React, { useState } from "react";
import { FlaskConical } from "lucide-react";

const problemsData = [
  {
    title: "No Clear Direction",
    desc: "Students don’t know what to study next or how to plan effectively.",
  },
  {
    title: "Inconsistent Routine",
    desc: "Without structure, consistency breaks and progress slows down.",
  },
  {
    title: "Unresolved Doubts",
    desc: "Doubts pile up and create gaps in understanding.",
  },
  {
    title: "Random Practice",
    desc: "Practicing without strategy leads to poor results.",
  },
  {
    title: "Low Motivation",
    desc: "Traditional learning feels boring and hard to stick with.",
  },
];

export default function WhyStudents() {
  const [activeIndex, setActiveIndex] = useState<number | null>(1);

  const handleClick = (index: number | null) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f3f3f5] w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-800 mb-4">
          Why Students Struggle Today?
        </h2>
        <p className="text-gray-500 text-sm sm:text-base">
          It’s not about hard work — it’s about the wrong approach.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto">
        
        {/* equal height grid */}
        <div className="flex gap-5 overflow-x-auto lg:grid lg:grid-cols-5 scrollbar-hide">
          
          {problemsData.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className={`
                  min-w-[260px] sm:min-w-[280px] lg:min-w-0
                  rounded-3xl
                  p-6 sm:p-7 cursor-pointer
                  transition-all duration-300
                  border
                  flex flex-col h-full min-h-[220px]  /* ✅ FIX HEIGHT */
                  ${
                    isActive
                      ? "bg-blue-900 text-white border-blue-900 shadow-lg"
                      : "bg-white text-gray-800 border-gray-200 hover:shadow-md"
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

                {/* Content wrapper for spacing */}
                <div className="flex flex-col flex-grow">
                  <h3
                    className={`font-semibold text-base sm:text-lg mb-2 ${
                      isActive ? "text-white" : "text-gray-800"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isActive ? "text-gray-200" : "text-gray-500"
                    }`}
                  >
                    {item.desc}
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