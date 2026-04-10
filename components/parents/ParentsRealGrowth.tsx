"use client";

import React from "react";

const CARDS = [
  {
    title: "Improved Academic Performance",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 13.5H6.75C5.75544 13.5 4.80161 13.1049 4.09835 12.4017C3.39509 11.6984 3 10.7446 3 9.75C3 8.75544 3.39509 7.80161 4.09835 7.09835C4.80161 6.39509 5.75544 6 6.75 6H9" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M27 13.5H29.25C30.2446 13.5 31.1984 13.1049 31.9017 12.4017C32.6049 11.6984 33 10.7446 33 9.75C33 8.75544 32.6049 7.80161 31.9017 7.09835C31.1984 6.39509 30.2446 6 29.25 6H27" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 33H30" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 21.99V25.5C15 26.325 14.295 26.97 13.545 27.315C11.775 28.125 10.5 30.36 10.5 33" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 21.99V25.5C21 26.325 21.705 26.97 22.455 27.315C24.225 28.125 25.5 30.36 25.5 33" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M27 3H9V13.5C9 15.8869 9.94821 18.1761 11.636 19.864C13.3239 21.5518 15.6131 22.5 18 22.5C20.3869 22.5 22.6761 21.5518 24.364 19.864C26.0518 18.1761 27 15.8869 27 13.5V3Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Better Focus & Discipline",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 27C22.9706 27 27 22.9706 27 18C27 13.0294 22.9706 9 18 9C13.0294 9 9 13.0294 9 18C9 22.9706 13.0294 27 18 27Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 21C19.6569 21 21 19.6569 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18C15 19.6569 16.3431 21 18 21Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Stronger Concept Understanding",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 27V7.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22.5 19.5C21.2022 19.1206 20.0623 18.3309 19.251 17.2493C18.4397 16.1676 18.0008 14.8521 18 13.5C17.9992 14.8521 17.5603 16.1676 16.749 17.2493C15.9377 18.3309 14.7978 19.1206 13.5 19.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M26.397 9.74995C26.7422 9.15219 26.9452 8.48303 26.9904 7.79425C27.0355 7.10546 26.9216 6.41552 26.6575 5.77779C26.3934 5.14007 25.9861 4.57165 25.4671 4.11652C24.9481 3.66139 24.3314 3.33175 23.6647 3.15309C22.998 2.97444 22.2991 2.95156 21.6221 3.08623C20.9451 3.2209 20.3081 3.50951 19.7605 3.92972C19.2129 4.34994 18.7693 4.8905 18.464 5.50959C18.1587 6.12867 18 6.80969 18 7.49995C18 6.80969 17.8413 6.12867 17.536 5.50959C17.2307 4.8905 16.7871 4.34994 16.2395 3.92972C15.6919 3.50951 15.0549 3.2209 14.3779 3.08623C13.7009 2.95156 13.002 2.97444 12.3353 3.15309C11.6686 3.33175 11.0519 3.66139 10.5329 4.11652C10.0139 4.57165 9.60663 5.14007 9.3425 5.77779C9.07836 6.41552 8.96447 7.10546 9.00965 7.79425C9.05482 8.48303 9.25784 9.15219 9.603 9.74995" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M27 27C28.3208 26.9999 29.6046 26.564 30.6524 25.76C31.7002 24.956 32.4534 23.8286 32.7953 22.5529C33.1371 21.2771 33.0485 19.9242 32.5431 18.704C32.0377 17.4838 31.1438 16.4644 30 15.804" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 27C7.67898 26.9999 6.39515 26.564 5.34734 25.76C4.29953 24.956 3.54629 23.8286 3.20445 22.5529C2.86261 21.2771 2.95126 19.9242 3.45666 18.704C3.96206 17.4838 4.85596 16.4644 6 15.804" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Increased Confidence",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 21C12 21 14.25 24 18 24C21.75 24 24 21 24 21" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.5 13.5H13.515" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22.5 13.5H22.515" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function ParentsRealGrowth() {
  return (
    <section className="w-full bg-[#F2F2F7] px-4 sm:px-10 lg:px-[180px] py-[100px] relative">

      {/* Red sparkle — top left */}
      <div className="absolute left-[70px] top-[83px] hidden lg:block">
        <svg width="46" height="39" viewBox="0 0 46 39" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M29.8703 16.1564C19.1471 18.6741 17.2629 20.7131 14.9351 32.3129C12.6074 20.7131 10.7232 18.6741 0 16.1564C10.7232 13.6388 12.6074 11.5998 14.9351 0C17.2629 11.5998 19.1471 13.6388 29.8703 16.1564Z" fill="#FF5E54"/>
          <path d="M45.8195 28.157C39.0172 29.7522 37.8214 31.0492 36.3453 38.4078C34.8692 31.0492 33.6734 29.7557 26.8711 28.157C33.6734 26.5619 34.8692 25.2649 36.3453 17.9062C37.8214 25.2649 39.0172 26.5584 45.8195 28.157Z" fill="#FF5E54"/>
        </svg>
      </div>

      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-[60px]">
        <h2 className="text-[#262626] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.2] font-poppins">
          Real Growth You Can See
        </h2>
        <p className="text-[#474967] text-base sm:text-lg leading-[27px] max-w-3xl"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Monitor improvement through clear insights, better understanding, and visible progress in performance over time.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {CARDS.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-3xl border border-[#E2E0E5] px-6 py-8 flex flex-col gap-6"
          >
            <div className="w-[88px] h-[88px] bg-[#FE6006] rounded-full flex items-center justify-center shrink-0">
              {card.icon}
            </div>
            <h3 className="text-[#262626] text-lg font-bold leading-[27px] font-poppins">
              {card.title}
            </h3>
          </div>
        ))}
      </div>

    </section>
  );
}