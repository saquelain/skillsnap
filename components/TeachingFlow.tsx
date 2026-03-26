"use client";

import React, { useEffect, useState } from "react";
import {
  BookOpen, GraduationCap, Brain, RotateCcw,
  FileText, ClipboardCheck, Video, MessageCircle,
} from "lucide-react";

const steps = [
  { title: "Concept Basics", desc: "Intro + real-life clarity", icon: BookOpen },
  { title: "In-Depth Learning", desc: "7–15 days structured lectures", icon: GraduationCap },
  { title: "Smart Quizzes", desc: "Quick tests after each lecture", icon: Brain },
  { title: "Revision Mode", desc: "Key concepts + shortcuts", icon: RotateCcw },
  { title: "Premium Notes", desc: "Easy & quick revision", icon: FileText },
  { title: "Final Test", desc: "Exam-level assessment", icon: ClipboardCheck },
  { title: "Solution Videos", desc: "Learn from mistakes", icon: Video },
  { title: "Live Doubts", desc: "Ask teachers directly", icon: MessageCircle },
];

function getRadius() {
  if (typeof window === "undefined") return 42; // SSR default
  if (window.innerWidth >= 1280) return 42;
  if (window.innerWidth >= 1024) return 45;
  return 48;
}

export default function TeachingFlow() {
  const [radius, setRadius] = useState(42); // matches SSR default

  useEffect(() => {
    // Set correct radius on client after hydration
    setRadius(getRadius());

    const handleResize = () => setRadius(getRadius());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="bg-white w-full min-h-screen flex flex-col items-center py-10 sm:py-14 md:py-20 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <div className="text-center max-w-xl md:max-w-2xl mb-10 md:mb-16">
        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold mb-3">
          Our Teaching Flow
        </h1>
        <p className="text-gray-500 text-xs sm:text-sm md:text-base">
          A structured learning journey designed for real results
        </p>
      </div>

      {/* Desktop Circular Layout */}
      <div className="hidden md:flex relative w-full max-w-[600px] lg:max-w-[750px] xl:max-w-[900px] aspect-square items-center justify-center">
        <div className="absolute w-[95%] h-[95%] rounded-full border border-gray-200" />
        <div className="absolute w-[75%] h-[75%] rounded-full border border-gray-200" />

        <div className="w-[40%] h-[40%] lg:w-[45%] lg:h-[45%] rounded-full border-4 border-orange-500 flex items-center justify-center overflow-hidden bg-white shadow-xl">
          <img src="/assets/flow-center.jpg" alt="Flow Center" className="w-full h-full object-cover" />
        </div>

        {steps.map((step, index) => {
          const Icon = step.icon;
          const angle = (index / steps.length) * 2 * Math.PI;
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);

          return (
            <div
              key={index}
              className="absolute w-36 sm:w-40 md:w-44 lg:w-52 xl:w-56 bg-white rounded-2xl p-3 sm:p-4 shadow-md hover:shadow-2xl border border-gray-100 transition-all duration-300"
              style={{
                left: `calc(50% + ${x}%)`,
                top: `calc(50% + ${y}%)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 sm:p-2 rounded-lg bg-blue-50">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                </div>
                <p className="text-[10px] sm:text-xs text-gray-400">
                  STEP {String(index + 1).padStart(2, "0")}
                </p>
              </div>
              <h3 className="font-semibold text-xs sm:text-sm md:text-base mb-1">{step.title}</h3>
              <p className="text-[10px] sm:text-xs md:text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Mobile + Tablet Layout */}
      <div className="grid md:hidden grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-5xl">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-lg border border-gray-100 transition duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-blue-50">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-xs text-gray-400">STEP {String(index + 1).padStart(2, "0")}</p>
              </div>
              <h3 className="font-semibold text-sm sm:text-base mb-1">{step.title}</h3>
              <p className="text-xs sm:text-sm text-gray-500">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}