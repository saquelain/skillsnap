// components/about/AboutWhoWeAre.tsx
"use client";

import React from "react";
import { BookOpen, Route, TrendingUp } from "lucide-react";

const points = [
  {
    icon: BookOpen,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Structured Path",
    desc: "Clear chapter-wise flow so students always know what to study next.",
  },
  {
    icon: Route,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "No Scattered Prep",
    desc: "One platform replacing random YouTube searches and scattered notes.",
  },
  {
    icon: TrendingUp,
    color: "#F97316",
    bg: "rgba(249,115,22,0.12)",
    title: "Real Improvement",
    desc: "Targeted practice that closes gaps instead of just covering syllabus.",
  },
];

export default function AboutWhoWeAre() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* ── Left: Text ── */}
        <div className="flex-1 flex flex-col gap-8 min-w-0">

          <div className="flex flex-col gap-4">
            <span className="text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
              Built to Remove Confusion
              <br className="hidden sm:block" /> from Learning
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed max-w-lg">
              SkillSnap is a structured learning platform designed to help students
              study with clarity and consistency. Instead of random content and scattered
              preparation, we provide a clear path — what to study, when to study,
              and how to improve.
            </p>
          </div>

          {/* Points */}
          <div className="flex flex-col gap-4">
            {points.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-2xl transition-all hover:-translate-y-0.5"
                  style={{
                    background: "rgba(26,58,143,0.03)",
                    border: "1px solid #E8ECF4",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: p.bg }}
                  >
                    <Icon size={18} style={{ color: p.color }} />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#1C2333] mb-1">{p.title}</p>
                    <p className="text-[13px] text-[#6B7280] leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Right: Image card ── */}
        <div className="relative flex-shrink-0 w-full max-w-sm lg:max-w-md">

          {/* Main image */}
          <div
            className="relative w-full rounded-3xl overflow-hidden"
            style={{
              aspectRatio: "4/5",
              border: "1px solid #E8ECF4",
              boxShadow: "0 16px 48px rgba(11,31,75,0.10)",
            }}
          >
            <img
              src="/assets/about/about-kid-2.png"
              alt="Student learning"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Floating stat card */}
          <div
            className="absolute -bottom-5 -left-5 flex items-center gap-3 px-4 py-3 rounded-2xl"
            style={{
              background: "white",
              border: "1px solid #E8ECF4",
              boxShadow: "0 8px 24px rgba(11,31,75,0.10)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(255,107,44,0.12)" }}
            >
              <TrendingUp size={18} style={{ color: "#FF6B2C" }} />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#1C2333]">50,000+ Students</p>
              <p className="text-[11px] text-[#6B7280]">Learning with SkillSnap</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}