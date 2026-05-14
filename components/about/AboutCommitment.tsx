// components/about/AboutCommitment.tsx
"use client";

import React from "react";
import { Monitor, Brain, Target } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const commitments = [
  {
    icon: Monitor,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Focused Learning Environment",
    description:
      "A distraction-free platform designed to help students stay consistent and focused every day.",
  },
  {
    icon: Brain,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    title: "Personalized Guidance",
    description:
      "Every student learns differently — our approach adapts to individual learning needs and pace.",
  },
  {
    icon: Target,
    color: "#F97316",
    bg: "rgba(249,115,22,0.12)",
    title: "Outcome-Driven Approach",
    description:
      "We focus on real improvement — better understanding, stronger concepts, and consistent performance.",
  },
];

export default function AboutCommitment() {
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

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* ── Left: Text ── */}
        <div className="flex-1 flex flex-col gap-10 min-w-0">

          <div className="flex flex-col gap-4">
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
              Our Commitment
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              What Students Can Expect
              <br className="hidden sm:block" /> When They Learn With Us
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base max-w-md leading-relaxed">
              We don't just deliver content — we build a system around each student
              that drives real, consistent progress.
            </p>
          </div>

          {/* Commitment items */}
          <div className="flex flex-col gap-5">
            {commitments.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-5 p-5 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 group"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: item.bg }}
                  >
                    <Icon size={19} style={{ color: item.color }} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-[14px] sm:text-[15px] font-bold text-white leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[12.5px] sm:text-[13px] text-[#94A3B8] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <Link
            href="/contact"
            className="self-start flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold text-[#0B1F4B] transition-all hover:-translate-y-0.5"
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

        {/* ── Right: Image card ── */}
        <div className="relative flex-shrink-0 w-full max-w-sm lg:max-w-md">

          {/* Main image */}
          <div
            className="relative w-full rounded-3xl overflow-hidden"
            style={{
              aspectRatio: "4/5",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.25)",
            }}
          >
            <img
              src="/assets/about/commitment-kid-1.jpg"
              alt="Student learning"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Floating stat card */}
          <div
            className="absolute -bottom-5 -right-5 flex items-center gap-3 px-4 py-3 rounded-2xl"
            style={{
              background: "white",
              border: "1px solid #E8ECF4",
              boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(52,211,153,0.12)" }}
            >
              <Target size={18} style={{ color: "#34D399" }} />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#1C2333]">4.9★ Average Rating</p>
              <p className="text-[11px] text-[#6B7280]">From 10,000+ students</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}