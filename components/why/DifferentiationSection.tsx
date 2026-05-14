// components/why/DifferentiationSection.tsx
"use client";

import React from "react";
import { Heart, Target, Users, Sparkles } from "lucide-react";

const items = [
  {
    icon: Heart,
    color: "#F97316",
    bg: "rgba(249,115,22,0.12)",
    title: "Not just content — guided learning experience",
    desc: "Every lesson is crafted with care, combining content with mentorship and support.",
  },
  {
    icon: Target,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Focus on results, not just completion",
    desc: "We measure real understanding and skill development, not just finished modules.",
  },
  {
    icon: Users,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Designed for both students and parents",
    desc: "Transparent insights that keep everyone aligned and informed about progress.",
  },
  {
    icon: Sparkles,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    title: "Simple UI, powerful outcomes",
    desc: "Clean, intuitive interface that makes complex learning feel effortless.",
  },
];

export const DifferentiationSection = () => {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Our Difference
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
              What Makes SkillSnap
              <br className="hidden sm:block" /> Different?
            </h2>
          </div>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-sm lg:text-right leading-relaxed">
            We're not just another EdTech platform — we're a system built around real outcomes.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="flex flex-col gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  border: "1px solid #E8ECF4",
                  background: "white",
                }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: item.bg }}
                >
                  <Icon size={19} style={{ color: item.color }} />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#6B7280] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Colored bottom accent */}
                <div
                  className="h-0.5 w-8 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                  style={{ background: item.color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};