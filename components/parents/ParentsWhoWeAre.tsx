"use client";

import React from "react";

const ITEMS = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.40495 14.4059C2.30772 14.144 2.30772 13.8559 2.40495 13.5939C3.35194 11.2978 4.95939 9.33448 7.02352 7.95298C9.08765 6.57148 11.5155 5.83398 13.9993 5.83398C16.4831 5.83398 18.9109 6.57148 20.9751 7.95298C23.0392 9.33448 24.6466 11.2978 25.5936 13.5939C25.6909 13.8559 25.6909 14.144 25.5936 14.4059C24.6466 16.7021 23.0392 18.6654 20.9751 20.0469C18.9109 21.4284 16.4831 22.1659 13.9993 22.1659C11.5155 22.1659 9.08765 21.4284 7.02352 20.0469C4.95939 18.6654 3.35194 16.7021 2.40495 14.4059Z" stroke="#1C398E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 17.5C15.933 17.5 17.5 15.933 17.5 14C17.5 12.067 15.933 10.5 14 10.5C12.067 10.5 10.5 12.067 10.5 14C10.5 15.933 12.067 17.5 14 17.5Z" stroke="#1C398E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Real-Time Visibility",
    desc: "Track daily progress and learning activities on whatsapp",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.21536 23.3333C11.442 24.4756 14.0035 24.785 16.4381 24.2058C18.8727 23.6265 21.0203 22.1968 22.4941 20.1742C23.9678 18.1516 24.6707 15.6692 24.476 13.1742C24.2814 10.6792 23.202 8.33581 21.4325 6.56624C19.6629 4.79667 17.3195 3.71731 14.8245 3.52267C12.3295 3.32803 9.84708 4.0309 7.82449 5.50463C5.80189 6.97837 4.37217 9.12604 3.79296 11.5606C3.21374 13.9952 3.52313 16.5567 4.66536 18.7833L2.33203 25.6667L9.21536 23.3333Z" stroke="#1C398E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Direct Mentor Communication",
    desc: "Stay connected with expert guidance",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.9987 25.6667C20.442 25.6667 25.6654 20.4434 25.6654 14C25.6654 7.55672 20.442 2.33337 13.9987 2.33337C7.55538 2.33337 2.33203 7.55672 2.33203 14C2.33203 20.4434 7.55538 25.6667 13.9987 25.6667Z" stroke="#1C398E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 21C17.866 21 21 17.866 21 14C21 10.134 17.866 7 14 7C10.134 7 7 10.134 7 14C7 17.866 10.134 21 14 21Z" stroke="#1C398E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.0013 16.3333C15.29 16.3333 16.3346 15.2886 16.3346 14C16.3346 12.7113 15.29 11.6666 14.0013 11.6666C12.7126 11.6666 11.668 12.7113 11.668 14C11.668 15.2886 12.7126 16.3333 14.0013 16.3333Z" stroke="#1C398E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Actionable Insights",
    desc: "Know strengths and gaps with clarity",
  },
];

export default function ParentsWhoWeAre() {
  return (
    <section className="w-full px-4 sm:px-10 lg:px-[180px] py-[100px] flex flex-col lg:flex-row items-center gap-[84px] relative">

      {/* Red sparkle — top left */}
      <div className="absolute left-[90px] top-[68px]">
        <svg width="46" height="39" viewBox="0 0 46 39" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M29.8703 16.1564C19.1471 18.6741 17.2629 20.7131 14.9351 32.3129C12.6074 20.7131 10.7232 18.6741 0 16.1564C10.7232 13.6388 12.6074 11.5998 14.9351 0C17.2629 11.5998 19.1471 13.6388 29.8703 16.1564Z" fill="#FF5E54"/>
          <path d="M45.8195 28.157C39.0172 29.7522 37.8214 31.0492 36.3453 38.4078C34.8692 31.0492 33.6734 29.7557 26.8711 28.157C33.6734 26.5619 34.8692 25.2649 36.3453 17.9062C37.8214 25.2649 39.0172 26.5584 45.8195 28.157Z" fill="#FF5E54"/>
        </svg>
      </div>

      {/* LEFT — Text */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-[#262626] text-4xl lg:text-[48px] font-bold leading-[1.2] font-poppins">
            You're Not Just Watching. You're Guiding.
          </h2>
          <p className="text-[#474967] text-lg leading-[27px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            SkillSnap empowers you to actively support your child's learning with clear visibility and structured insights.
          </p>
        </div>

        {/* Feature items */}
        <div className="flex flex-col gap-6">
          {ITEMS.map((item) => (
            <div key={item.title} className="flex items-center gap-[22px]">
              <div className="w-14 h-14 bg-[#DBEAFE] rounded-[16px] flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-[#262626] text-2xl font-semibold leading-[36px] font-poppins">
                  {item.title}
                </h3>
                <p className="text-[#474967] text-lg leading-[27px] font-poppins">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — Image */}
      <div className="flex-1">
        <img
          src="/assets/parents/who-we-are.png"
          alt="Parent guiding child"
          className="w-full h-[476px] object-contain rounded-3xl"
        />
      </div>

    </section>
  );
}