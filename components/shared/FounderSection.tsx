// components/shared/FounderSection.tsx
"use client";

import React from "react";
import { Quote, ArrowRight } from "lucide-react";
import Link from "next/link";

const founder = "/assets/founder.png";

export default function FounderSection() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* ── Left: Image ── */}
        <div className="relative flex-shrink-0 w-full max-w-xs lg:max-w-sm">

          {/* Main image */}
          <div
            className="relative w-full rounded-3xl overflow-hidden"
            style={{
              aspectRatio: "3/4",
              border: "1px solid #E8ECF4",
              boxShadow: "0 16px 48px rgba(11,31,75,0.10)",
            }}
          >
            <img
              src={founder}
              alt="Aryan Aneja — Founder, SkillSnap Learning"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Floating name card */}
          <div
            className="absolute -bottom-5 -right-5 px-4 py-3 rounded-2xl"
            style={{
              background: "#0B1F4B",
              boxShadow: "0 8px 24px rgba(11,31,75,0.20)",
            }}
          >
            <p className="text-[13px] font-bold text-white">Aryan Aneja</p>
            <p className="text-[11px] text-[#94A3B8] mt-0.5">Founder, SkillSnap Learning</p>
          </div>

        </div>

        {/* ── Right: Text ── */}
        <div className="flex-1 flex flex-col gap-7 min-w-0">

          <div className="flex flex-col gap-4">
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
              About the Founder
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
              Education Should Not Be
              <br className="hidden sm:block" /> One-Size-Fits-All
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">
              We design learning paths tailored to each student's individual strengths
              and potential — considering more than just their age or grade level.
              Our approach ensures every learner receives the support and challenges
              they need to thrive and grow at their own pace.
            </p>
          </div>

          {/* Quote block */}
          <div
            className="relative p-6 rounded-2xl"
            style={{
              background: "rgba(26,58,143,0.04)",
              border: "1px solid #E8ECF4",
            }}
          >
            <Quote
              size={28}
              className="absolute top-4 right-4 opacity-10"
              style={{ color: "#1A3A8F" }}
            />
            <p className="text-[14px] sm:text-[15px] text-[#1C2333] font-medium leading-relaxed italic">
              "We believe success is not just marks — but confidence, understanding,
              and growth that lasts a lifetime."
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div
                className="w-8 h-0.5 rounded-full"
                style={{ background: "#FF6B2C" }}
              />
              <span className="text-[12px] font-bold text-[#FF6B2C] uppercase tracking-widest">
                Aryan Aneja
              </span>
            </div>
          </div>

          {/* CTA */}
          <Link
            href="/contact"
            className="self-start flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold text-white transition-all hover:-translate-y-0.5"
            style={{
              background: "#1A3A8F",
              boxShadow: "0 2px 12px rgba(26,58,143,0.30)",
              textDecoration: "none",
            }}
          >
            Talk to Our Team
            <ArrowRight size={15} />
          </Link>

        </div>
      </div>
    </section>
  );
}