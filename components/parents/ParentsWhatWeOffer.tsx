"use client";

import React from "react";

const CARDS = [
  {
    title: "Personalized Learning",
    desc: "Tailored lessons designed for each child's unique learning style and pace.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M28.5 31.5V28.5C28.5 26.9087 27.8679 25.3826 26.7426 24.2574C25.6174 23.1321 24.0913 22.5 22.5 22.5H13.5C11.9087 22.5 10.3826 23.1321 9.25736 24.2574C8.13214 25.3826 7.5 26.9087 7.5 28.5V31.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 16.5C21.3137 16.5 24 13.8137 24 10.5C24 7.18629 21.3137 4.5 18 4.5C14.6863 4.5 12 7.18629 12 10.5C12 13.8137 14.6863 16.5 18 16.5Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Progress Tracking",
    desc: "Real-time reports and updates to monitor your child's growth every day.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 30V15" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M27 30V6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 30V24" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Concept Clarity",
    desc: "Focus on deep understanding rather than rote memorization.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.5 21C22.8 19.5 23.55 18.45 24.75 17.25C26.25 15.9 27 13.95 27 12C27 9.61305 26.0518 7.32387 24.364 5.63604C22.6761 3.94821 20.3869 3 18 3C15.6131 3 13.3239 3.94821 11.636 5.63604C9.94821 7.32387 9 9.61305 9 12C9 13.5 9.3 15.3 11.25 17.25C12.3 18.3 13.2 19.5 13.5 21" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.5 27H22.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 33H21" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Engaging Learning",
    desc: "Interactive sessions that make learning fun and memorable.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.00121 21C5.71736 21.001 5.43906 20.9214 5.19864 20.7705C4.95822 20.6196 4.76556 20.4035 4.64303 20.1475C4.52051 19.8914 4.47315 19.6059 4.50646 19.324C4.53977 19.0421 4.65238 18.7754 4.83121 18.555L19.6812 3.255C19.7926 3.12642 19.9444 3.03953 20.1117 3.0086C20.279 2.97766 20.4518 3.00452 20.6018 3.08476C20.7518 3.16499 20.8701 3.29385 20.9372 3.45016C21.0043 3.60648 21.0163 3.78097 20.9712 3.945L18.0912 12.975C18.0063 13.2023 17.9778 13.4468 18.0081 13.6875C18.0384 13.9282 18.1267 14.158 18.2653 14.3571C18.404 14.5563 18.5889 14.7188 18.8041 14.8307C19.0194 14.9427 19.2586 15.0008 19.5012 15H30.0012C30.2851 14.999 30.5634 15.0786 30.8038 15.2295C31.0442 15.3804 31.2369 15.5965 31.3594 15.8525C31.4819 16.1086 31.5293 16.3941 31.496 16.676C31.4626 16.9579 31.35 17.2246 31.1712 17.445L16.3212 32.745C16.2098 32.8736 16.058 32.9605 15.8907 32.9914C15.7235 33.0223 15.5506 32.9955 15.4006 32.9152C15.2506 32.835 15.1323 32.7062 15.0652 32.5498C14.9981 32.3935 14.9861 32.219 15.0312 32.055L17.9112 23.025C17.9961 22.7977 18.0247 22.5532 17.9943 22.3125C17.964 22.0718 17.8757 21.842 17.7371 21.6429C17.5984 21.4437 17.4135 21.2812 17.1983 21.1693C16.983 21.0573 16.7438 20.9992 16.5012 21H6.00121Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Exam Readiness",
    desc: "Structured preparation with practice tests and performance analysis.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32.7019 15C33.3869 18.3619 32.8987 21.8571 31.3187 24.9027C29.7386 27.9482 27.1622 30.3601 24.0192 31.736C20.8761 33.1119 17.3563 33.3687 14.0468 32.4635C10.7374 31.5584 7.83818 29.5461 5.83281 26.7621C3.82743 23.9782 2.83708 20.5908 3.02689 17.1651C3.2167 13.7393 4.57521 10.4821 6.87587 7.93674C9.17653 5.39136 12.2803 3.71163 15.6695 3.17766C19.0587 2.6437 22.5286 3.28777 25.5004 5.00248" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.5 16.5L18 21L33 6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Parent Support",
    desc: "Regular updates and guidance to keep you informed and involved.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.2863 3.44258C17.352 3.30978 17.4536 3.19798 17.5795 3.11982C17.7054 3.04166 17.8506 3.00024 17.9988 3.00024C18.147 3.00024 18.2922 3.04166 18.4181 3.11982C18.544 3.19798 18.6456 3.30978 18.7113 3.44258L22.1763 10.4611C22.4046 10.923 22.7415 11.3227 23.1582 11.6258C23.5749 11.9288 24.059 12.1263 24.5688 12.2011L32.3178 13.3351C32.4646 13.3564 32.6026 13.4183 32.716 13.5139C32.8295 13.6095 32.9139 13.7349 32.9598 13.876C33.0057 14.0171 33.0112 14.1682 32.9757 14.3122C32.9401 14.4563 32.865 14.5875 32.7588 14.6911L27.1548 20.1481C26.7852 20.5082 26.5087 20.9528 26.349 21.4435C26.1894 21.9342 26.1514 22.4564 26.2383 22.9651L27.5613 30.6751C27.5872 30.8218 27.5714 30.9729 27.5155 31.1111C27.4597 31.2493 27.3662 31.369 27.2456 31.4566C27.125 31.5442 26.9823 31.5961 26.8336 31.6064C26.6849 31.6168 26.5363 31.5851 26.4048 31.5151L19.4778 27.8731C19.0214 27.6334 18.5136 27.5082 17.998 27.5082C17.4825 27.5082 16.9747 27.6334 16.5183 27.8731L9.59279 31.5151C9.46129 31.5847 9.31289 31.616 9.16447 31.6055C9.01605 31.5949 8.87357 31.5429 8.75324 31.4554C8.6329 31.3679 8.53954 31.2484 8.48378 31.1104C8.42801 30.9725 8.41208 30.8216 8.43779 30.6751L9.75929 22.9666C9.84659 22.4577 9.80877 21.9352 9.6491 21.4442C9.48943 20.9531 9.21271 20.5083 8.84279 20.1481L3.23879 14.6926C3.13168 14.5891 3.05578 14.4577 3.01974 14.3132C2.98369 14.1687 2.98895 14.017 3.03491 13.8754C3.08087 13.7337 3.16569 13.6078 3.27971 13.5121C3.39372 13.4163 3.53235 13.3544 3.67979 13.3336L11.4273 12.2011C11.9377 12.1268 12.4224 11.9297 12.8397 11.6266C13.257 11.3235 13.5943 10.9235 13.8228 10.4611L17.2863 3.44258Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function ParentsWhatWeOffer() {
  return (
    <section className="w-full bg-[#F2F2F7] px-4 sm:px-10 lg:px-[180px] py-[100px]">

      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-[80px]">
        <h2 className="text-[#262626] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.2] font-poppins max-w-[981px]">
          Everything Your Child Needs to Succeed
        </h2>
        <p className="text-[#474967] text-base sm:text-lg leading-[27px] max-w-[981px]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          A full learning platform with lessons, exercises, and progress tracking to help your child learn clearly and confidently.
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {CARDS.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-3xl border border-[#E2E0E5] px-8 py-10 flex flex-col gap-6"
          >
            {/* Icon */}
            <div className="w-[88px] h-[88px] bg-[#FE6006] rounded-full flex items-center justify-center shrink-0">
              {card.icon}
            </div>
            {/* Text */}
            <div className="flex flex-col gap-2">
              <h3 className="text-[#262626] text-lg font-bold leading-[27px] font-poppins">
                {card.title}
              </h3>
              <p className="text-[#968DA6] text-base leading-[24px] font-poppins">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}