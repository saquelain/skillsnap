"use client";

import React from "react";
import Image from "next/image";
import { Clock } from "lucide-react";

/* ── Types ────────────────────────────────────────────────────── */
export interface Course {
  id: string;
  title: string;
  description: string;
  subject: string;
  subjectLabel?: string;      // e.g. "Math, English, Science & Social Science"
  price: number;
  originalPrice?: number;     // e.g. 19999 (for strikethrough)
  badge?: "CORE" | "ACHIEVER" | "FUTURE PLUS";
  image: string;
  facultyAvatar?: string;
  sessionCount?: number;
  slug: string;
}

interface CourseListingSectionProps {
  classLabel: string;
  courses: Course[];
  onViewDetails?: (course: Course) => void;
  onEnroll?: (course: Course) => void;
}

/* ── Badge styles ─────────────────────────────────────────────── */
const BADGE_STYLES: Record<string, string> = {
  CORE: "bg-[#E8F0FE] text-[#1E3A8A]",
  ACHIEVER: "bg-[#FEF3C7] text-[#92400E]",
};

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

/* ── Course Card ──────────────────────────────────────────────── */
function CourseCard({
  course,
  onViewDetails,
  onEnroll,
}: {
  course: Course;
  onViewDetails?: (c: Course) => void;
  onEnroll?: (c: Course) => void;
}) {
  const discount =
    course.originalPrice && course.originalPrice > course.price
      ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
      : null;

  return (
    <div className="bg-white rounded-3xl overflow-hidden flex flex-col gap-5 p-4" style={{ outline: "1px solid #E2E0E5" }}>

      {/* ── Thumbnail ── */}
      <div className="relative w-full h-[230px] rounded-xl flex flex-col justify-end pb-3 px-4" style={{ backgroundColor: "#FF5E54" }}>
        <Image src={course.image} alt={course.title} fill className="object-cover" />

        {/* CORE / ACHIEVER badge — top-left diagonal ribbon */}
        {course.badge && (
          <div
            className="absolute flex items-center justify-center px-6 py-1 z-10"
            style={{
              top: -16,
              left: -16,
              background: "linear-gradient(324deg, #F16022 0%, #FFDED0 100%)",
              borderRadius: "0px 0px 0px 0px",
            }}
          >
            <span className="text-white text-base font-medium leading-6">{course.badge}</span>
          </div>
        )}

        {/* Subject label pill — bottom */}
        <div className="relative z-10 self-stretch">
          <div className="bg-white rounded-full px-3 flex items-center justify-center h-[30px]">
            <span className="text-[#262626] text-sm font-medium leading-[21px] text-center">
              {course.subjectLabel ?? course.subject}
            </span>
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">

          {/* Price row + title + description */}
          <div className="flex flex-col gap-3">
            {/* Price */}
            <div className="flex items-end gap-3">
              <span className="text-[#000929] text-[28px] font-semibold leading-[42px]">
                {formatPrice(course.price)}
              </span>
              {course.originalPrice && (
                <span className="text-[#555555] text-xl font-normal leading-[30px] line-through">
                  {formatPrice(course.originalPrice)}
                </span>
              )}
              {discount && (
                <span className="text-[#555555] text-xl font-medium leading-[30px]">
                  {discount}% off
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-[#262626] text-2xl font-semibold leading-9" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {course.title}
            </h3>

            {/* Description */}
            <p className="text-[#474967] text-base font-normal leading-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {course.description}
            </p>
          </div>

          {/* Meta pills */}
          <div className="flex items-center gap-[5px]">
            {/* By Expert Faculty */}
            <div className="flex items-center gap-2 px-2 py-2 rounded-full" style={{ outline: "1px solid #E2E0E5" }}>
              <div className="relative w-5 h-5 rounded-full overflow-hidden shrink-0">
                <Image
                  src={course.facultyAvatar ?? "/assets/avatars/faculty-default.png"}
                  alt="Faculty"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-[#262626] text-xs font-medium leading-[18px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                By Expert Faculty
              </span>
            </div>

            {/* Sessions */}
            <div className="flex items-center gap-2 px-2 py-2 rounded-full" style={{ outline: "1px solid #E2E0E5" }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <circle cx="10" cy="10" r="10" fill="#9899B3" fillOpacity="1" />
                <path d="M8 7L14 10L8 13V7Z" fill="#FFFFFF" />
              </svg>
              <span className="text-[#262626] text-xs font-medium leading-[18px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {course.sessionCount ?? 100}+ Sessions
              </span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => onViewDetails?.(course)}
            className="flex-1 py-3 px-[30px] bg-[#042F87] rounded-[10px] text-[#E2E0E5] text-base font-semibold leading-6 text-center hover:bg-[#031f5a] transition-colors"
          >
            View Details
          </button>
          <button
            onClick={() => onEnroll?.(course)}
            className="flex-1 py-3 px-[30px] bg-[#FE6006] rounded-[10px] text-[#E2E0E5] text-base font-semibold leading-6 text-center hover:bg-[#d94f00] transition-colors"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Section ──────────────────────────────────────────────────── */
export default function CourseListingSection({
  classLabel,
  courses,
  onViewDetails,
  onEnroll,
}: CourseListingSectionProps) {
  if (!courses.length) return null;

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          {classLabel} Courses
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onViewDetails={onViewDetails}
              onEnroll={onEnroll}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
