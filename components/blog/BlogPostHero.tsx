"use client";

import React from "react";

interface BlogPostHeroProps {
  title: string;
  category: string;
  tags: string[];
}

export default function BlogPostHero({ title, category, tags }: BlogPostHeroProps) {
  return (
    <section className="w-full bg-[#FDF5EE] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto relative flex flex-col items-center text-center gap-6">

        {/* Bottom-left star */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2">
          <img src="/assets/icons/stars.svg" alt="" loading="lazy" decoding="async" className="w-10 h-10" />
        </div>

        {/* Top-right star */}
        <div className="absolute right-0 top-4">
          <img src="/assets/icons/star.svg" alt="" loading="lazy" decoding="async" className="w-5 h-5" />
        </div>

        {/* Title */}
        <h1 className="text-[#FE6006] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-tight max-w-4xl">
          {title}
        </h1>

        {/* Category */}
        <p className="text-[#262626] text-base sm:text-lg font-bold leading-snug">
          {category}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full text-sm text-[#262626] font-normal"
              style={{ outline: "1px solid #262626" }}
            >
              {tag}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}