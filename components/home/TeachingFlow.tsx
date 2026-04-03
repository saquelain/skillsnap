"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  BookOpen,
  GraduationCap,
  Brain,
  RotateCcw,
  FileText,
  ClipboardCheck,
  Video,
  MessageCircle,
} from "lucide-react";

/* =======================
   Data (static)
======================= */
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

/* =======================
   Utils
======================= */
const getRadius = (width: number) => {
  if (width >= 1280) return 42;
  if (width >= 1024) return 45;
  return 48;
};

/* =======================
   Types
======================= */
interface Step {
  title: string;
  desc: string;
  icon: React.ElementType;
}

interface OrbitCardProps {
  step: Step;
  index: number;
  total: number;
  radius: number;
  rotation: number;
}

/* =======================
   Orbit Card (memoized)
======================= */
const OrbitCard = React.memo(function OrbitCard({
  step,
  index,
  total,
  radius,
  rotation,
}: OrbitCardProps) {
  const Icon = step.icon;

  const baseAngle = (index / total) * 2 * Math.PI - Math.PI / 2;
  const angle = baseAngle + rotation;

  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);

  return (
    <div
      className="absolute w-36 sm:w-40 md:w-44 lg:w-52 xl:w-56 will-change-transform"
      style={{
        left: `calc(50% + ${x}%)`,
        top: `calc(50% + ${y}%)`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 sm:p-2 rounded-lg bg-blue-50">
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
          </div>
          <p className="text-[10px] sm:text-xs text-gray-400">
            STEP {String(index + 1).padStart(2, "0")}
          </p>
        </div>

        <h3 className="font-semibold text-xs sm:text-sm md:text-base mb-1">
          {step.title}
        </h3>

        {/* single line + small */}
        <p className="text-[12px] text-gray-500 truncate">
          {step.desc}
        </p>
      </div>
    </div>
  );
});

/* =======================
   Main Component
======================= */
export default function TeachingFlow() {
  const [radius, setRadius] = useState(42);

  // 🔥 no re-render rotation
  const rotationRef = useRef(0);
  const [, forceUpdate] = useState(0);

  /* Resize handler */
  useEffect(() => {
    const handleResize = () => {
      setRadius(getRadius(window.innerWidth));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Smooth animation */
  useEffect(() => {
    let frame: number;

    const animate = () => {
      rotationRef.current += 0.001; // smooth orbit
      forceUpdate((n) => n + 1); // minimal re-render trigger
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const rotation = rotationRef.current;

  /* Memo render */
  const orbitCards = useMemo(() => {
    return steps.map((step, index) => (
      <OrbitCard
        key={step.title}
        step={step}
        index={index}
        total={steps.length}
        radius={radius}
        rotation={rotation}
      />
    ));
  }, [radius, rotation]);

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

      {/* Desktop */}
      <div className="hidden md:flex relative w-full max-w-[600px] lg:max-w-[750px] xl:max-w-[900px] aspect-square items-center justify-center">

        <div className="absolute w-[95%] h-[95%] rounded-full border border-gray-200" />
        <div className="absolute w-[75%] h-[75%] rounded-full border border-gray-200" />

        {/* Center */}
        <div className="w-[40%] h-[40%] lg:w-[45%] lg:h-[45%] rounded-full border-4 border-orange-500 flex items-center justify-center overflow-hidden bg-white shadow-xl z-10">
          <img
            src="/assets/flow-center.jpg"
            alt="Flow Center"
            className="w-full h-full object-cover"
          />
        </div>

        {orbitCards}
      </div>

      {/* Mobile */}
      <div className="grid md:hidden grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-5xl">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-lg bg-blue-50">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-xs text-gray-400">
                  STEP {String(index + 1).padStart(2, "0")}
                </p>
              </div>

              <h3 className="font-semibold text-sm mb-1">
                {step.title}
              </h3>

              <p className="text-xs text-gray-500 truncate">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}