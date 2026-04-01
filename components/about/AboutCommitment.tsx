"use client";

import React from "react";

const commitments = [
  {
    icon: "/assets/icons/commitment-icon-1.svg",
    iconBg: "#00C9B7",
    title: "Focused Learning Environment",
    description: "A distraction-free platform designed to help students stay consistent and focused every day.",
  },
  {
    icon: "/assets/icons/commitment-icon-2.svg",
    iconBg: "#FF5E54",
    title: "Personalized Guidance",
    description: "Every student learns differently — our approach adapts to individual learning needs and pace.",
  },
  {
    icon: "/assets/icons/commitment-icon-3.svg",
    iconBg: "#F2C855",
    title: "Outcome-Driven Approach",
    description: "We focus on real improvement — better understanding, stronger concepts, and consistent performance.",
  },
];

export default function AboutCommitment() {
  return (
    <section className="w-full bg-[#F2F2F7] py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

        {/* ── Left: Images ── */}
        <div
          className="relative shrink-0 mx-auto lg:mx-0"
          style={{
            width: "clamp(220px, 40vw, 380px)",
            height: "clamp(300px, 55vw, 520px)",
            transform: "translateX(30%)",
          }}
        >
          {/* Big frame — full circle */}
          <div
            className="absolute top-0 left-4 overflow-hidden"
            style={{
              width: "clamp(170px, 32vw, 280px)",
              height: "clamp(230px, 43vw, 380px)",
              borderRadius: "300px",
              outline: "8px solid #F2C855",
              transform: "rotate(11deg)",
              transformOrigin: "top left",
            }}
          >
            <img
              src="/assets/about/commitment-kid-1.jpg"
              alt="Student"
              className="absolute inset-0 w-full h-full object-cover brightness-110"
            />
          </div>

          {/* Small frame — arch shape */}
          <div
            className="absolute bottom-0 left-0 overflow-hidden z-10"
            style={{
              width: "clamp(120px, 22vw, 200px)",
              height: "clamp(165px, 30vw, 275px)",
              borderTopLeftRadius: "200px",
              borderTopRightRadius: "200px",
              outline: "8px solid #00C9B7",
              transform: "rotate(-27deg) translateX(-100%) translateY(-20%)",
              transformOrigin: "top left",
            }}
          >
            <img
              src="/assets/about/commitment-kid-2.jpg"
              alt="Student"
              className="absolute inset-0 w-full h-full object-cover object-center brightness-110"
            />
          </div>
        </div>

        {/* ── Right: Text ── */}
        <div className="flex-1 flex flex-col gap-10 min-w-0">

          {/* Header */}
          <div className="flex flex-col gap-4">
            <h2
              className="text-[#262626] font-bold text-3xl sm:text-4xl lg:text-[48px]"
              style={{ lineHeight: "1.2", fontFamily: "Poppins, sans-serif" }}
            >
              Our Commitment
            </h2>
            <p
              className="text-[#474967] font-normal text-base sm:text-lg"
              style={{ lineHeight: "27px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              What students can expect when they learn with SkillSnap
            </p>
          </div>

          {/* Commitment items */}
          <div className="flex flex-col gap-10">
            {commitments.map((item, i) => (
              <div key={i} className="flex items-start gap-6">
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: item.iconBg }}
                >
                  <img src={item.icon} alt={item.title} className="w-7 h-7" />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-3">
                  <h3
                    className="text-[#262626] text-2xl font-semibold leading-9"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[#474967] text-lg font-normal leading-[27px]"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}