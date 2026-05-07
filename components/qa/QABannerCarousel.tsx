"use client";

import { useState, useEffect } from "react";

const SLIDES = [
  {
    id: 1,
    bg: "#1A3A8F",
    title: "Your Exam Success, Personally Taken Care Of",
    subtitle: "1:1 expert mentors customize learning to your strength and weaknesses – so you score higher in school, IIT JEE and NEET entrance exams.",
    cta: "Know More",
    href: "https://wa.me/919311933962?text=Hi%2C%20I%20want%20to%20know%20more%20about%20SkillSnap%20mentorship",
  },
  {
    id: 2,
    bg: "#0F2A6B",
    title: "Practice 1000+ MCQs Chapter-wise",
    subtitle: "Boost your CBSE exam score with our curated question bank across all subjects and classes.",
    cta: "Get Free Demo",
    href: "https://wa.me/919311933962?text=Hi%2C%20I%20want%20a%20free%20demo",
  },
  {
    id: 3,
    bg: "#1E4D8C",
    title: "Score Higher With Expert Guidance",
    subtitle: "Join thousands of students who improved their grades with SkillSnap's personalized learning approach.",
    cta: "Talk to a Mentor",
    href: "https://wa.me/919311933962?text=Hi%2C%20I%20want%20to%20talk%20to%20a%20mentor",
  },
];

export default function QABannerCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <div
      className="relative rounded-2xl overflow-hidden transition-all duration-500"
      style={{ background: slide.bg, minHeight: 120 }}
    >
      <div className="flex items-center justify-between px-6 py-5 gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold text-base leading-snug">
            {slide.title}
          </h3>
          <p className="text-blue-200 text-xs mt-1 line-clamp-2">
            {slide.subtitle}
          </p>
        </div>
        <a
          href={slide.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 bg-white text-[#1A3A8F] font-bold text-xs px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap"
        >
          {slide.cta} ↗
        </a>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-1.5 pb-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all ${
              i === current ? "bg-white w-4 h-1.5" : "bg-white/40 w-1.5 h-1.5"
            }`}
          />
        ))}
      </div>
    </div>
  );
}