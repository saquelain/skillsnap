"use client";

import React from "react";

const FEATURES = [
  {
    title: "Concepts That Finally Make Sense",
    points: [
      "Simple explanations that break down complex topics",
      "Step-by-step learning paths designed for clarity",
      "Real-life examples to help you connect the dots",
    ],
    icon: (
      <svg width="75" height="107" viewBox="0 0 75 107" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M53.332 69.3333C54.3987 63.9999 57.0654 60.2666 61.332 55.9999C66.6654 51.1999 69.332 44.2666 69.332 37.3333C69.332 28.8463 65.9606 20.707 59.9595 14.7058C53.9583 8.70467 45.819 5.33325 37.332 5.33325C28.8451 5.33325 20.7058 8.70467 14.7046 14.7058C8.70345 20.707 5.33203 28.8463 5.33203 37.3333C5.33203 42.6666 6.3987 49.0666 13.332 55.9999C17.0654 59.7333 20.2654 63.9999 21.332 69.3333" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.33203 85.3333H37.332" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.668 101.333H32.0013" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Learn Visually with Engaging Videos",
    points: [
      "Short, focused lessons that respect your time",
      "Easy-to-follow explanations from expert teachers",
      "Watch anytime, anywhere—learn on your schedule",
    ],
    icon: (
      <svg width="86" height="75" viewBox="0 0 86 75" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M37.336 35.3607L65.192 53.9314C65.5936 54.1986 66.0601 54.3519 66.5419 54.375C67.0238 54.398 67.5028 54.2899 67.928 54.0623C68.3533 53.8346 68.7088 53.4958 68.9568 53.0821C69.2047 52.6683 69.3358 52.1951 69.336 51.7127V8.00071C69.3362 7.5315 69.2125 7.07056 68.9775 6.66443C68.7425 6.2583 68.4046 5.92136 67.9977 5.68763C67.5908 5.45391 67.1295 5.33167 66.6603 5.33327C66.1911 5.33486 65.7306 5.46023 65.3254 5.69671L37.336 22.0274" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M69.332 5.33325H15.9987C10.1077 5.33325 5.33203 10.1089 5.33203 15.9999V58.6666C5.33203 64.5576 10.1077 69.3333 15.9987 69.3333H69.332C75.2231 69.3333 79.9987 64.5576 79.9987 58.6666V15.9999C79.9987 10.1089 75.2231 5.33325 69.332 5.33325Z" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Practice Until You're Confident",
    points: [
      "Topic-wise questions to strengthen every concept",
      "Instant feedback to help you learn from mistakes",
      "Exam-level difficulty to prepare you for the real thing",
    ],
    icon: (
      <svg width="96" height="118" viewBox="0 0 96 118" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50.6654 112H79.9987C82.8277 112 85.5408 110.876 87.5412 108.876C89.5416 106.875 90.6654 104.162 90.6654 101.333V31.9999L63.9987 5.33325H15.9987C13.1697 5.33325 10.4566 6.45706 8.45623 8.45745C6.45584 10.4578 5.33203 13.1709 5.33203 15.9999V66.6666" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M63.9987 5.33325V26.6666C63.9987 29.4956 65.1225 32.2087 67.1229 34.2091C69.1233 36.2094 71.8364 37.3333 74.6654 37.3333H90.6654" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M55.3427 84.6727C56.3947 83.6207 57.2292 82.3719 57.7985 80.9974C58.3678 79.6229 58.6608 78.1498 58.6608 76.662C58.6608 75.1743 58.3678 73.7012 57.7985 72.3267C57.2292 70.9522 56.3947 69.7034 55.3427 68.6514C54.2907 67.5994 53.0418 66.7649 51.6674 66.1956C50.2929 65.6263 48.8198 65.3333 47.332 65.3333C45.8443 65.3333 44.3712 65.6263 42.9967 66.1956C41.6222 66.7649 40.3733 67.5994 39.3214 68.6514L12.6014 95.3821C11.3334 96.6494 10.4052 98.2158 9.9027 99.9367L5.4387 115.243C5.30485 115.702 5.29682 116.189 5.41546 116.652C5.5341 117.115 5.77505 117.538 6.11308 117.876C6.45111 118.214 6.87379 118.455 7.33688 118.573C7.79997 118.692 8.28644 118.684 8.74536 118.55L24.052 114.086C25.7729 113.584 27.3394 112.655 28.6067 111.387L55.3427 84.6727Z" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Track Your Progress Like a Pro",
    points: [
      "Performance insights to understand where you stand",
      "Strength and weakness analysis for targeted improvement",
      "Improvement tracking to celebrate your growth",
    ],
    icon: (
      <svg width="107" height="107" viewBox="0 0 107 107" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.33203 5.33325V90.6666C5.33203 93.4956 6.45584 96.2087 8.45623 98.2091C10.4566 100.209 13.1697 101.333 15.9987 101.333H101.332" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M96 48V5.33325" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M69.332 26.6666V5.33325" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M42.668 74.6666V5.33325" stroke="#042F87" strokeWidth="10.6667" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function StudentsFeatures() {
  return (
    <section className="w-full px-4 sm:px-10 lg:px-[180px] py-[120px]">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="bg-[#F2F2F7] rounded-3xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6"
          >
            {/* Icon box */}
            <div className="w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] shrink-0 bg-[rgba(4,47,135,0.10)] border border-[#DADFEC] rounded-3xl flex items-center justify-center">
              {feature.icon}
            </div>

            {/* Text */}
            <div className="flex flex-col gap-6 flex-1">
              <h3 className="text-[#0F172A] text-xl sm:text-2xl font-semibold leading-[36px] font-poppins">
                {feature.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {feature.points.map((point) => (
                  <li key={point} className="text-[#64748B] text-base sm:text-lg leading-[27px] font-poppins">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}