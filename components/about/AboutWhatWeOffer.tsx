"use client";

import React from "react";

const offerings = [
  {
    label: "Structured Courses:",
    text: " Clear, chapter-wise learning with step-by-step guidance",
  },
  {
    label: "Interactive Learning:",
    text: " Concept-based videos, quizzes, and practice sessions",
  },
  {
    label: "Personalized Support:",
    text: " Small batch focus with doubt-solving support",
  },
  {
    label: "Safe Learning Environment:",
    text: " Focused, distraction-free platform for consistent study",
  },
];

export default function AboutWhatWeOffer() {
  return (
    <section className="w-full bg-[#F2F2F7] py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-20">

        {/* ── Left: Text ── */}
        <div className="flex-1 flex flex-col gap-10 min-w-0">
          <div className="flex flex-col gap-4">
            <h2
              className="text-[#262626] font-bold text-3xl sm:text-4xl lg:text-[48px]"
              style={{ lineHeight: "1.2", fontFamily: "Poppins, sans-serif" }}
            >
              What We Offer
            </h2>
            <p
              className="text-[#474967] font-normal text-base sm:text-lg"
              style={{ lineHeight: "27px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Everything students need to learn better, not harder
            </p>
          </div>

          <div className="flex flex-col gap-[18px]">
            {offerings.map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#262626] shrink-0" />
                <p className="text-base leading-6" style={{ fontFamily: "Poppins, sans-serif" }}>
                  <span className="text-[#262626] font-medium">{item.label}</span>
                  <span className="text-[#474967] font-normal">{item.text}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Images ── */}
        <div className="relative shrink-0 w-[320px] sm:w-[400px] lg:w-[480px] h-[420px] sm:h-[500px] lg:h-[560px]">

          {/* Yellow circle — clipping container for big image */}
          <div
            className="absolute right-0 z-10"
            style={{
              width: "329px",
              height: "329px",
              background: "#F2C855",
              borderRadius: "50%",
              top: "50%",
              transform: "translateY(-20%)",
            }}
          >
            <img
              src="/assets/about/offer-kid-1.png"
              alt="Child learning"
              className="absolute bottom-0 left-1/2 object-contain object-bottom"
              style={{
                width: "352px",
                height: "541px",
                transform: "translateX(-50%)",
              }}
            />
          </div>

          {/* Small frame — arch shape with second kid */}
          <div
            className="absolute bottom-0 left-0 overflow-hidden z-20"
            style={{
              width: "194px",
              height: "230px",
              borderTopLeftRadius: "168px",
              borderTopRightRadius: "168px",
              outline: "6.7px solid #F5CB58",
              transform: "rotate(-12deg)",
              transformOrigin: "top left",
              background: "#61B0A8",
            }}
          >
            <img
              src="/assets/about/offer-kid-2.png"
              alt="Child with books"
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                objectPosition: "120% center",
                transform: "translateY(20px)",
              }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}