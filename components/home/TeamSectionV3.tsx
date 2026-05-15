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

export default function TeamSectionV3({ title = "Meet Our Super Learning Heroes", subtitle = "Experienced educators who make every subject engaging, clear, and exam-ready." }: TeamSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (dir: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = 240 + 16;
    container.scrollBy({ left: dir === "right" ? cardWidth : -cardWidth, behavior: "smooth" });
    setActiveIndex((prev) => dir === "right" ? Math.min(prev + 1, team.length - 1) : Math.max(prev - 1, 0));
  };

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs font-bold text-orange-500 uppercase tracking-widest mb-3">Our Educators</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h2>
            <p className="text-gray-400 text-sm mt-2 max-w-md">{subtitle}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll("left")} disabled={activeIndex === 0} className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 disabled:opacity-30 hover:border-gray-400 transition-all">
              <ChevronLeft size={16} />
            </button>
            <button onClick={() => scroll("right")} disabled={activeIndex === team.length - 1} className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 disabled:opacity-30 hover:border-gray-400 transition-all">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory" }}>
          {team.map((member, i) => (
            <div key={i} className="flex-shrink-0 group cursor-pointer" style={{ width: 240, scrollSnapAlign: "start" }}>
              {/* Photo */}
              <div className="relative rounded-2xl overflow-hidden mb-4" style={{ height: 280 }}>
                <img src={member.image} alt={member.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                {/* Colored bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: member.color }} />
              </div>

              {/* Info */}
              <div className="space-y-1.5">
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full" style={{ background: member.color + "15", color: member.color }}>
                  {member.subject}
                </span>
                <h3 className="text-[15px] font-bold text-gray-900">{member.name}</h3>
                <p className="text-xs font-medium text-gray-400">{member.role} · {member.experience}</p>
                <p className="text-xs text-gray-400 leading-relaxed pt-1">{member.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-1.5 mt-8">
          {team.map((_, i) => (
            <button key={i} onClick={() => { scrollRef.current?.scrollTo({ left: i * (240 + 16), behavior: "smooth" }); setActiveIndex(i); }}
              className="rounded-full border-none cursor-pointer transition-all duration-300"
              style={{ width: i === activeIndex ? 20 : 6, height: 6, background: i === activeIndex ? "#1A3A8F" : "#E5E7EB" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}