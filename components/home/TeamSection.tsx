"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────

const team = [
  {
    name: "Pooja Yadav",
    role: "English Faculty",
    experience: "5 years",
    desc: "A NET-qualified teacher with 5 years' experience, she helps students master English confidently on their first try.",
    image: "/assets/team1.png",
    color: "#7C3AED",
    bg: "#F5F3FF",
    subject: "English",
  },
  {
    name: "Manish Dudi",
    role: "Mathematics Expert",
    experience: "5 years",
    desc: "With 5 years teaching, he blends humor and depth. His teaching helps students enjoy math and gain real clarity.",
    image: "/assets/team2.png",
    color: "#1A3A8F",
    bg: "#EEF3FF",
    subject: "Maths",
  },
  {
    name: "Krati Sahu",
    role: "Social Science Expert",
    experience: "8 years",
    desc: "With over 8 years teaching, she makes Social Science relatable and easy to understand for every student.",
    image: "/assets/team3.png",
    color: "#059669",
    bg: "#ECFDF5",
    subject: "Social Science",
  },
  {
    name: "Anand Kumar",
    role: "Coding Instructor",
    experience: "5 years",
    desc: "With 5 years teaching, he makes coding simple and practical, focusing on logic and future tech skills.",
    image: "/assets/team4.png",
    color: "#EA580C",
    bg: "#FFF7ED",
    subject: "Coding",
  },
  {
    name: "Varsha Kumari",
    role: "Science Faculty",
    experience: "6 years",
    desc: "With 6 years of experience, she simplifies science concepts and makes learning practical and engaging.",
    image: "/assets/team5.png",
    color: "#0891B2",
    bg: "#ECFEFF",
    subject: "Science",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

interface TeamSectionProps {
  title?: string;
  subtitle?: string;
}

export default function TeamSection({
  title = "Meet Our Super Learning Heroes",
  subtitle = "Experienced educators who make every subject engaging, clear, and exam-ready.",
}: TeamSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (dir: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.querySelector("div")?.offsetWidth ?? 300;
    const gap = 20;
    container.scrollBy({ left: dir === "right" ? cardWidth + gap : -(cardWidth + gap), behavior: "smooth" });

    setActiveIndex((prev) =>
      dir === "right"
        ? Math.min(prev + 1, team.length - 1)
        : Math.max(prev - 1, 0)
    );
  };

  return (
    <section className="w-full bg-[#F8F9FC] py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Our Educators
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1C2333] leading-tight">
              Meet Our Super Learning Heroes
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base mt-2 max-w-md">
              Experienced educators who make every subject engaging, clear, and exam-ready.
            </p>
          </div>

          {/* Arrow controls */}
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={() => scroll("left")}
              disabled={activeIndex === 0}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all border-none cursor-pointer"
              style={{
                background: activeIndex === 0 ? "#F3F4F6" : "white",
                border: `1.5px solid ${activeIndex === 0 ? "#E8ECF4" : "#1A3A8F"}`,
                color: activeIndex === 0 ? "#D1D5DB" : "#1A3A8F",
                cursor: activeIndex === 0 ? "not-allowed" : "pointer",
                boxShadow: activeIndex === 0 ? "none" : "0 2px 8px rgba(26,58,143,0.15)",
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={activeIndex === team.length - 1}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all border-none cursor-pointer"
              style={{
                background: activeIndex === team.length - 1 ? "#F3F4F6" : "#1A3A8F",
                border: `1.5px solid ${activeIndex === team.length - 1 ? "#E8ECF4" : "#1A3A8F"}`,
                color: activeIndex === team.length - 1 ? "#D1D5DB" : "white",
                cursor: activeIndex === team.length - 1 ? "not-allowed" : "pointer",
                boxShadow: activeIndex === team.length - 1 ? "none" : "0 2px 8px rgba(26,58,143,0.25)",
              }}
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4"
          style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory" }}
        >
          {team.map((member, i) => (
            <div
              key={i}
              className="flex-shrink-0 rounded-2xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{
                width: "260px",
                background: "white",
                border: "1px solid #E8ECF4",
                scrollSnapAlign: "start",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              }}
            >
              {/* Image area */}
              <div
                className="relative w-full flex items-end justify-center overflow-hidden"
                style={{
                  height: 240,
                  background: member.bg,
                }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />

                {/* Subject pill */}
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold"
                  style={{ background: member.color, color: "white" }}
                >
                  {member.subject}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-2 flex-1">
                <div>
                  <h3 className="text-[15px] font-bold text-[#1C2333] leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-[12.5px] font-semibold mt-0.5" style={{ color: member.color }}>
                    {member.role}
                  </p>
                </div>

                <p className="text-[12.5px] text-[#6B7280] leading-relaxed flex-1">
                  {member.desc}
                </p>

                {/* Experience badge */}
                <div
                  className="flex items-center gap-1.5 mt-1 pt-3"
                  style={{ borderTop: "1px solid #F3F4F6" }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: member.color }}
                  />
                  <span className="text-[11.5px] font-semibold text-[#6B7280]">
                    {member.experience} of teaching experience
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {team.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                const container = scrollRef.current;
                if (!container) return;
                const cardWidth = 260 + 20;
                container.scrollTo({ left: i * cardWidth, behavior: "smooth" });
                setActiveIndex(i);
              }}
              className="rounded-full border-none cursor-pointer transition-all duration-300"
              style={{
                width: i === activeIndex ? 24 : 8,
                height: 8,
                background: i === activeIndex ? "#1A3A8F" : "#D1D5DB",
              }}
              aria-label={`Go to ${team[i].name}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}