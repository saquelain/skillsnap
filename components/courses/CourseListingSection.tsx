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
  price: number;
  badge?: "CORE" | "ACHIEVER";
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
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 flex flex-col">
      {/* Thumbnail */}
      <div className="relative w-full h-52 shrink-0">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover"
        />

        {/* Badge */}
        {course.badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${
              BADGE_STYLES[course.badge] ?? "bg-gray-100 text-gray-700"
            }`}
          >
            {course.badge}
          </span>
        )}

        {/* Subject + Price pills */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-3 pb-3">
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            {course.subject}
          </span>
          <span className="bg-[#F97316] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {formatPrice(course.price)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <h3 className="text-base font-bold text-gray-900 leading-snug">
          {course.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 flex-1">
          {course.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-4 mt-1">
          <div className="flex items-center gap-1.5">
            <div className="relative w-5 h-5 rounded-full overflow-hidden shrink-0">
              <Image
                src={course.facultyAvatar ?? "/assets/avatars/faculty-default.png"}
                alt="Faculty"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs text-gray-500">By Expert Faculty</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-gray-400 shrink-0" />
            <span className="text-xs text-gray-500">
              {course.sessionCount ?? 100}+ Sessions
            </span>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => onViewDetails?.(course)}
            className="flex-1 py-2.5 rounded-lg border-2 border-[#1E3A8A] text-[#1E3A8A] text-sm font-semibold hover:bg-[#1E3A8A] hover:text-white transition-colors duration-150"
          >
            View Details
          </button>
          <button
            onClick={() => onEnroll?.(course)}
            className="flex-1 py-2.5 rounded-lg bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA6C0A] transition-colors duration-150"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
