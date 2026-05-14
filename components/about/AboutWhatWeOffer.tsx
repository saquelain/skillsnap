// components/about/AboutWhatWeOffer.tsx
"use client";

import React from "react";
import { LayoutList, Video, Headphones, Shield } from "lucide-react";

const offerings = [
  {
    icon: LayoutList,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    label: "Structured Courses",
    text: "Clear, chapter-wise learning with step-by-step guidance so students never feel lost.",
  },
  {
    icon: Video,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    label: "Interactive Learning",
    text: "Concept-based videos, quizzes, and practice sessions that make studying engaging.",
  },
  {
    icon: Headphones,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    label: "Personalized Support",
    text: "Small batch focus with doubt-solving support so no student gets left behind.",
  },
  {
    icon: Shield,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    label: "Safe Learning Environment",
    text: "Focused, distraction-free platform designed for consistent, quality study sessions.",
  },
];

export default function AboutWhatWeOffer() {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#0B1F4B" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, rgba(26,58,143,0.6) 0%, transparent 50%),
                            radial-gradient(circle at 20% 80%, rgba(255,107,44,0.06) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              What We Offer
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Everything Students Need
              <br className="hidden sm:block" /> to Learn Better
            </h2>
          </div>
          <p className="text-[#94A3B8] text-sm sm:text-base max-w-sm lg:text-right">
            Not harder — a smarter system built around real student needs.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {offerings.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="flex items-start gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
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
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-white leading-tight">
                    {item.label}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#94A3B8] leading-relaxed">
                    {item.text}
                  </p>
                </div>

                {/* Colored bottom accent */}
                <div
                  className="absolute bottom-0 left-6 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ background: item.color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}