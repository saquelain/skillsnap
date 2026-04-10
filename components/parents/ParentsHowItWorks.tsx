"use client";

import React from "react";

const STEPS = [
  {
    step: "Step 01",
    title: "Book a Free Demo",
    desc: "Schedule a personalized demo session at your convenience",
    iconBg: "#EFF6FF",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.668 2.66675V8.00008" stroke="#155DFC" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.332 2.66675V8.00008" stroke="#155DFC" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M25.3333 5.33325H6.66667C5.19391 5.33325 4 6.52716 4 7.99992V26.6666C4 28.1393 5.19391 29.3333 6.66667 29.3333H25.3333C26.8061 29.3333 28 28.1393 28 26.6666V7.99992C28 6.52716 26.8061 5.33325 25.3333 5.33325Z" stroke="#155DFC" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 13.3333H28" stroke="#155DFC" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    step: "Step 02",
    title: "Get a Personalized Plan",
    desc: "Receive a custom learning plan tailored to your child",
    iconBg: "#FFF7ED",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.0013 2.66675H12.0013C11.2649 2.66675 10.668 3.2637 10.668 4.00008V6.66675C10.668 7.40313 11.2649 8.00008 12.0013 8.00008H20.0013C20.7377 8.00008 21.3346 7.40313 21.3346 6.66675V4.00008C21.3346 3.2637 20.7377 2.66675 20.0013 2.66675Z" stroke="#F54900" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.332 5.33325H23.9987C24.7059 5.33325 25.3842 5.6142 25.8843 6.1143C26.3844 6.6144 26.6654 7.29267 26.6654 7.99992V26.6666C26.6654 27.3738 26.3844 28.0521 25.8843 28.5522C25.3842 29.0523 24.7059 29.3333 23.9987 29.3333H7.9987C7.29145 29.3333 6.61318 29.0523 6.11308 28.5522C5.61298 28.0521 5.33203 27.3738 5.33203 26.6666V7.99992C5.33203 7.29267 5.61298 6.6144 6.11308 6.1143C6.61318 5.6142 7.29145 5.33325 7.9987 5.33325H10.6654" stroke="#F54900" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 18.6667L14.6667 21.3333L20 16" stroke="#F54900" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    step: "Step 03",
    title: "Start Learning",
    desc: "Begin the journey with expert mentors and engaging content",
    iconBg: "#F0FDF4",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.0013 29.3334C23.3651 29.3334 29.3346 23.3639 29.3346 16.0001C29.3346 8.63628 23.3651 2.66675 16.0013 2.66675C8.63751 2.66675 2.66797 8.63628 2.66797 16.0001C2.66797 23.3639 8.63751 29.3334 16.0013 29.3334Z" stroke="#00A63E" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.332 10.6667L21.332 16.0001L13.332 21.3334V10.6667Z" stroke="#00A63E" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    step: "Step 04",
    title: "Track Progress",
    desc: "Monitor real-time improvements and celebrate achievements",
    iconBg: "#FAF5FF",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M29.3346 9.33325L18.0013 20.6666L11.3346 13.9999L2.66797 22.6666" stroke="#9810FA" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.332 9.33325H29.332V17.3333" stroke="#9810FA" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const Arrow = () => (
  <div className="hidden lg:flex items-center justify-center shrink-0">
    <svg width="52" height="30" viewBox="0 0 52 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 12.728C0.89543 12.728 0 13.6235 0 14.728C0 15.8326 0.89543 16.728 2 16.728L2 14.728L2 12.728ZM51.4142 16.1422C52.1953 15.3612 52.1953 14.0949 51.4142 13.3138L38.6863 0.585892C37.9052 -0.195157 36.6389 -0.195157 35.8579 0.585892C35.0768 1.36694 35.0768 2.63327 35.8579 3.41432L47.1716 14.728L35.8579 26.0417C35.0768 26.8228 35.0768 28.0891 35.8579 28.8702C36.6389 29.6512 37.9052 29.6512 38.6863 28.8702L51.4142 16.1422ZM2 14.728L2 16.728H4V14.728L4 12.728H2L2 14.728ZM8 14.728V16.728L12 16.728V14.728V12.728L8 12.728L8 14.728ZM16 14.728V16.728H20V14.728V12.728H16V14.728ZM24 14.728V16.728H28V14.728V12.728L24 12.728V14.728ZM32 14.728V16.728H36V14.728V12.728L32 12.728V14.728ZM40 14.728V16.728H44V14.728V12.728L40 12.728V14.728ZM48 14.728V16.728H50V14.728V12.728H48V14.728Z" fill="#FE6006"/>
    </svg>
  </div>
);

export default function ParentsHowItWorks() {
  return (
    <section className="w-full px-4 sm:px-10 lg:px-[180px] py-[100px]">

      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-[80px]">
        <h2 className="text-[#262626] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.2] font-poppins">
          How It Works
        </h2>
        <p className="text-[#474967] text-base sm:text-lg leading-[27px] max-w-3xl"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Pick a subject, follow step-by-step lessons, practice regularly, and track progress—all in a simple and guided learning flow.
        </p>
      </div>

      {/* Steps */}
      <div className="flex flex-col lg:flex-row items-stretch gap-6 lg:gap-0">
        {STEPS.map((step, index) => (
          <React.Fragment key={step.step}>
            {/* Card */}
            <div className="flex-1 p-6 bg-white rounded-xl shadow-[0px_4px_80px_rgba(0,0,0,0.12)] flex flex-col gap-4">
              <span className="text-[#99A1AF] text-sm font-semibold leading-[21px] font-poppins">
                {step.step}
              </span>
              <div
                className="w-14 h-14 rounded-[14px] flex items-center justify-center"
                style={{ backgroundColor: step.iconBg }}
              >
                {step.icon}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[#101828] text-lg font-bold leading-[27px] font-poppins">
                  {step.title}
                </h3>
                <p className="text-[#4A5565] text-base leading-[24px] font-poppins">
                  {step.desc}
                </p>
              </div>
            </div>

            {/* Arrow between cards (not after last) */}
            {index < STEPS.length - 1 && <Arrow />}
          </React.Fragment>
        ))}
      </div>

    </section>
  );
}