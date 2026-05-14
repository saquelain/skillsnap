// components/careers/CTASection.jsx
"use client";

import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

const CTASection = () => {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#F8F9FC" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(26,58,143,0.04) 0%, transparent 50%),
                  radial-gradient(circle at 80% 80%, rgba(255,107,44,0.04) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-10">

        {/* Label */}
        <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
          Meet Our Team
        </span>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight text-center">
          We're Building More
          <br className="hidden sm:block" /> Than a Company
        </h2>

        {/* Subtext */}
        <p className="text-[#6B7280] text-sm sm:text-base max-w-xl text-center leading-relaxed -mt-4">
          At SkillSnap, every team member contributes to something bigger
          than themselves — a platform that shapes real futures.
        </p>

        {/* Quote block */}
        <div
          className="relative w-full p-6 sm:p-8 rounded-2xl"
          style={{
            background: "white",
            border: "1px solid #E8ECF4",
          }}
        >
          <Quote
            size={28}
            className="absolute top-4 right-4 opacity-10"
            style={{ color: "1A3A8F" }}
          />
          <p className="text-[15px] sm:text-[16px] text-[#1C2333] font-medium leading-relaxed italic text-center">
            "Great products are built by great teams — and great teams are
            built on trust."
          </p>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div
              className="w-8 h-0.5 rounded-full"
              style={{ background: "#FF6B2C" }}
            />
            <span className="text-[12px] font-bold text-[#FF6B2C] uppercase tracking-widest">
              SkillSnap Team
            </span>
            <div
              className="w-8 h-0.5 rounded-full"
              style={{ background: "#FF6B2C" }}
            />
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#open-positions"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold text-[#0B1F4B] transition-all hover:-translate-y-0.5"
            style={{
              background: "#FF6B2C",
              boxShadow: "0 2px 12px rgba(255,107,44,0.35)",
              textDecoration: "none",
            }}
          >
            View Open Roles
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{
              border: "1.5px solid #1A3A8F",
              color: "#1A3A8F",
              textDecoration: "none",
            }}
          >
            Get in Touch
          </Link>
        </div>

      </div>
    </section>
  );
};

export default CTASection;