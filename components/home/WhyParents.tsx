"use client";

import {
  BarChart2,
  Lightbulb,
  ShieldCheck,
  Gamepad2,
  HeadphonesIcon,
  FileDown,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";

// ── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: Lightbulb,
    title: "Immersive Skill-Building Sessions",
    desc: "Hands-on practice and guided learning that develop real-world competencies.",
    color: "#D97706",
    bg: "#FFFBEB",
  },
  {
    icon: ShieldCheck,
    title: "Tailored Learning Experiences",
    desc: "Adapts to individual strengths and learning needs — no one-size-fits-all.",
    color: "#1A3A8F",
    bg: "#EEF3FF",
  },
  {
    icon: BarChart2,
    title: "Consistent Smart Progress Insights",
    desc: "Data-driven reports so parents can confidently track their child's growth.",
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    icon: Gamepad2,
    title: "Gamified Learning",
    desc: "Visuals, quizzes and rewards blend together for better understanding and motivation.",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    icon: HeadphonesIcon,
    title: "24×7 Mentor Support",
    desc: "One-on-one support ensures every learner stays on track with our Ed-Tech approach.",
    color: "#0891B2",
    bg: "#ECFEFF",
  },
  {
    icon: FileDown,
    title: "Downloadable Notes & Revision Material",
    desc: "Structured notes and revision-ready resources for every concept, anytime.",
    color: "#DB2777",
    bg: "#FDF2F8",
  },
];

const stats = [
  { value: "50K+",  label: "Students Learning"  },
  { value: "4.9★",  label: "Average Rating"      },
  { value: "98%",   label: "Parent Satisfaction" },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function WhyParents() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
            For Parents
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1C2333] mb-3 leading-tight">
            Why Parents Trust SkillSnap
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-md mx-auto">
            We balance academic rigour with modern skills — and keep parents in the loop every step of the way.
          </p>
        </div>

        {/* Two column layout */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">

          {/* ── Left: Feature list ── */}
          <div className="flex-1 w-full flex flex-col gap-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-2xl transition-all duration-200 hover:shadow-md group"
                  style={{
                    background: "white",
                    border: "1px solid #E8ECF4",
                  }}
                >
                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: f.bg }}
                  >
                    <Icon size={17} style={{ color: f.color }} />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] mb-1 leading-tight">
                      {f.title}
                    </h3>
                    <p className="text-[12.5px] sm:text-[13px] text-[#6B7280] leading-relaxed">
                      {f.desc}
                    </p>
                  </div>

                  {/* Check */}
                  <CheckCircle2
                    size={16}
                    className="flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: f.color }}
                  />
                </div>
              );
            })}
          </div>

          {/* ── Right: Image + stats ── */}
          <div className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0 flex flex-col gap-6">

            {/* Image placeholder */}
            <div
              className="w-full rounded-3xl overflow-hidden relative"
              style={{
                aspectRatio: "4/5",
                background: "linear-gradient(135deg, #EEF3FF 0%, #F5F3FF 100%)",
                border: "1px solid #E8ECF4",
              }}
            >
              {/* Replace with your actual image */}
              <Image
                src="/parents-teaching-child.webp"
                alt="Parent and child learning"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
              />

              {/* Placeholder content */}
              {/* <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-2"
                  style={{ background: "#EEF3FF" }}
                >
                  <ShieldCheck size={28} style={{ color: "#1A3A8F" }} />
                </div>
                <p className="text-[13px] font-semibold text-[#6B7280]">
                  Parent + child image
                </p>
                <p className="text-[11px] text-[#9CA3AF]">
                  Replace with /assets/why-parents.jpg
                </p>
              </div> */}

              {/* Floating badge */}
              <div
                className="absolute top-4 right-4 px-3 py-2 rounded-xl shadow-lg"
                style={{ background: "white", border: "1px solid #E8ECF4" }}
              >
                <p className="text-[11px] font-bold text-[#1A3A8F]">Trusted by</p>
                <p className="text-[18px] font-extrabold text-[#1C2333] leading-tight">50K+</p>
                <p className="text-[10px] text-[#6B7280]">Families</p>
              </div>
            </div>

            {/* Stats row */}
            <div
              className="grid grid-cols-3 gap-3 p-4 rounded-2xl"
              style={{ background: "#F8F9FC", border: "1px solid #E8ECF4" }}
            >
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-[18px] sm:text-[20px] font-extrabold text-[#1C2333] leading-tight">
                    {s.value}
                  </p>
                  <p className="text-[11px] text-[#6B7280] mt-0.5 leading-tight">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}