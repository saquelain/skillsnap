"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const team = [
  { name: "Pooja Yadav", role: "English Faculty", experience: "5 years", desc: "A NET-qualified teacher with 5 years' experience, she helps students master English confidently on their first try.", image: "/assets/team1.png", color: "#7C3AED", subject: "English" },
  { name: "Manish Dudi", role: "Mathematics Expert", experience: "5 years", desc: "With 5 years teaching, he blends humor and depth. His teaching helps students enjoy math and gain real clarity.", image: "/assets/team2.png", color: "#1A3A8F", subject: "Maths" },
  { name: "Krati Sahu", role: "Social Science Expert", experience: "8 years", desc: "With over 8 years teaching, she makes Social Science relatable and easy to understand for every student.", image: "/assets/team3.png", color: "#059669", subject: "Social Science" },
  { name: "Anand Kumar", role: "Coding Instructor", experience: "5 years", desc: "With 5 years teaching, he makes coding simple and practical, focusing on logic and future tech skills.", image: "/assets/team4.png", color: "#EA580C", subject: "Coding" },
  { name: "Varsha Kumari", role: "Science Faculty", experience: "6 years", desc: "With 6 years of experience, she simplifies science concepts and makes learning practical and engaging.", image: "/assets/team5.png", color: "#0891B2", subject: "Science" },
];

interface TeamSectionProps {
  title?: string;
  subtitle?: string;
}

export default function TeamSectionV4({ title = "Meet Our Super Learning Heroes", subtitle = "Experienced educators who make every subject engaging, clear, and exam-ready." }: TeamSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (dir: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = 280 + 16;
    container.scrollBy({ left: dir === "right" ? cardWidth : -cardWidth, behavior: "smooth" });
    setActiveIndex((prev) => dir === "right" ? Math.min(prev + 1, team.length - 1) : Math.max(prev - 1, 0));
  };

  return (
    <section className="w-full bg-[#F8F9FC] py-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-bold text-orange-500 uppercase tracking-widest mb-3">Our Educators</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1C2333]">{title}</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-md">{subtitle}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll("left")} disabled={activeIndex === 0} className="w-10 h-10 rounded-full border flex items-center justify-center transition-all disabled:opacity-30" style={{ borderColor: "#1A3A8F", color: "#1A3A8F" }}>
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => scroll("right")} disabled={activeIndex === team.length - 1} className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30" style={{ background: "#1A3A8F", color: "white" }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory" }}>
          {team.map((member, i) => (
            <div key={i} className="flex-shrink-0 rounded-2xl overflow-hidden group relative"
              style={{ width: 280, height: 380, scrollSnapAlign: "start", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>

              {/* Full bleed photo */}
              <img src={member.image} alt={member.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />

              {/* Gradient overlay */}
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)" }} />

              {/* Top badge */}
              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-bold px-3 py-1.5 rounded-full text-white backdrop-blur-sm" style={{ background: member.color + "CC" }}>
                  {member.subject}
                </span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-base font-bold text-white">{member.name}</h3>
                <p className="text-xs font-semibold mt-0.5" style={{ color: member.color === "#1A3A8F" ? "#93C5FD" : member.color === "#7C3AED" ? "#C4B5FD" : member.color === "#059669" ? "#6EE7B7" : member.color === "#EA580C" ? "#FED7AA" : "#A5F3FC" }}>
                  {member.role}
                </p>

                {/* Expandable desc on hover */}
                <div className="overflow-hidden transition-all duration-300 max-h-0 group-hover:max-h-20">
                  <p className="text-xs text-gray-300 leading-relaxed mt-2">{member.desc}</p>
                </div>

                <div className="flex items-center gap-1.5 mt-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-white opacity-60" />
                  <span className="text-[11px] text-gray-400">{member.experience} experience</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {team.map((_, i) => (
            <button key={i} onClick={() => { scrollRef.current?.scrollTo({ left: i * (280 + 16), behavior: "smooth" }); setActiveIndex(i); }}
              className="rounded-full border-none cursor-pointer transition-all duration-300"
              style={{ width: i === activeIndex ? 24 : 8, height: 8, background: i === activeIndex ? "#1A3A8F" : "#D1D5DB" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}