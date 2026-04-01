"use client";

import React from "react";

const cards = [
  {
    icon: "/assets/icons/about-icon-1.svg",
    title: "Engaging Learning Experience",
    description: "Learning designed to keep students consistent, not distracted",
  },
  {
    icon: "/assets/icons/about-icon-2.svg",
    title: "Student-Centered Approach",
    description: "Built around real learning gaps and student behavior",
  },
  {
    icon: "/assets/icons/about-icon-3.svg",
    title: "Expert Educators",
    description: "Teachers who focus on outcomes, not just syllabus completion",
  },
  {
    icon: "/assets/icons/about-icon-4.svg",
    title: "Holistic Development",
    description: "Beyond marks — focus on clarity, confidence, and growth",
  },
];

export default function AboutWhySkillSnap() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden">

      {/* Decorative star */}
      <div className="absolute left-10 top-16">
        <img src="/assets/icons/element-star.svg" alt="" className="w-10 h-9" />
      </div>

      <div className="max-w-[1500px] mx-auto flex flex-col items-center gap-14">

        {/* ── Header ── */}
        <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
          <h2
            className="text-[#262626] font-bold text-3xl sm:text-4xl lg:text-[48px]"
            style={{ lineHeight: "57.6px", fontFamily: "Poppins, sans-serif" }}
          >
            Why SkillSnap Works
          </h2>
          <p
            className="text-[#474967] font-normal text-base sm:text-lg"
            style={{ lineHeight: "27px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Not just another learning platform — a system that delivers results
          </p>
        </div>

        {/* ── Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {cards.map((card, i) => (
            <div
              key={i}
              className="flex flex-col gap-6 p-6 pt-8 bg-white rounded-3xl"
              style={{ outline: "1px solid #E2E0E5" }}
            >
              {/* Icon circle */}
              <div
                className="w-[88px] h-[88px] rounded-full bg-[#FE6006] flex items-center justify-center shrink-0"
              >
                <img src={card.icon} alt={card.title} className="w-9 h-9" />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-2">
                <h3
                  className="text-[#262626] text-lg font-bold leading-[27px]"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-[#968DA6] text-base font-normal leading-6"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}