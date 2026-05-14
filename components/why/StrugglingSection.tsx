// components/why/StrugglingSection.tsx
"use client";

import React from "react";
import { XCircle, CheckCircle2, Zap, BarChart3, BookOpen, Target, Sparkles, TrendingUp, Brain } from "lucide-react";

const challenges = [
  { icon: Zap,      color: "#F87171", bg: "rgba(248,113,113,0.12)", text: "Lack of engagement in studies" },
  { icon: BarChart3, color: "#F87171", bg: "rgba(248,113,113,0.12)", text: "No clear progress tracking" },
  { icon: BookOpen,  color: "#F87171", bg: "rgba(248,113,113,0.12)", text: "Overwhelming study materials" },
  { icon: Target,    color: "#F87171", bg: "rgba(248,113,113,0.12)", text: "No personalized learning path" },
];

const solutions = [
  { icon: Sparkles,   color: "#60A5FA", bg: "rgba(96,165,250,0.12)",  text: "Interactive and fun learning modules" },
  { icon: TrendingUp, color: "#60A5FA", bg: "rgba(96,165,250,0.12)",  text: "Real-time performance insights" },
  { icon: BookOpen,   color: "#60A5FA", bg: "rgba(96,165,250,0.12)",  text: "Structured and simplified content" },
  { icon: Brain,      color: "#60A5FA", bg: "rgba(96,165,250,0.12)",  text: "Smart, adaptive learning paths" },
];

export default function StrugglingSection() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
            The Problem
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
            Struggling with Traditional Learning?
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-xl leading-relaxed">
            Most students face the same roadblocks — SkillSnap is built to fix every one of them.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Challenges */}
          <div
            className="flex flex-col gap-5 p-6 sm:p-8 rounded-3xl"
            style={{
              border: "1px solid rgba(248,113,113,0.20)",
              background: "rgba(248,113,113,0.03)",
            }}
          >
            <div className="flex items-center gap-3 pb-4"
              style={{ borderBottom: "1px solid rgba(248,113,113,0.12)" }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(248,113,113,0.12)" }}
              >
                <XCircle size={18} style={{ color: "#F87171" }} />
              </div>
              <h3 className="text-[15px] font-bold text-[#1C2333]">Common Challenges</h3>
            </div>

            <div className="flex flex-col gap-3">
              {challenges.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 hover:-translate-x-1"
                    style={{
                      background: "white",
                      border: "1px solid #E8ECF4",
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: item.bg }}
                    >
                      <Icon size={15} style={{ color: item.color }} />
                    </div>
                    <span className="text-[13px] font-medium text-[#4B5563]">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solutions */}
          <div
            className="flex flex-col gap-5 p-6 sm:p-8 rounded-3xl"
            style={{
              border: "1px solid rgba(96,165,250,0.20)",
              background: "rgba(96,165,250,0.03)",
            }}
          >
            <div className="flex items-center gap-3 pb-4"
              style={{ borderBottom: "1px solid rgba(96,165,250,0.12)" }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(96,165,250,0.12)" }}
              >
                <CheckCircle2 size={18} style={{ color: "#60A5FA" }} />
              </div>
              <h3 className="text-[15px] font-bold text-[#1C2333]">SkillSnap Solutions</h3>
            </div>

            <div className="flex flex-col gap-3">
              {solutions.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 hover:translate-x-1"
                    style={{
                      background: "white",
                      border: "1px solid #E8ECF4",
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: item.bg }}
                    >
                      <Icon size={15} style={{ color: item.color }} />
                    </div>
                    <span className="text-[13px] font-medium text-[#4B5563]">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}