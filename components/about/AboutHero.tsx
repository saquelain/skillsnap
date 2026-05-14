// components/about/AboutHero.tsx
"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface AboutHeroProps {
  title: string;
  description: string;
}

export default function AboutHero({ title, description }: AboutHeroProps) {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#0B1F4B" }}
    >
      {/* Background radial accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 15% 50%, rgba(26,58,143,0.7) 0%, transparent 50%),
                            radial-gradient(circle at 85% 50%, rgba(255,107,44,0.08) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center gap-5">

        {/* Label */}
        <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
          About Us
        </span>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          {title}
        </h1>

        {/* Description */}
        <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl leading-relaxed">
          {description}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <Link
            href="/contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold text-[#0B1F4B] transition-all hover:-translate-y-0.5"
            style={{
              background: "#FF6B2C",
              boxShadow: "0 2px 12px rgba(255,107,44,0.35)",
              textDecoration: "none",
            }}
          >
            Book Free Demo
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/courses/cbse-class-10"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{
              border: "1.5px solid rgba(255,255,255,0.2)",
              textDecoration: "none",
            }}
          >
            Explore Courses
          </Link>
        </div>

      </div>
    </section>
  );
}