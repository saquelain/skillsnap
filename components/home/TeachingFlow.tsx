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
import Image from "next/image";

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

const getRadius = (width: number) => {
  if (width >= 1280) return 42;
  if (width >= 1024) return 45;
  return 48;
};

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
      className="absolute w-28 sm:w-32 md:w-36 lg:w-40 xl:w-44 will-change-transform"
      style={{
        left: `calc(50% + ${x}%)`,
        top: `calc(50% + ${y}%)`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="bg-white rounded-2xl p-3 shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 rounded-lg bg-blue-50">
            <Icon className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-[10px] text-gray-400">
            STEP {String(index + 1).padStart(2, "0")}
          </p>
        </div>
        <h3 className="font-semibold text-xs md:text-sm mb-1">
          {step.title}
        </h3>
        <p className="text-[11px] text-gray-500 truncate">
          {step.desc}
        </p>
      </div>
    </div>
  );
});

export default function TeachingFlow() {
  const [radius, setRadius] = useState(42);
  const rotationRef = useRef(0);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const handleResize = () => setRadius(getRadius(window.innerWidth));
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    // Don't run animation on mobile — component is hidden anyway
    if (window.innerWidth < 768) return;

    let frame: number;
    const animate = () => {
      rotationRef.current += 0.001;
      forceUpdate((n) => n + 1);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const rotation = rotationRef.current;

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
    <section className="bg-white w-full flex flex-col items-center py-10 sm:py-12 px-4 sm:px-6 lg:px-8">

      {/* Heading */}
      <div className="text-center max-w-xl md:max-w-2xl mb-8 md:mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">
          Our Teaching Flow
        </h2>
        <p className="text-gray-500 text-xs sm:text-sm md:text-base">
          A structured learning journey designed for real results
        </p>
      </div>

      {/* Desktop */}
      <div className="hidden md:flex relative w-full max-w-[420px] lg:max-w-[520px] xl:max-w-[600px] aspect-square items-center justify-center">
        <div className="absolute w-[95%] h-[95%] rounded-full border border-gray-200" />
        <div className="absolute w-[75%] h-[75%] rounded-full border border-gray-200" />

        {/* Center */}
        <div className="relative w-[40%] h-[40%] lg:w-[45%] lg:h-[45%] rounded-full border-4 border-orange-500 overflow-hidden bg-white shadow-xl z-10">
          <Image
            src="/assets/flow-center.webp"
            alt="Flow Center"
            fill
            className="object-cover"
            sizes="262px"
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
              <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
              <p className="text-xs text-gray-500 truncate">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}