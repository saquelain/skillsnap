"use client";

import React from "react";

const ITEMS = [
  {
    bg: "#EFF6FF",
    iconBg: "#1C398E",
    title: "Dedicated Academic Support",
    desc: "Get help whenever your child needs it",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 14H6C6.53043 14 7.03914 14.2107 7.41421 14.5858C7.78929 14.9609 8 15.4696 8 16V19C8 19.5304 7.78929 20.0391 7.41421 20.4142C7.03914 20.7893 6.53043 21 6 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.3869 3 16.6761 3.94821 18.364 5.63604C20.0518 7.32387 21 9.61305 21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H18C17.4696 21 16.9609 20.7893 16.5858 20.4142C16.2107 20.0391 16 19.5304 16 19V16C16 15.4696 16.2107 14.9609 16.5858 14.5858C16.9609 14.2107 17.4696 14 18 14H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    bg: "#FFF7ED",
    iconBg: "#FF6900",
    title: "Regular Progress Reports",
    desc: "Detailed insights delivered weekly",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V7L15 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 2V6C14 6.53043 14.2107 7.03914 14.5858 7.41421C14.9609 7.78929 15.4696 8 16 8H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 9H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 13H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 17H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    bg: "#FAF5FF",
    iconBg: "#9810FA",
    title: "Parent-Mentor Interaction",
    desc: "Direct communication for better outcomes",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 21C18 18.8783 17.1571 16.8434 15.6569 15.3431C14.1566 13.8429 12.1217 13 10 13C7.87827 13 5.84344 13.8429 4.34315 15.3431C2.84285 16.8434 2 18.8783 2 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 13C12.7614 13 15 10.7614 15 8C15 5.23858 12.7614 3 10 3C7.23858 3 5 5.23858 5 8C5 10.7614 7.23858 13 10 13Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22.0008 20C22.0008 16.63 20.0008 13.5 18.0008 12C18.6582 11.5067 19.1839 10.859 19.5313 10.1142C19.8788 9.3694 20.0373 8.55042 19.9928 7.72975C19.9483 6.90908 19.7022 6.11204 19.2763 5.40915C18.8503 4.70626 18.2577 4.11921 17.5508 3.69995" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function ParentsBeyondClassroom() {
  return (
    <section className="w-full bg-white px-4 sm:px-10 lg:px-[180px] py-[100px]">
      <div className="flex flex-col lg:flex-row items-center gap-[80px]">

        {/* LEFT — Text */}
        <div className="flex-1 flex flex-col gap-6">
          <h2 className="text-[#101828] text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.2] font-poppins">
            Support That Goes Beyond the Classroom
          </h2>
          <p className="text-[#4A5565] text-base sm:text-lg font-medium leading-[27px] font-poppins">
            We believe learning doesn't stop at the end of a session. That's why we provide comprehensive support for both students and parents.
          </p>
        </div>

        {/* RIGHT — Feature items */}
        <div className="flex-1 flex flex-col gap-6 w-full">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-4 p-5 rounded-2xl"
              style={{ backgroundColor: item.bg }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: item.iconBg }}
              >
                {item.icon}
              </div>
              {/* Text */}
              <div className="flex flex-col gap-0.5">
                <h3 className="text-[#101828] text-lg font-semibold leading-[27px] font-poppins">
                  {item.title}
                </h3>
                <p className="text-[#4A5565] text-base leading-[24px] font-poppins">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}