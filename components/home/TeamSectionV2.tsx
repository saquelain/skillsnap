"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const team = [
  { name: "Pooja Yadav", role: "English Faculty", experience: "5 years", desc: "A NET-qualified teacher with 5 years' experience, she helps students master English confidently on their first try.", image: "/assets/team1.png", color: "#A78BFA", subject: "English" },
  { name: "Manish Dudi", role: "Mathematics Expert", experience: "5 years", desc: "With 5 years teaching, he blends humor and depth. His teaching helps students enjoy math and gain real clarity.", image: "/assets/team2.png", color: "#60A5FA", subject: "Maths" },
  { name: "Krati Sahu", role: "Social Science Expert", experience: "8 years", desc: "With over 8 years teaching, she makes Social Science relatable and easy to understand for every student.", image: "/assets/team3.png", color: "#34D399", subject: "Social Science" },
  { name: "Anand Kumar", role: "Coding Instructor", experience: "5 years", desc: "With 5 years teaching, he makes coding simple and practical, focusing on logic and future tech skills.", image: "/assets/team4.png", color: "#FB923C", subject: "Coding" },
  { name: "Varsha Kumari", role: "Science Faculty", experience: "6 years", desc: "With 6 years of experience, she simplifies science concepts and makes learning practical and engaging.", image: "/assets/team5.png", color: "#22D3EE", subject: "Science" },
];

interface TeamSectionProps {
  title?: string;
  subtitle?: string;
}

export default function TeamSectionV2({ title = "Meet Our Super Learning Heroes", subtitle = "Experienced educators who make every subject engaging, clear, and exam-ready." }: TeamSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (dir: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = 260 + 16;
    container.scrollBy({ left: dir === "right" ? cardWidth : -cardWidth, behavior: "smooth" });
    setActiveIndex((prev) => dir === "right" ? Math.min(prev + 1, team.length - 1) : Math.max(prev - 1, 0));
  };

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-10" style={{ background: "#0F172A" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-bold text-orange-400 uppercase tracking-widest mb-3">Our Educators</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{title}</h2>
            <p className="text-slate-400 text-sm mt-2 max-w-md">{subtitle}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll("left")} disabled={activeIndex === 0} className="w-10 h-10 rounded-full border border-slate-600 flex items-center justify-center text-slate-400 disabled:opacity-30 hover:border-white hover:text-white transition-all">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => scroll("right")} disabled={activeIndex === team.length - 1} className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30 transition-all" style={{ background: "#1A3A8F", color: "white" }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory" }}>
          {team.map((member, i) => (
            <div key={i} className="flex-shrink-0 rounded-2xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1"
              style={{ width: 260, scrollSnapAlign: "start", background: "#1E293B", border: "1px solid #334155" }}>
              {/* Photo with colored ring */}
              <div className="relative h-56 overflow-hidden">
                <img src={member.image} alt={member.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #1E293B 0%, transparent 60%)" }} />
                {/* Ring accent */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full border-2 flex items-center justify-center" style={{ borderColor: member.color }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: member.color }} />
                </div>
                <span className="absolute bottom-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ background: member.color + "22", color: member.color, border: `1px solid ${member.color}44` }}>
                  {member.subject}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-2 flex-1">
                <h3 className="text-[15px] font-bold text-white">{member.name}</h3>
                <p className="text-xs font-semibold" style={{ color: member.color }}>{member.role}</p>
                <p className="text-xs text-slate-400 leading-relaxed flex-1">{member.desc}</p>
                <div className="flex items-center gap-1.5 mt-2 pt-3 border-t border-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: member.color }} />
                  <span className="text-[11px] font-semibold text-slate-500">{member.experience} experience</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {team.map((_, i) => (
            <button key={i} onClick={() => { scrollRef.current?.scrollTo({ left: i * (260 + 16), behavior: "smooth" }); setActiveIndex(i); }}
              className="rounded-full border-none cursor-pointer transition-all duration-300"
              style={{ width: i === activeIndex ? 24 : 8, height: 8, background: i === activeIndex ? "#60A5FA" : "#334155" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}