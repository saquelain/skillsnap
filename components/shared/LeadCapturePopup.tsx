"use client";

import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { submitContactForm } from "@/lib/api";
import Image from "next/image";
import { usePathname } from "next/navigation";

const CLASSES = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];
const SESSION_KEY = "lead_popup_shown";
const QUIZ_STORAGE_PREFIX = "quiz_";

const isQuizActive = () => {
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(QUIZ_STORAGE_PREFIX)) {
      try {
        const stored = JSON.parse(localStorage.getItem(key) || "");
        const elapsed = Math.floor((Date.now() - stored.startTime) / 1000);
        if (elapsed < 300) return true; // within 5 min = active
      } catch {
        localStorage.removeItem(key!); // clean up corrupted keys
      }
    }
  }
  return false;
};

export default function LeadCapturePopup() {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [classOpen, setClassOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const classRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();

    const isAllowedPage = 
    pathname.startsWith("/question-answer") ||
    pathname.startsWith("/free-resources") ||
    pathname.startsWith("/ncert-solution") ||
    pathname.startsWith("/cbse-board") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/mcqs") ||
    pathname.startsWith("/worksheet") ||
    pathname.startsWith("/english");

  useEffect(() => {
    if (!isAllowedPage) return;

    setVisible(false); // reset on page change

    const timer = setTimeout(() => {
        if (!isQuizActive()) {
        setVisible(true);
        }
    }, 10000);

    return () => {
        clearTimeout(timer);
        setVisible(false);
    };
    }, [isAllowedPage, pathname]); // pathname in deps so it re-triggers on route change

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (classRef.current && !classRef.current.contains(e.target as Node)) {
        setClassOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleClose = () => setVisible(false);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) handleClose();
  };

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim()) return;
    setIsSubmitting(true);
    try {
      await submitContactForm({
        name: name.trim(),
        phone: phone.trim(),
        source: "contact_form",
        consent: true,
      });
      setSubmitStatus("success");
      setTimeout(() => setVisible(false), 2000);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
    >
      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-2xl flex relative">

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <X size={16} className="text-gray-600" />
        </button>

        {/* Left — Illustration */}
        <div className="hidden sm:flex w-2/5 bg-[#1A3A8F] flex-col items-center justify-center p-8 gap-4">
          <Image
            src="/assets/lead-popup-illustration.svg"
            alt="Study with SkillSnap"
            width={180}
            height={180}
            className="object-contain"
          />
          <div className="text-center space-y-1">
            <p className="text-white font-bold text-base leading-snug">
              Struggling to find the right guidance?
            </p>
            <ul className="text-blue-200 text-xs space-y-1 mt-2 text-left">
              <li className="flex items-center gap-1.5">
                <span className="text-yellow-400">▶</span> 1:1 personalized mentorship
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-yellow-400">▶</span> CBSE exam focused prep
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-yellow-400">▶</span> Score higher in every subject
              </li>
            </ul>
          </div>
        </div>

        {/* Right — Form */}
        <div className="flex-1 p-7 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide">
              Free Session
            </p>
            <h3 className="text-[#1A3A8F] text-xl font-bold leading-snug">
              Book a Free Counseling Session
            </h3>
            <p className="text-gray-400 text-xs">
              Our academic mentor will reach out to you within 24 hours.
            </p>
          </div>

          <hr className="border-gray-100" />

          {/* Name */}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#1A3A8F] text-sm text-gray-800 placeholder-gray-400"
          />

          {/* Phone */}
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile Number"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#1A3A8F] text-sm text-gray-800 placeholder-gray-400"
          />

          {/* Class Dropdown */}
          <div className="relative" ref={classRef}>
            <div
              onClick={() => setClassOpen(!classOpen)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 flex justify-between items-center cursor-pointer"
            >
              <span className={`text-sm ${selectedClass ? "text-gray-800" : "text-gray-400"}`}>
                {selectedClass || "Select Class"}
              </span>
              <svg
                className={`w-4 h-4 transition-transform text-gray-400 ${classOpen ? "rotate-180" : ""}`}
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            {classOpen && (
              <ul className="absolute z-20 w-full bg-white mt-1 rounded-xl shadow-xl border border-gray-100 overflow-hidden">
                {CLASSES.map((cls) => (
                  <li
                    key={cls}
                    onClick={() => { setSelectedClass(cls); setClassOpen(false); }}
                    className="px-4 py-2.5 text-sm cursor-pointer hover:bg-[#1A3A8F] hover:text-white transition-colors text-gray-700"
                  >
                    {cls}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Status */}
          {submitStatus === "success" && (
            <p className="text-xs text-green-600 font-medium text-center">
              ✓ We will contact you soon!
            </p>
          )}
          {submitStatus === "error" && (
            <p className="text-xs text-red-500 font-medium text-center">
              Something went wrong. Please try again.
            </p>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !name.trim() || !phone.trim()}
            className="w-full py-3 rounded-xl text-white font-bold text-sm bg-[#1A3A8F] hover:bg-[#0F2A6B] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting..." : "Book Free Session"}
          </button>

          <p className="text-xs text-gray-400 text-center">
            By submitting, you agree to be contacted by SkillSnap via WhatsApp/Call.
          </p>
        </div>
      </div>
    </div>
  );
}