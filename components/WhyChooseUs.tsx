import React from "react";
import { BarChart3 } from "lucide-react";

const features = [
  {
    title: "Structured Learning Plan",
    desc: "Know exactly what to study every day — no guesswork.",
  },
  {
    title: "Smart Practice System",
    desc: "Focus on weak areas and improve with targeted tests.",
  },
  {
    title: "Instant Doubt Support",
    desc: "Get help anytime so your learning never stops.",
  },
  {
    title: "Engaging Learning Experience",
    desc: "Gamified system that keeps you motivated and consistent.",
  },
  {
    title: "Real Progress Tracking",
    desc: "Clear insights to track improvement and stay on track.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#f5f5f7] w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center mb-14">
        {/* Left */}
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            <span className="text-red-400">Why choose us?</span>
            <br />
            A Smarter Way to <br className="hidden sm:block" /> Learn & Improve
          </h2>
        </div>

        {/* Right */}
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl">
          We take the confusion you face and turn it into clear, easy-to-grasp understanding. We also convert your hard work into real, measurable results, ensuring your path forward is not only smoother but also more rewarding and successful every step of the way.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-5 overflow-x-auto lg:grid lg:grid-cols-5 scrollbar-hide">
          {features.map((item, index) => (
            <div
              key={index}
              className="
                min-w-[260px] sm:min-w-[280px] lg:min-w-0
                bg-white rounded-3xl p-6 sm:p-7
                border border-gray-200
                transition-all duration-300
                hover:shadow-lg hover:-translate-y-1
                flex flex-col h-full min-h-[260px]
              "
            >
              {/* Icon */}
              <div className="mb-5">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-700">
                  <BarChart3 className="text-white w-6 h-6" />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <h3 className="font-semibold text-base sm:text-lg text-gray-900 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {item.desc}
                </p>

                {/* Button */}
                <button className="mt-auto text-sm font-medium text-purple-700 hover:underline text-left">
                  Learn more
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}