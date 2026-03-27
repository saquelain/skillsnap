"use client";

import React, { useState } from "react";

interface CourseDetailHeroProps {
  subtitle?: string;
  title: string;
  description: string;
  thumbnailImage: string;
}

export default function CourseDetailHero({
  subtitle = "Course",
  title,
  description,
  thumbnailImage,
}: CourseDetailHeroProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="w-full bg-[#F2F2F7] py-12 sm:py-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

        {/* Left: Text */}
        <div className="flex-1 flex flex-col gap-10 min-w-0">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-[#FF5E54] text-base sm:text-lg font-bold leading-tight">
                {subtitle}
              </p>
              <h1 className="text-[#262626] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-tight lg:leading-[57.6px]">
                {title}
              </h1>
            </div>
            <p className="text-[#474967] text-sm sm:text-base font-normal leading-6">
              {description}
            </p>
          </div>
        </div>

        {/* Right: Video thumbnail with play button */}
        <div className="w-full lg:w-1/2 min-w-0">
          <div
            className="relative w-auto rounded-3xl overflow-hidden cursor-pointer group"
            style={{ aspectRatio: "3/2" }}
            onClick={() => setPlaying(true)}
          >
            {/* Thumbnail image */}
            <img
              src={thumbnailImage}
              alt={title}
              className="w-full h-full object-cover"
            />

            {/* Dark overlay on hover */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-200" />

            {/* Play button */}
            {!playing && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-[90px] h-[90px] rounded-full bg-[#FE6006] flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                  style={{ boxShadow: "4px 4px 30px rgba(0,0,0,0.25), -4px -4px 30px rgba(0,0,0,0.25)" }}
                >
                  {/* Play triangle */}
                  <svg width="30" height="34" viewBox="0 0 30 34" fill="none">
                    <path d="M2 2L28 17L2 32V2Z" fill="white" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
