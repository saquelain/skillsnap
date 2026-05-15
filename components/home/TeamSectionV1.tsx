"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const team = [
  { name: "Pooja Yadav", role: "English Faculty", experience: "5 years", desc: "A NET-qualified teacher with 5 years' experience, she helps students master English confidently on their first try.", image: "/assets/team1.png", color: "#7C3AED", gradient: "from-purple-50 to-white", subject: "English" },
  { name: "Manish Dudi", role: "Mathematics Expert", experience: "5 years", desc: "With 5 years teaching, he blends humor and depth. His teaching helps students enjoy math and gain real clarity.", image: "/assets/team2.png", color: "#1A3A8F", gradient: "from-blue-50 to-white", subject: "Maths" },
  { name: "Krati Sahu", role: "Social Science Expert", experience: "8 years", desc: "With over 8 years teaching, she makes Social Science relatable and easy to understand for every student.", image: "/assets/team3.png", color: "#059669", gradient: "from-emerald-50 to-white", subject: "Social Science" },
  { name: "Anand Kumar", role: "Coding Instructor", experience: "5 years", desc: "With 5 years teaching, he makes coding simple and practical, focusing on logic and future tech skills.", image: "/assets/team4.png", color: "#EA580C", gradient: "from-orange-50 to-white", subject: "Coding" },
  { name: "Varsha Kumari", role: "Science Faculty", experience: "6 years", desc: "With 6 years of experience, she simplifies science concepts and makes learning practical and engaging.", image: "/assets/team5.png", color: "#0891B2", gradient: "from-cyan-50 to-white", subject: "Science" },
];

interface TeamSectionProps {
  title?: string;
  subtitle?: string;
}

export default function TeamSectionV1({ title = "Meet Our Super Learning Heroes", subtitle = "Experienced educators who make every subject engaging, clear, and exam-ready." }: TeamSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (dir: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = 380 + 16;
    container.scrollBy({ left: dir === "right" ? cardWidth : -cardWidth, behavior: "smooth" });
    setActiveIndex((prev) => dir === "right" ? Math.min(prev + 1, team.length - 1) : Math.max(prev - 1, 0));
  };

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-10">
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
            <button onClick={() => scroll("right")} disabled={activeIndex === team.length - 1} className="w-10 h-10 rounded-full flex items-center justify-center transition-all disabled:opacity-30" style={{ background: "#1A3A8F", color: "white" }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory" }}>
          {team.map((member, i) => (
            <div key={i} className={`flex-shrink-0 rounded-2xl overflow-hidden bg-gradient-to-br ${member.gradient} border border-gray-100`} style={{ width: 380, scrollSnapAlign: "start", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <div className="flex items-stretch h-full">
                {/* Photo */}
                <div className="w-40 flex-shrink-0 relative overflow-hidden">
                  <img src={member.image} alt={member.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to right, transparent 70%, ${member.gradient.includes('purple') ? '#faf5ff' : member.gradient.includes('blue') ? '#eff6ff' : member.gradient.includes('emerald') ? '#ecfdf5' : member.gradient.includes('orange') ? '#fff7ed' : '#ecfeff'})` }} />
                </div>
                {/* Content */}
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full mb-3 text-white" style={{ background: member.color }}>
                      {member.subject}
                    </span>
                    <h3 className="text-base font-bold text-[#1C2333]">{member.name}</h3>
                    <p className="text-xs font-semibold mt-0.5" style={{ color: member.color }}>{member.role}</p>
                    <p className="text-xs text-gray-500 mt-2.5 leading-relaxed">{member.desc}</p>
                  </div>
                  <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-gray-100">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: member.color }} />
                    <span className="text-[11px] font-semibold text-gray-400">{member.experience} experience</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {team.map((_, i) => (
            <button key={i} onClick={() => { scrollRef.current?.scrollTo({ left: i * (380 + 16), behavior: "smooth" }); setActiveIndex(i); }}
              className="rounded-full border-none cursor-pointer transition-all duration-300"
              style={{ width: i === activeIndex ? 24 : 8, height: 8, background: i === activeIndex ? "#1A3A8F" : "#D1D5DB" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}