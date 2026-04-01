"use client";

import React from "react";

export default function AboutWhoWeAre() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-20">

        {/* ── Decorative star — top left ── */}
        <div className="absolute left-10 top-10">
          <img src="/assets/icons/element-star.svg" alt="" className="w-10 h-9" />
        </div>
        {/* Decorative second star - below first star */}
        <div className="absolute left-17 top-15">
          <img src="/assets/icons/element-star.svg" alt="" className="w-5 h-5" />
        </div>

        {/* ── Images ── */}
        <div className="relative flex items-end shrink-0 scale-50 sm:scale-75 xl:scale-100 origin-left">

          {/* Big frame — arch shape */}
          <div
            className="relative overflow-hidden"
            style={{
            width: "clamp(200px, 30vw, 321px)",
            height: "clamp(270px, 41vw, 439px)",
            borderTopLeftRadius: "300px",
            borderTopRightRadius: "300px",
            background: "#ECE5DF",
            outline: "8px solid #F2C855",
            }}
          >
            <img
              src="/assets/about/about-kid-2.png"
              alt="Student"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Small frame — rotated circle */}
          <div
            className="absolute bottom-0 right-0 translate-x-1/3 overflow-hidden"
            style={{
            width: "clamp(140px, 21vw, 232px)",
            height: "clamp(195px, 29vw, 318px)",
            borderRadius: "200px",
            background: "#8BD8E4",
            outline: "8px solid #00C9B7",
            transform: "rotate(16deg) translateX(40%)",
            }}
          >
            <img
              src="/assets/about/about-kid-1.png"
              alt="Student"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transform: "rotate(-3deg)" }}
            />
          </div>
        </div>
        {/* ── Text ── */}
        <div className="flex-1 flex flex-col gap-4 min-w-0 lg:ml-[100px] xl:ml-[150px] 2xl:ml-[200px]">
          <h2
        className="text-[#262626] font-bold text-3xl sm:text-4xl lg:text-[48px]"
        style={{ lineHeight: "1.2", fontFamily: "Poppins, sans-serif" }}
        >
            Built to Remove Confusion from Learning
          </h2>
          <p
        className="text-[#474967] font-normal text-base sm:text-lg"
        style={{ lineHeight: "27px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
            SkillSnap is a structured learning platform designed to help students study with clarity and consistency.
            <br />
            Instead of random content and scattered preparation, we provide a clear path — what to study, when to study, and how to improve.
          </p>
        </div>

      </div>
    </section>
  );
}