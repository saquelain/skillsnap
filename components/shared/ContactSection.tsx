"use client";

import { useState, useRef, useEffect } from "react";
import { Phone, User, ChevronDown, CheckCircle } from "lucide-react";
import { submitContactForm } from "@/lib/api";

// ── Data ─────────────────────────────────────────────────────────────────────

const classes = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
const boards  = ["CBSE", "ICSE", "State Board"];

const trustPoints = [
  "Free demo — no payment required",
  "Talk to a real academic mentor",
  "Get a personalised learning plan",
];

// ── Dropdown ─────────────────────────────────────────────────────────────────

function Dropdown({
  placeholder,
  options,
  value,
  onChange,
}: {
  placeholder: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-[14px] transition-all border-none cursor-pointer text-left"
        style={{
          background: "white",
          border: open ? "1.5px solid #1A3A8F" : "1.5px solid #E8ECF4",
          color: value ? "#1C2333" : "#9CA3AF",
          boxShadow: open ? "0 0 0 3px rgba(26,58,143,0.08)" : "none",
        }}
      >
        {value || placeholder}
        <ChevronDown
          size={15}
          style={{
            color: "#9CA3AF",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }}
        />
      </button>

      {open && (
        <div
          className="absolute top-[calc(100%+6px)] left-0 right-0 z-20 rounded-xl overflow-hidden"
          style={{
            background: "white",
            border: "1.5px solid #E8ECF4",
            boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
            animation: "ssDropIn 0.14s ease",
          }}
        >
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => { onChange(opt); setOpen(false); }}
              className="w-full flex items-center px-4 py-3 text-[14px] text-left border-none cursor-pointer transition-colors"
              style={{
                background: value === opt ? "#EEF3FF" : "white",
                color: value === opt ? "#1A3A8F" : "#374151",
                fontWeight: value === opt ? 600 : 400,
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function ContactSection() {
  const [name,          setName]          = useState("");
  const [phone,         setPhone]         = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedBoard, setSelectedBoard] = useState("");
  const [consent,       setConsent]       = useState(false);
  const [isSubmitting,  setIsSubmitting]  = useState(false);
  const [success,       setSuccess]       = useState(false);
  const [error,         setError]         = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitting(true);
    setError("");

    try {
      await submitContactForm({
        name,
        phone,
        board: selectedBoard || undefined,
        source: "contact_form",
        consent,
      });
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#F8F9FC" }}
    >
      {/* Subtle background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 50%, rgba(26,58,143,0.04) 0%, transparent 50%),
                            radial-gradient(circle at 90% 50%, rgba(255,107,44,0.04) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-2xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1C2333] mb-3 leading-tight">
            Book a Free Demo Today
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-md mx-auto">
            Tell us about your child and we'll set up a personalised session with one of our academic mentors.
          </p>

          {/* Trust points */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-5">
            {trustPoints.map((point, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <CheckCircle size={13} style={{ color: "#16A34A" }} />
                <span className="text-[12.5px] text-[#4B5563] font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form card */}
        {success ? (
          <div
            className="flex flex-col items-center justify-center gap-4 py-16 px-8 rounded-3xl text-center"
            style={{ background: "white", border: "1px solid #E8ECF4", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: "#ECFDF5" }}
            >
              <CheckCircle size={30} style={{ color: "#16A34A" }} />
            </div>
            <h3 className="text-[18px] font-bold text-[#1C2333]">We'll be in touch soon!</h3>
            <p className="text-[14px] text-[#6B7280] max-w-xs">
              Thanks {name}! One of our academic mentors will call you within 24 hours.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 p-6 sm:p-8 rounded-3xl"
            style={{
              background: "white",
              border: "1px solid #E8ECF4",
              boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            }}
          >
            {/* Name */}
            <div className="relative">
              <User
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "#9CA3AF" }}
              />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                required
                className="w-full pl-10 pr-4 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                style={{
                  border: "1.5px solid #E8ECF4",
                  color: "#1C2333",
                  background: "white",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#1A3A8F";
                  e.target.style.boxShadow = "0 0 0 3px rgba(26,58,143,0.08)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#E8ECF4";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <Phone
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "#9CA3AF" }}
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                required
                className="w-full pl-10 pr-4 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                style={{
                  border: "1.5px solid #E8ECF4",
                  color: "#1C2333",
                  background: "white",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#1A3A8F";
                  e.target.style.boxShadow = "0 0 0 3px rgba(26,58,143,0.08)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#E8ECF4";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Class + Board — side by side on sm+ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Dropdown
                placeholder="Select Class"
                options={classes}
                value={selectedClass}
                onChange={setSelectedClass}
              />
              <Dropdown
                placeholder="Select Board"
                options={boards}
                value={selectedBoard}
                onChange={setSelectedBoard}
              />
            </div>

            {/* Consent */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 flex-shrink-0 cursor-pointer"
                style={{ accentColor: "#1A3A8F" }}
              />
              <span className="text-[12px] text-[#6B7280] leading-relaxed">
                I authorise SkillSnap & its representatives to contact me via Email/SMS/WhatsApp/Call. This will override DND/NDNC.
              </span>
            </label>

            {/* Error */}
            {error && (
              <p className="text-[13px] text-red-500 font-medium text-center">{error}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting || !name || !phone}
              className="w-full py-4 rounded-xl text-[15px] font-bold text-white transition-all border-none cursor-pointer"
              style={{
                background: isSubmitting || !name || !phone ? "#D1D5DB" : "#1A3A8F",
                boxShadow: isSubmitting || !name || !phone ? "none" : "0 4px 16px rgba(26,58,143,0.30)",
                cursor: isSubmitting || !name || !phone ? "not-allowed" : "pointer",
                transform: "translateY(0)",
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting && name && phone)
                  (e.target as HTMLButtonElement).style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.transform = "translateY(0)";
              }}
            >
              {isSubmitting ? "Submitting..." : "Book Free Demo →"}
            </button>
          </form>
        )}

      </div>

      <style>{`
        @keyframes ssDropIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </section>
  );
}