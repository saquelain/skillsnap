"use client";

import React from "react";

const STEPS = [
  {
    label: "Choose Subject",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 7V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 18C2.73478 18 2.48043 17.8946 2.29289 17.7071C2.10536 17.5196 2 17.2652 2 17V4C2 3.73478 2.10536 3.48043 2.29289 3.29289C2.48043 3.10536 2.73478 3 3 3H8C9.06087 3 10.0783 3.42143 10.8284 4.17157C11.5786 4.92172 12 5.93913 12 7C12 5.93913 12.4214 4.92172 13.1716 4.17157C13.9217 3.42143 14.9391 3 16 3H21C21.2652 3 21.5196 3.10536 21.7071 3.29289C21.8946 3.48043 22 3.73478 22 4V17C22 17.2652 21.8946 17.5196 21.7071 17.7071C21.5196 17.8946 21.2652 18 21 18H15C14.2044 18 13.4413 18.3161 12.8787 18.8787C12.3161 19.4413 12 20.2044 12 21C12 20.2044 11.6839 19.4413 11.1213 18.8787C10.5587 18.3161 9.79565 18 9 18H3Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Learn Concepts",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 14C15.2 13 15.7 12.3 16.5 11.5C17.5 10.6 18 9.3 18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 9 6.2 10.2 7.5 11.5C8.2 12.2 8.8 13 9 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 18H15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 22H14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Practice Questions",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.5 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V7L15 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V13.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 2V6C14 6.53043 14.2107 7.03914 14.5858 7.41421C14.9609 7.78929 15.4696 8 16 8H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.377 15.6259C13.5742 15.4287 13.7307 15.1945 13.8375 14.9368C13.9442 14.6791 13.9991 14.4029 13.9991 14.1239C13.9991 13.845 13.9442 13.5687 13.8375 13.311C13.7307 13.0533 13.5742 12.8191 13.377 12.6219C13.1798 12.4247 12.9456 12.2682 12.6879 12.1614C12.4302 12.0547 12.1539 11.9998 11.875 11.9998C11.5961 11.9998 11.3198 12.0547 11.0621 12.1614C10.8044 12.2682 10.5702 12.4247 10.373 12.6219L5.363 17.6339C5.12525 17.8715 4.95122 18.1652 4.857 18.4879L4.02 21.3579C3.9949 21.444 3.9934 21.5352 4.01564 21.622C4.03789 21.7088 4.08307 21.7881 4.14645 21.8515C4.20983 21.9148 4.28908 21.96 4.37591 21.9823C4.46274 22.0045 4.55395 22.003 4.64 21.9779L7.51 21.1409C7.83267 21.0467 8.12638 20.8727 8.364 20.6349L13.377 15.6259Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Take Tests",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 3V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 17V9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13 17V5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 17V14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Track Progress",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 7L13.5 15.5L8.5 10.5L2 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 7H22V13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const ICON_BG = "linear-gradient(135deg, #6C63FF 0%, #A855F7 100%)";

const Arrow = () => (
  <div className="hidden lg:flex items-center justify-center flex-1 pt-8">
    <svg width="40" height="16" viewBox="0 0 52 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 8 H44 M36 2 L50 8 L36 14" stroke="#FE6006" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3"/>
    </svg>
  </div>
);

export default function StudentsLearningJourney() {
  return (
    <section className="w-full bg-[#F2F2F7] px-4 sm:px-10 lg:px-[180px] py-[100px]">

      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-[80px]">
        <h2 className="text-[#262626] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.2] font-poppins">
          Your Learning Journey
        </h2>
        <p className="text-[#474967] text-base sm:text-lg leading-[27px]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          A simple, proven path from confusion to confidence
        </p>
      </div>

      {/* Steps */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 lg:gap-0">
        {STEPS.map((step, index) => (
          <React.Fragment key={step.label}>
            {/* Step */}
            <div className="flex flex-col items-center gap-4 shrink-0">
              {/* Icon pill */}
              <div
                className="w-[80px] h-[80px] rounded-full flex items-center justify-center shadow-lg"
                style={{ background: ICON_BG }}
              >
                {step.icon}
              </div>
              {/* Label */}
              <span className="text-[#0F172A] text-lg font-semibold leading-[27px] font-poppins text-center">
                {step.label}
              </span>
            </div>

            {/* Arrow between steps */}
            {index < STEPS.length - 1 && <Arrow />}
          </React.Fragment>
        ))}
      </div>

    </section>
  );
}