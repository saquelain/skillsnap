"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star, BookOpen, Users, Trophy } from "lucide-react";
import Image from "next/image";

// ── Carousel Data ────────────────────────────────────────────────────────────
// Replace src with your actual banner images later

const slides = [
  {
    src: "/assets/banner-1.jpeg",   // replace with your image
    alt: "Banner 1",
    href: "/courses/cbse-class-10",
  },
  // {
  //   src: "/assets/banner-2.jpg",   // replace with your image
  //   alt: "Banner 2",
  //   href: "/courses/cbse-class-9",
  // },
  // {
  //   src: "/assets/banner-3.jpg",   // replace with your image
  //   alt: "Banner 3",
  //   href: "/contact",
  // },
];

// ── Feature Cards Data ───────────────────────────────────────────────────────

const features = [
  {
    icon: BookOpen,
    iconBg: "#EEF3FF",
    iconColor: "#1A3A8F",
    title: "Daily Structured",
    desc: "Planned Streamed Lectures",
  },
  {
    icon: Star,
    iconBg: "#FFF7E6",
    iconColor: "#F59E0B",
    title: "Smart Practice",
    desc: "Tests, Quizzes & Assessments",
  },
  {
    icon: Users,
    iconBg: "#F0FDF4",
    iconColor: "#16A34A",
    title: "24/7 Support",
    desc: "Instant doubt help",
  },
  {
    icon: Trophy,
    iconBg: "#FFF0F0",
    iconColor: "#EF4444",
    title: "Parent Insights",
    desc: "Progress reports & updates",
  },
];

// ── Placeholder Banner (shown until real images load) ────────────────────────

const PLACEHOLDER_COLORS = ["#1A3A8F", "#0B4F6C", "#1A5E38"];
const PLACEHOLDER_TEXTS  = [
  "CBSE Class 10 Board Prep 2026",
  "CBSE Class 9 — Build Your Foundation",
  "Talk to an Academic Mentor Today",
];

// ── Main Component ───────────────────────────────────────────────────────────
interface HeroSectionProps {
  bannerImage?: string;
  hideFeatureCard?: boolean;
}

export default function HeroSection({ bannerImage, hideFeatureCard }: HeroSectionProps) {
  const [current, setCurrent] = useState(0);
  const [imageErrors, setImageErrors] = useState<boolean[]>(slides.map(() => false));

  const total = slides.length;

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const handleImageError = (index: number) => {
    setImageErrors((prev) => {
      const updated = [...prev];
      updated[index] = true;
      return updated;
    });
  };

  return (
    <section className="relative w-full bg-white">

      {/* ── Carousel ── */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/5.5", minHeight: 200 }}>

      {/* ── LCP anchor: SSR-rendered, always in HTML, no JS needed ── */}
      <img
        src="/assets/banner-1.jpeg"
        alt="Banner 1"
        // @ts-expect-error — fetchPriority casing inconsistency in older React types
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: current === 0 && !imageErrors[0] ? 1 : 0, pointerEvents: "none" }}
        aria-hidden="true"
      />

        {slides.map((slide, i) => (
          <Link
            key={i}
            href={slide.href}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === current ? 1 : 0, pointerEvents: i === current ? "auto" : "none" }}
            tabIndex={i === current ? 0 : -1}
          >
            {/* Real image */}
            {!imageErrors[i] ? (
              i === 0 ? null : (  // slide 0 handled by the SSR img above
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority
                  fetchPriority="high"
                  className="object-cover"
                  onError={() => handleImageError(i)}
                  sizes="100vw"
                />
              )
            ) : (
              /* Placeholder shown if image is missing */
              <div
                className="w-full h-full flex flex-col items-center justify-center gap-4"
                style={{ background: `linear-gradient(135deg, ${PLACEHOLDER_COLORS[i]} 0%, #0B1F4B 100%)` }}
              >
                <p className="text-white/40 text-xs font-medium uppercase tracking-widest">
                  Banner Image {i + 1} — Replace with /assets/banner-{i + 1}.jpg
                </p>
                <p className="text-white text-2xl sm:text-4xl font-bold text-center px-8 max-w-2xl">
                  {PLACEHOLDER_TEXTS[i]}
                </p>
              </div>
            )}
          </Link>
        ))}

        {/* Prev / Next arrows */}
        <button
          onClick={(e) => { e.preventDefault(); prev(); }}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md transition-all hover:scale-105"
          aria-label="Previous slide"
        >
          <ChevronLeft size={18} style={{ color: "#1A3A8F" }} />
        </button>
        <button
          onClick={(e) => { e.preventDefault(); next(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md transition-all hover:scale-105"
          aria-label="Next slide"
        >
          <ChevronRight size={18} style={{ color: "#1A3A8F" }} />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.preventDefault(); setCurrent(i); }}
              className="transition-all duration-300 rounded-full"
              style={{
                width:  i === current ? 24 : 8,
                height: 8,
                background: i === current ? "#1A3A8F" : "rgba(255,255,255,0.6)",
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ── Feature Cards — overlapping slightly onto banner ── */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-10 -mt-5 sm:-mt-6 lg:-mt-7">
        <div
          className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.10)] p-4 sm:p-5"
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-3"
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: f.iconBg }}
                >
                  <Icon size={18} style={{ color: f.iconColor }} />
                </div>

                {/* Text */}
                <div className="min-w-0">
                  <p className="text-[13px] sm:text-[14px] font-semibold text-[#1C2333] leading-tight truncate">
                    {f.title}
                  </p>
                  <p className="text-[11px] sm:text-[12px] text-[#6B7280] mt-0.5 leading-tight">
                    {f.desc}
                  </p>
                </div>

                {/* Divider — not after last item */}
                {i < features.length - 1 && (
                  <div
                    className="hidden lg:block w-px self-stretch ml-auto"
                    style={{ background: "#E8ECF4" }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}