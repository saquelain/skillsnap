"use client";

import React, { useState } from "react";

interface ContactHeroProps {
  title: string;
  description: string;
}

export default function AboutHero({
  title,
  description,
}: ContactHeroProps) {

  return (
    <section className="w-full bg-[#FFF0E7] py-20 sm:py-20 px-4 sm:px-6 lg:px-10 h-[350px]">
      <div className="max-w-7xl mx-auto relative flex flex-col items-center text-center gap-4">

        {/* Bottom-left star */}
        <div className="absolute left-40 bottom-[-20px] opacity-90">
          <img src="/assets/icons/stars.svg" alt="" className="w-8 h-8" />
        </div>

        {/* Top-right star */}
        <div className="absolute right-80 top-10 opacity-90">
          <img src="/assets/icons/star.svg" alt="" className="w-5 h-5" />
        </div>

        {/* Title */}
        <h1 className="text-[#FE6006] text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight mb-2">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="text-[#262626] text-base sm:text-lg lg:text-xl leading-snug max-w-[950px]">
          {description}
        </p>

      </div>
    </section>
  );
}