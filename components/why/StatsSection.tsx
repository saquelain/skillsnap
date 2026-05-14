// components/why/StatsSection.tsx
"use client";

import React from "react";
import { BarChart3, Target, Brain, Trophy } from "lucide-react";

const stats = [
  {
    icon: BarChart3,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    value: "85%",
    label: "Students show improved performance",
  },
  {
    icon: Target,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    value: "90%",
    label: "Better focus and consistency",
  },
  {
    icon: Brain,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    value: "80%",
    label: "Stronger conceptual understanding",
  },
  {
    icon: Trophy,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    value: "92%",
    label: "Increased confidence in studies",
  },
];

export const StatsSection = () => {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#0B1F4B" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(26,58,143,0.6) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, rgba(255,107,44,0.08) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
            Real Results
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            Real Growth You Can See
          </h2>
          <p className="text-[#94A3B8] text-sm sm:text-base max-w-xl leading-relaxed">
            Measurable results that matter — tracked across thousands of students.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="flex flex-col gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: s.bg }}
                >
                  <Icon size={19} style={{ color: s.color }} />
                </div>

                {/* Value */}
                <div className="flex flex-col gap-1.5">
                  <p
                    className="text-4xl font-extrabold text-white leading-tight tracking-tight"
                  >
                    {s.value}
                  </p>
                  <p className="text-[12.5px] sm:text-[13px] text-[#94A3B8] leading-relaxed">
                    {s.label}
                  </p>
                </div>

                {/* Colored bottom accent */}
                <div
                  className="h-0.5 w-8 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                  style={{ background: s.color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};