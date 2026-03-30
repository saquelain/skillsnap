"use client";

import React, { useState } from "react";

interface Subject {
  label: string;
  href?: string;
}

interface BatchScheduleSectionProps {
  courseLabel?: string;
  latestBatch?: string;
  nextBatch?: string;
  subjects?: Subject[];
}

const CalendarIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#cal)">
      <path d="M0 14C0 6.268 6.268 0 14 0s14 6.268 14 14-6.268 14-14 14S0 21.732 0 14z" fill="#F9F9FB"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M11.667 7.7a.467.467 0 0 1 .466.467v.7h3.734v-.7a.467.467 0 0 1 .933 0v.7c.326.002.602.006.837.025.321.026.605.082.869.216.417.213.756.552.969.969.134.264.19.548.216.869.025.31.025.694.025 1.167v4.94c0 .473 0 .856-.025 1.167-.026.321-.082.605-.216.869a1.867 1.867 0 0 1-.969.969c-.264.134-.548.19-.869.216-.31.025-.694.025-1.167.025H11.53c-.473 0-.857 0-1.167-.025a1.946 1.946 0 0 1-.869-.216 1.867 1.867 0 0 1-.969-.969 1.946 1.946 0 0 1-.216-.869C8.283 17.89 8.283 17.506 8.283 17.033v-4.94c0-.472 0-.856.026-1.166.025-.321.081-.605.216-.869a1.867 1.867 0 0 1 .969-.969c.263-.134.547-.19.868-.216.236-.02.511-.023.837-.025v-.7a.467.467 0 0 1 .468-.468zM11.2 9.8c-.318.002-.561.006-.762.022-.263.022-.41.062-.52.118a.933.933 0 0 0-.408.408c-.056.11-.096.257-.118.52A9.54 9.54 0 0 0 9.217 12v.233h9.567V12c0-.498-.001-.843-.021-1.132-.022-.263-.062-.41-.118-.52a.933.933 0 0 0-.408-.408c-.11-.056-.257-.096-.52-.118a9.54 9.54 0 0 0-.762-.022v.7a.467.467 0 0 1-.933 0V9.8h-3.734v.7a.467.467 0 0 1-.933 0V9.8zm7.583 3.433H9.217v3.734c0 .498.001.843.021 1.132.022.263.062.41.118.52a.933.933 0 0 0 .408.408c.11.056.257.096.52.118.268.022.613.022 1.11.022h4.9c.498 0 .843 0 1.111-.022.263-.022.41-.062.52-.118a.933.933 0 0 0 .407-.408c.056-.11.096-.257.118-.52.022-.269.022-.614.022-1.112V13.233z" fill="#FE6006"/>
    </g>
    <defs><clipPath id="cal"><rect width="28" height="28" fill="white"/></clipPath></defs>
  </svg>
);

const RocketIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#rocket)">
      <path d="M0 14C0 6.268 6.268 0 14 0s14 6.268 14 14-6.268 14-14 14S0 21.732 0 14z" fill="#F2F2F7"/>
      <path d="M19.627 8.471a.175.175 0 0 0-.091-.092c-1.487-.364-4.922.932-6.785 2.793a9.3 9.3 0 0 0-.954 1.069c-.574-.052-1.148-.008-1.637.205-1.38.607-1.782 2.192-1.894 2.873a.233.233 0 0 0 .247.27l2.217-.243c.001.167.011.334.03.5a.35.35 0 0 0 .097.182l.858.858a.35.35 0 0 0 .183.098c.165.018.331.028.497.03l-.243 2.214a.233.233 0 0 0 .271.247c.681-.11 2.27-.51 2.873-1.891.213-.489.257-1.06.208-1.631.383-.27.741-.573 1.071-.954 1.87-1.864 3.158-5.224 2.799-6.785zm-4.461 4.372a1.167 1.167 0 1 1-1.65-1.651 1.167 1.167 0 0 1 1.65 1.65z" stroke="#262626" strokeWidth=".875" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.998 16.625a1.283 1.283 0 0 0-.721.351c-.481.484-.527 2.274-.527 2.274s1.791-.046 2.273-.528a1.283 1.283 0 0 0 .352-.721" stroke="#262626" strokeWidth=".875" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <defs><clipPath id="rocket"><rect width="28" height="28" fill="white"/></clipPath></defs>
  </svg>
);

const SubjectIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 20C0 8.954 8.954 0 20 0s20 8.954 20 20-8.954 20-20 20S0 31.046 0 20z" fill="#E6FAF8"/>
    <path d="M0 20C0 8.954 8.954 0 20 0s20 8.954 20 20-8.954 20-20 20S0 31.046 0 20z" fill="none" stroke="#EAEAF0"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#chev)">
      <path d="M4.666 1.334 10.861 7.529a.667.667 0 0 1 0 .942L4.666 14.667" stroke="#262626" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <defs><clipPath id="chev"><rect width="16" height="16" fill="white" transform="matrix(0 -1 1 0 0 16)"/></clipPath></defs>
  </svg>
);

export default function BatchScheduleSection({
  courseLabel = "Skillsnap 6 Course (2026-27)",
  latestBatch = "06 Apr 2026",
  nextBatch = "Coming Soon",
  subjects = [
    { label: "Maths", href: "#" },
    { label: "English", href: "#" },
    { label: "Science", href: "#" },
    { label: "Social Science", href: "#" },
  ],
}: BatchScheduleSectionProps) {
  const [activeTab, setActiveTab] = useState<"schedule" | "syllabus">("schedule");

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">

        {/* ── Tab List ── */}
        <div className="border-b border-[#EAEAF0] flex">
          <button
            onClick={() => setActiveTab("schedule")}
            className={`px-8 py-3 text-[20px] font-normal leading-[30px] font-poppins transition-colors ${
              activeTab === "schedule"
                ? "text-[#042F87] bg-[#E6EBF3] border-b-2 border-[#042F87]"
                : "text-[#666885]"
            }`}
          >
            Schedule
          </button>
          <button
            onClick={() => setActiveTab("syllabus")}
            className={`px-8 py-3 text-[20px] font-normal leading-[30px] font-poppins transition-colors ${
              activeTab === "syllabus"
                ? "text-[#042F87] bg-[#E6EBF3] border-b-2 border-[#042F87]"
                : "text-[#666885]"
            }`}
          >
            Syllabus
          </button>
        </div>

        {/* ── Tab Content ── */}
        <div className="flex flex-col gap-8">

          {/* Course label + heading (shared) */}
          <div>
            <p className="text-[#3072F3] text-base font-semibold leading-6">{courseLabel}</p>
            <h2 className="text-black text-[32px] font-medium leading-[48px]">
              {activeTab === "schedule" ? "Batch schedule" : "Syllabus"}
            </h2>
          </div>

          {/* ── Schedule Tab ── */}
          {activeTab === "schedule" && (
            <div className="flex flex-wrap items-center gap-4">
              {/* Latest batch badge */}
              <div className="flex items-center gap-3 px-3 py-1.5 bg-[#01202B] rounded-xl">
                <CalendarIcon />
                <div className="flex flex-col gap-0.5">
                  <span className="text-white text-base font-medium leading-[22px]">Latest batch</span>
                  <span className="text-white text-sm font-semibold leading-[22px]">({latestBatch})</span>
                </div>
              </div>

              {/* Next batch badge */}
              <div className="flex items-center gap-3 px-[18px] py-1.5 bg-[rgba(254,96,6,0.10)] rounded-xl outline outline-1 outline-[#E2E0E5]">
                <RocketIcon />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[#262626] text-base font-medium leading-[22px]">Next batch</span>
                  <span className="text-[#262626] text-sm font-semibold leading-[22px]">({nextBatch})</span>
                </div>
              </div>
            </div>
          )}

          {/* ── Syllabus Tab ── */}
          {activeTab === "syllabus" && (
            <div className="flex flex-wrap gap-6">
              {subjects.map((subject) => (
                <a
                  key={subject.label}
                  href={subject.href ?? "#"}
                  className="flex flex-col gap-3 p-6 bg-white rounded-xl outline outline-1 outline-[#E2E0E5] shadow-[0px_2px_8px_rgba(0,0,0,0.06)] w-full sm:w-[calc(50%-12px)] lg:w-[300px] xl:w-[320px] flex-shrink-0 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    <SubjectIcon />
                    <span className="text-black text-sm font-semibold leading-5">{subject.label}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#E2E0E5]">
                    <span className="text-[#FF693D] text-base font-medium leading-6">View Syllabus</span>
                    <ChevronRight />
                  </div>
                </a>
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}