import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import CourseDetailHero from "@/components/courses/CourseDetailHero";
import CourseDetailsSection from "@/components/courses/CourseDetailsSection";
import BatchScheduleSection from "@/components/courses/BatchScheduleSection";
import FAQSection from "@/components/shared/FAQSection";
import BlogPostContent from "@/components/blog/BlogPostContent";
import { getCourseBySlug } from "@/lib/api";

const CLASS_SLUG_MAP: Record<string, string> = {
  "6":  "cbse-class-6",
  "7":  "cbse-class-7",
  "8":  "cbse-class-8",
  "9":  "cbse-class-9",
  "10": "cbse-class-10",
};

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string; courseSlug: string }>;
}) {
  const { courseSlug } = await params;

  let course: any = null;

  try {
    course = await getCourseBySlug(courseSlug);
  } catch (error) {
    notFound();
  }

  if (!course) notFound();

  const faqs = (course.faqs ?? []).map((f: any) => ({
    question: f.question,
    answer: f.answer,
  }));

  const classSlug = CLASS_SLUG_MAP[course.class] ?? "cbse-class-6";

  const subjects = (course.subjectTags ?? []).map((tag: string) => ({
    label: tag,
    href: "#",
  }));

  return (
    <>
      <Navbar />

      <CourseDetailHero
        title={course.title}
        description={course.tagline ?? ""}
        thumbnailImage={course.coverImage ?? "/assets/courses/class6-all.jpg"}
      />

      {/* Main content + enroll sidebar */}
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row items-start gap-14 lg:gap-20">

          {/* ── Left: Dynamic blocks ── */}
          <div className="flex-1 min-w-0">
            {course.blocks && course.blocks.length > 0 ? (
              <div className="flex flex-col gap-6">
                {course.blocks.map((block: any, i: number) => {
                  if (block.type === "paragraph") return <p key={i} className="text-[#474967] text-base leading-7">{block.text}</p>;
                  if (block.type === "heading") return <h2 key={i} className="text-[#262626] text-2xl font-bold leading-snug mt-4">{block.text}</h2>;
                  if (block.type === "quote") return <blockquote key={i} className="border-l-4 border-[#FE6006] pl-4 text-[#474967] italic leading-7">{block.text}</blockquote>;
                  if (block.type === "image") return <img key={i} src={block.src} loading="lazy" decoding="async" alt={block.alt ?? ""} className="w-full rounded-2xl object-cover" />;
                  if (block.type === "bullets") return (
                    <ul key={i} className="flex flex-col gap-2 pl-2">
                      {block.items.map((item: string, j: number) => (
                        <li key={j} className="text-[#474967] text-base leading-7 flex items-start gap-2">
                          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#474967] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                  if (block.type === "numbered") return (
                    <ol key={i} className="flex flex-col gap-3 pl-2 list-none">
                      {block.items.map((item: string, j: number) => (
                        <li key={j} className="text-[#474967] text-base leading-7">
                          <span className="font-semibold text-[#262626]">{j + 1}. </span>{item}
                        </li>
                      ))}
                    </ol>
                  );
                  return null;
                })}
              </div>
            ) : (
              <p className="text-[#474967] text-base">Course content coming soon.</p>
            )}
          </div>

          {/* ── Right: Enroll sidebar ── */}
          <div
            className="w-full xl:w-[400px] xl:flex-shrink-0 bg-white rounded-3xl flex flex-col gap-8 px-8 pt-12 pb-8"
            style={{ boxShadow: "0px 8px 12px rgba(150, 140, 165, 0.12)" }}
          >
            <div className="flex flex-col gap-5">
              {/* Price */}
              <div className="flex flex-row gap-[18px] flex-wrap">
                <span className="text-[#262626] text-3xl sm:text-[36px] font-bold leading-tight">
                  ₹{course.price.toLocaleString("en-IN")}
                </span>
                {course.originalPrice > course.price && (
                  <>
                    <span className="text-[#555555] text-xl font-normal leading-[30px] line-through">
                      ₹{course.originalPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[#555555] text-xl font-medium leading-[30px]">
                      {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% off
                    </span>
                  </>
                )}
              </div>

              {/* EMI badges */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FE6006] shrink-0" />
                  <span className="text-[#FE6006] text-base font-semibold leading-6">No cost EMI available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FE6006] shrink-0" />
                  <span className="text-[#FE6006] text-base font-semibold leading-6">Customize EMI option</span>
                </div>
              </div>

              <hr className="border-[#D0D0DD]" />

              {/* Enroll points */}
              {course.enrollPoints && course.enrollPoints.length > 0 && (
                <ul className="flex flex-col gap-2">
                  {course.enrollPoints.map((point: string, i: number) => (
                    <li key={i} className="text-black text-base font-medium leading-6 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-black flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              <hr className="border-[#D0D0DD]" />
            </div>

            {/* Enroll button */}
            <a
              href="/admission"
              className="w-full text-center py-3 px-8 bg-[#FE6006] hover:bg-[#d94f00] transition-colors rounded-[10px] text-[#E2E0E5] text-base font-semibold leading-6"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </section>

      <BatchScheduleSection
        courseLabel={`${course.title}`}
        latestBatch="06 Apr 2026"
        nextBatch="Coming Soon"
        subjects={subjects}
      />

      {faqs.length > 0 && <FAQSection hideImage faqs={faqs} />}

      <Footer />
    </>
  );
}