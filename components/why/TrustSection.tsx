// components/why/TrustSection.tsx
"use client";

import React from "react";
import { ShieldCheck, Star, Clock, Heart } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Safe Learning Environment",
    desc: "Child-safe content with strict privacy protection at every level.",
  },
  {
    icon: Star,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    title: "Expert Content",
    desc: "Curated by experienced education experts and qualified teachers.",
  },
  {
    icon: Clock,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Continuous Improvement",
    desc: "Regular platform updates driven by student and parent feedback.",
  },
  {
    icon: Heart,
    color: "#F97316",
    bg: "rgba(249,115,22,0.12)",
    title: "Positive Feedback",
    desc: "Loved and trusted by thousands of families across the country.",
  },
];

export const TrustSection = () => {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#F8F9FC" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, rgba(26,58,143,0.04) 0%, transparent 50%),
                  radial-gradient(circle at 20% 80%, rgba(255,107,44,0.04) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Why Parents Trust Us
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
              Trusted by Parents,
              <br className="hidden sm:block" /> Loved by Students
            </h2>
          </div>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-sm lg:text-right leading-relaxed">
            Building confidence through safe, effective, and engaging learning.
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
                  background: "white",
                  border: "1px solid #E8ECF4",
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

        {/* CTA */}
        <div className="flex justify-center">
          <Link
            href="/contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold text-[#0B1F4B] transition-all hover:-translate-y-0.5"
            style={{
              background: "#FF6B2C",
              boxShadow: "0 2px 12px rgba(255,107,44,0.35)",
              textDecoration: "none",
            }}
          >
            Get Free Demo
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
};