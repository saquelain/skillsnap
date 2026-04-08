"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export interface Course {
  id: string;
  title: string;
  description: string;
  subject: string;
  subjectLabel?: string;
  price: number;
  originalPrice?: number;
  badge?: "CORE" | "ACHIEVER" | "FUTURE PLUS";
  image: string;
  facultyAvatar?: string;
  sessionCount?: number;
  slug: string;
}

interface CourseListingSectionProps {
  classLabel: string;
  courses: Course[];
  classSlug: string;
}

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function CourseCard({ course, classSlug }: { course: Course; classSlug: string }) {
  const router = useRouter();

  const discount =
    course.originalPrice && course.originalPrice > course.price
      ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
      : null;

  console.log('course: ', course.image);

  return (
    <div
      className="bg-white rounded-3xl overflow-hidden flex flex-col gap-5 p-4"
      style={{ outline: "1px solid #E2E0E5" }}
    >
      {/* ── Thumbnail ── */}
      <div
        className="relative w-full h-[230px] rounded-xl flex flex-col justify-end pb-3 px-4"
        style={{ backgroundColor: "#FF5E54" }}
      >
        <Image src={course.image} alt={course.title} fill className="object-cover" />

        {course.badge && (
          <div
            className="absolute flex items-center justify-center px-6 py-1 z-10"
            style={{
              top: -16,
              left: -16,
              background: "linear-gradient(324deg, #F16022 0%, #FFDED0 100%)",
            }}
          >
            <span className="text-white text-base font-medium leading-6">{course.badge}</span>
          </div>
        )}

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
          <div className="flex flex-col gap-3">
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

            <h3
              className="text-[#262626] text-2xl font-semibold leading-9"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {course.title}
            </h3>

            <p
              className="text-[#474967] text-base font-normal leading-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {course.description}
            </p>
          </div>

          <div className="flex items-center gap-[5px]">
            <div
              className="flex items-center gap-2 px-2 py-2 rounded-full"
              style={{ outline: "1px solid #E2E0E5" }}
            >
              <div className="relative w-5 h-5 rounded-full overflow-hidden shrink-0">
                <Image
                  src={course.facultyAvatar ?? "/assets/avatars/faculty-default.png"}
                  alt="Faculty"
                  fill
                  className="object-cover"
                />
              </div>
              <span
                className="text-[#262626] text-xs font-medium leading-[18px]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                By Expert Faculty
              </span>
            </div>

            <div
              className="flex items-center gap-2 px-2 py-2 rounded-full"
              style={{ outline: "1px solid #E2E0E5" }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="10" fill="#9899B3" />
                <path d="M8 7L14 10L8 13V7Z" fill="#FFFFFF" />
              </svg>
              <span
                className="text-[#262626] text-xs font-medium leading-[18px]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {course.sessionCount ?? 100}+ Sessions
              </span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/courses/${classSlug}/${course.slug}`)}
            className="flex-1 py-3 px-[30px] bg-[#042F87] rounded-[10px] text-[#E2E0E5] text-base font-semibold leading-6 text-center hover:bg-[#031f5a] transition-colors"
          >
            View Details
          </button>
          <button
            onClick={() => router.push("/admission")}
            className="flex-1 py-3 px-[30px] bg-[#FE6006] rounded-[10px] text-[#E2E0E5] text-base font-semibold leading-6 text-center hover:bg-[#d94f00] transition-colors"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CourseListingSection({
  classLabel,
  courses,
  classSlug,
}: CourseListingSectionProps) {
  if (!courses.length) {
    return (
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            {classLabel} Courses
          </h2>
          <p className="text-[#474967] text-base">No courses available yet.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          {classLabel} Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} classSlug={classSlug} />
          ))}
        </div>
      </div>
    </section>
  );
}