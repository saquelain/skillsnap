import React from "react";
import { CheckCircle2 } from "lucide-react";

export const ResponsibilitySection = () => {
  const items = [
    "Encourage supervised learning",
    "Keep login credentials secure",
    "Report unusual activity",
    "Stay involved in your child's learning",
  ];

  return (
    <section className="py-28 px-6 max-w-4xl mx-auto relative">
      {/* subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-50/30 to-transparent pointer-events-none" />

      {/* heading */}
      <div className="text-center mb-16 relative">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Safety is a Shared Responsibility
        </h2>
        <p className="text-gray-400 text-sm mt-3">
          Small actions create a safer learning environment
        </p>
      </div>

      {/* list */}
      <div className="space-y-5 relative">
        {items.map((text, i) => (
          <div
            key={i}
            className="group flex items-center gap-4 bg-white/70 backdrop-blur-md p-5 rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-green-100"
          >
            {/* icon */}
            <div className="bg-green-100 p-2 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <CheckCircle2
                size={18}
                className="text-green-600 transition-transform duration-300 group-hover:rotate-6"
              />
            </div>

            {/* text */}
            <span className="text-sm font-medium text-slate-700 transition-colors duration-200 group-hover:text-green-700">
              {text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};