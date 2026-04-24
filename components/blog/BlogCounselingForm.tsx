"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { submitContactForm } from "@/lib/api";

export default function BlogCounselingForm() {
  const [classOpen, setClassOpen] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedBoard, setSelectedBoard] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [saveInfo, setSaveInfo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const classRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const classes = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
  const boards = ["CBSE", "ICSE", "State Board"];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (classRef.current && !classRef.current.contains(e.target as Node)) setClassOpen(false);
      if (boardRef.current && !boardRef.current.contains(e.target as Node)) setBoardOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async () => {
    if (!name || !phone) return;
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      await submitContactForm({
        name,
        phone,
        board: selectedBoard || undefined,
        source: "contact_form",
        consent: saveInfo,
      });
      setSubmitStatus("success");
      setName("");
      setPhone("");
      setSelectedClass("");
      setSelectedBoard("");
      setSaveInfo(false);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl border border-[#E2E0E5] p-5 space-y-4">

        {/* Heading */}
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold text-[#FE6006] uppercase tracking-wide">
            Free Session
          </p>
          <h3 className="text-[#042F87] text-base font-bold leading-snug">
            Book a Counseling Session
          </h3>
        </div>

        <hr className="border-[#E2E0E5]" />

        {/* Name */}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          className="w-full px-3 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#042F87] text-sm text-[#262626]"
        />

        {/* Phone */}
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
          className="w-full px-3 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#042F87] text-sm text-[#262626]"
        />

        {/* Class Dropdown */}
        <div className="relative" ref={classRef}>
          <div
            onClick={() => { setClassOpen(!classOpen); setBoardOpen(false); }}
            className="w-full px-3 py-3 rounded-xl border border-gray-200 flex justify-between items-center cursor-pointer"
          >
            <span className="text-sm" style={{ color: selectedClass ? "#262626" : "#9899B3" }}>
              {selectedClass || "Select Class"}
            </span>
            <svg className={`w-4 h-4 transition-transform ${classOpen ? "rotate-180" : ""}`}
              viewBox="0 0 24 24" fill="none" stroke="#9899B3" strokeWidth="2">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <AnimatePresence>
            {classOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="absolute z-20 w-full bg-white mt-1 rounded-xl shadow-xl border border-gray-100 overflow-hidden"
              >
                {classes.map((item) => (
                  <li key={item} onClick={() => { setSelectedClass(item); setClassOpen(false); }}
                    className="px-3 py-2.5 text-sm cursor-pointer hover:bg-[#042F87] hover:text-white transition-colors text-[#262626]">
                    {item}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Board Dropdown */}
        <div className="relative" ref={boardRef}>
          <div
            onClick={() => { setBoardOpen(!boardOpen); setClassOpen(false); }}
            className="w-full px-3 py-3 rounded-xl border border-gray-200 flex justify-between items-center cursor-pointer"
          >
            <span className="text-sm" style={{ color: selectedBoard ? "#262626" : "#9899B3" }}>
              {selectedBoard || "Select Board"}
            </span>
            <svg className={`w-4 h-4 transition-transform ${boardOpen ? "rotate-180" : ""}`}
              viewBox="0 0 24 24" fill="none" stroke="#9899B3" strokeWidth="2">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <AnimatePresence>
            {boardOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="absolute z-20 w-full bg-white mt-1 rounded-xl shadow-xl border border-gray-100 overflow-hidden"
              >
                {boards.map((item) => (
                  <li key={item} onClick={() => { setSelectedBoard(item); setBoardOpen(false); }}
                    className="px-3 py-2.5 text-sm cursor-pointer hover:bg-[#042F87] hover:text-white transition-colors text-[#262626]">
                    {item}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Checkbox */}
        <label className="flex items-start gap-2 cursor-pointer">
          <input type="checkbox" checked={saveInfo}
            onChange={(e) => setSaveInfo(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[#042F87] shrink-0" />
          <span className="text-xs leading-relaxed text-[#666885]">
            I authorise SkillSnap to contact me via Email/SMS/WhatsApp/Call.
          </span>
        </label>

        {/* Status */}
        {submitStatus === "success" && (
          <p className="text-xs text-green-600 font-medium text-center">
            ✓ We'll contact you soon!
          </p>
        )}
        {submitStatus === "error" && (
          <p className="text-xs text-red-500 font-medium text-center">
            Something went wrong. Try again.
          </p>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full py-3 rounded-xl text-white font-bold text-sm bg-[#042F87] hover:bg-[#031f5c] transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting..." : "Book Free Session"}
        </button>
      </div>
    </div>
  );
}