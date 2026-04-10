"use client";

import React from "react";

const CARDS = [
  {
    title: "Concept Clarity First",
    desc: "Deep understanding over memorization",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.9977 9.99986C24.0001 9.19992 23.8424 8.40758 23.5341 7.66946C23.2258 6.93133 22.7729 6.26231 22.2022 5.70175C21.6316 5.14119 20.9545 4.7004 20.211 4.40532C19.4675 4.11023 18.6725 3.96681 17.8727 3.98348C17.0729 4.00015 16.2846 4.17658 15.554 4.50239C14.8234 4.8282 14.1653 5.29681 13.6185 5.88067C13.0717 6.46452 12.6471 7.15183 12.3698 7.90216C12.0925 8.6525 11.968 9.45071 12.0037 10.2499C10.8281 10.5521 9.73671 11.118 8.81217 11.9045C7.88763 12.691 7.15419 13.6776 6.66739 14.7896C6.1806 15.9015 5.95323 17.1096 6.00249 18.3225C6.05174 19.5353 6.37635 20.721 6.95171 21.7899C5.94007 22.6117 5.14456 23.6683 4.63439 24.8677C4.12421 26.0671 3.91482 27.373 4.02443 28.6718C4.13405 29.9706 4.55934 31.223 5.26332 32.3199C5.9673 33.4168 6.92864 34.3252 8.06371 34.9659C7.92354 36.0503 8.00719 37.152 8.30948 38.2029C8.61178 39.2538 9.1263 40.2315 9.82128 41.0758C10.5163 41.92 11.3769 42.6128 12.3501 43.1114C13.3234 43.61 14.3885 43.9037 15.4797 43.9745C16.5709 44.0453 17.665 43.8917 18.6945 43.5231C19.724 43.1545 20.667 42.5787 21.4652 41.8314C22.2635 41.084 22.9001 40.181 23.3356 39.178C23.7712 38.175 23.9965 37.0933 23.9977 35.9999V9.99986Z" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 9.99986C23.9977 9.19992 24.1553 8.40758 24.4636 7.66946C24.772 6.93133 25.2248 6.26231 25.7955 5.70175C26.3662 5.14119 27.0432 4.7004 27.7867 4.40532C28.5302 4.11023 29.3253 3.96681 30.125 3.98348C30.9248 4.00015 31.7132 4.17658 32.4438 4.50239C33.1743 4.8282 33.8324 5.29681 34.3792 5.88067C34.9261 6.46452 35.3506 7.15183 35.6279 7.90216C35.9052 8.6525 36.0297 9.45071 35.994 10.2499C37.1696 10.5521 38.261 11.118 39.1856 11.9045C40.1101 12.691 40.8436 13.6776 41.3303 14.7896C41.8171 15.9015 42.0445 17.1096 41.9953 18.3225C41.946 19.5353 41.6214 20.721 41.046 21.7899C42.0577 22.6117 42.8532 23.6683 43.3634 24.8677C43.8735 26.0671 44.0829 27.373 43.9733 28.6718C43.8637 29.9706 43.4384 31.223 42.7344 32.3199C42.0304 33.4168 41.0691 34.3252 39.934 34.9659C40.0742 36.0503 39.9905 37.152 39.6883 38.2029C39.386 39.2538 38.8714 40.2315 38.1765 41.0758C37.4815 41.92 36.6208 42.6128 35.6476 43.1114C34.6744 43.61 33.6093 43.9037 32.5181 43.9745C31.4269 44.0453 30.3327 43.8917 29.3033 43.5231C28.2738 43.1545 27.3308 42.5787 26.5325 41.8314C25.7342 41.084 25.0977 40.181 24.6621 39.178C24.2265 38.175 24.0012 37.0933 24 35.9999V9.99986Z" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 26C28.3209 25.4093 26.8546 24.334 25.7867 22.91C24.7187 21.486 24.0969 19.7773 24 18C23.9031 19.7773 23.2813 21.486 22.2133 22.91C21.1454 24.334 19.6791 25.4093 18 26" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Learn at Your Pace",
    desc: "No rush, no pressure—just learning",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 12V24L32 28" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Smart Revision Tools",
    desc: "Revise efficiently with AI-powered tools",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 4V20L26 14L32 20V4" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 39V9C8 7.67392 8.52678 6.40215 9.46447 5.46447C10.4021 4.52678 11.6739 4 13 4H38C38.5304 4 39.0391 4.21071 39.4142 4.58579C39.7893 4.96086 40 5.46957 40 6V42C40 42.5304 39.7893 43.0391 39.4142 43.4142C39.0391 43.7893 38.5304 44 38 44H13C11.6739 44 10.4021 43.4732 9.46447 42.5355C8.52678 41.5979 8 40.3261 8 39ZM8 39C8 37.6739 8.52678 36.4021 9.46447 35.4645C10.4021 34.5268 11.6739 34 13 34H40" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Track Your Progress",
    desc: "See your improvement in real-time",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44 14L27 31L17 21L4 34" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32 14H44V26" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const CARD_BG = "linear-gradient(135deg, #6C63FF 0%, #A855F7 100%)";

export default function StudentsBuiltForYou() {
  return (
    <section className="w-full bg-[#F2F2F7] px-4 sm:px-10 lg:px-[180px] py-[100px]">

      {/* TOP — Text (full width, centered on all sizes) */}
      <div className="flex flex-col gap-4 mb-12 max-w-3xl">
        <h2 className="text-[#262626] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.2] font-poppins">
          Built for the Way You Actually Study
        </h2>
        <p className="text-[#474967] text-base sm:text-lg leading-[27px]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          We understand how students learn. That's why SkillSnap is designed around your needs, not complicated systems.
        </p>
      </div>

      {/* BOTTOM — Cards grid: 2 cols on sm+, 4 cols on 2xl+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-6">
        {CARDS.map((card) => (
          <div
            key={card.title}
            className="p-6 rounded-xl flex flex-col gap-4 shadow-[0px_4px_80px_rgba(0,0,0,0.12)]"
            style={{ background: CARD_BG }}
          >
            {card.icon}
            <div className="flex flex-col gap-2">
              <h3 className="text-white text-lg font-bold leading-[27px] font-poppins">
                {card.title}
              </h3>
              <p className="text-[#EAEAF0] text-base leading-[24px] font-poppins">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}