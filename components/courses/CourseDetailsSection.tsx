"use client";

import React from "react";
import Link from "next/link";

interface Highlight {
  label: string;
  description: string;
}

interface CourseDetailsSectionProps {
  aboutText: string;
  whatYouLearnIntro: string;
  whatYouLearnPoints: string[];
  whatYouLearnFooter: string;
  highlightsSubtitle: string;
  highlightsImage: string;
  highlights: Highlight[];
  highlightsFooter: string;
  price: number;
  originalPrice?: number;
  priceSubtitle: string;
  features: string[];
  enrollHref?: string;
}

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

export default function CourseDetailsSection({
  aboutText,
  whatYouLearnIntro,
  whatYouLearnPoints,
  whatYouLearnFooter,
  highlightsSubtitle,
  highlightsImage,
  highlights,
  highlightsFooter,
  price,
  originalPrice,
  priceSubtitle,
  features,
  enrollHref = "/admission",
}: CourseDetailsSectionProps) {

  const discount =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : null;

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row items-start gap-14 lg:gap-20">

        {/* ── Left: Content ── */}
        <div className="flex-1 flex flex-col gap-10 min-w-0">

          {/* About the course */}
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-7">
              <h2 className="text-[#262626] text-xl sm:text-2xl lg:text-[28px] font-semibold leading-snug lg:leading-[42px]">
                About the course
              </h2>
              <p className="text-[#474967] text-base font-normal leading-6">
                {aboutText}
              </p>
            </div>

            {/* What will you learn */}
            <div className="flex flex-col gap-[18px]">
              <h2 className="text-[#262626] text-xl sm:text-2xl lg:text-[28px] font-semibold leading-snug lg:leading-[42px]">
                What will you learn
              </h2>
              <p className="text-[#474967] text-base font-normal leading-6">
                {whatYouLearnIntro}
              </p>
            </div>

            <ul className="flex flex-col gap-2">
              {whatYouLearnPoints.map((point, i) => (
                <li key={i} className="text-[#141420] text-base font-medium leading-6 flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#141420] flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>

            <p className="text-[#474967] text-base font-normal leading-6">
              {whatYouLearnFooter}
            </p>
          </div>

          {/* Course Highlights */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-[18px]">
              <h2 className="text-[#262626] text-xl sm:text-2xl lg:text-[28px] font-semibold leading-snug lg:leading-[42px]">
                Course Highlights
              </h2>
              <p className="text-[#474967] text-base font-normal leading-6">
                {highlightsSubtitle}
              </p>
            </div>

            {/* Highlights image */}
            <img
              src={highlightsImage}
              alt="Course highlights"
              className="w-full h-[302px] object-cover rounded-3xl"
            />

            {/* Highlight items */}
            <div className="flex flex-col gap-[18px]">
              {highlights.map((item, i) => (
                <p key={i} className="text-base leading-6">
                  <span className="text-[#262626] font-medium">{item.label}: </span>
                  <span className="text-[#474967] font-normal">{item.description}</span>
                </p>
              ))}
            </div>

            <p className="text-[#474967] text-base font-normal leading-6">
              {highlightsFooter}
            </p>
          </div>
        </div>

        {/* ── Right: Price Card ── */}
        <div
          className="w-full lg:w-[510px] lg:flex-shrink-0 bg-white rounded-3xl flex flex-col gap-8 px-8 pt-12 pb-8"
          style={{ boxShadow: "0px 8px 12px rgba(150, 140, 165, 0.12)" }}
        >
          <div className="flex flex-col gap-5">
            {/* Price */}
            <div className="flex flex-row gap-[18px]">
              <span className="text-[#262626] text-3xl sm:text-[36px] font-bold leading-tight">
                {formatPrice(price)}
              </span>
              {originalPrice && (
                <span className="text-[#555555] text-xl font-normal leading-[30px] line-through">
                  {formatPrice(originalPrice)}
                </span>
              )}
              {discount && (
                <span className="text-[#555555] text-xl font-medium leading-[30px]">
                  {discount}% off
                </span>
              )}
            </div>
            {/* EMI badges */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FE6006] shrink-0" />
                <span className="text-[#FE6006] text-base font-semibold leading-6">No cost EMI available</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FE6006] shrink-0" />
                <span className="text-[#FE6006] text-base font-semibold leading-6">Customize EMI option</span>
              </div>
            </div>
            <p className="text-[#474967] text-base font-normal leading-6">
              {priceSubtitle}
            </p>

            <hr className="border-[#D0D0DD]" />

            {/* Features */}
            <ul className="flex flex-col gap-2">
              {features.map((feature, i) => (
                <li key={i} className="text-black text-base font-medium leading-6 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-black flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <hr className="border-[#D0D0DD]" />
          </div>

          {/* Enroll button */}
          <Link
            href={enrollHref}
            className="w-full text-center py-3 px-8 bg-[#FE6006] hover:bg-[#d94f00] transition-colors rounded-[10px] text-[#E2E0E5] text-base font-semibold leading-6"
          >
            Enroll Now
          </Link>
        </div>

      </div>
    </section>
  );
}
