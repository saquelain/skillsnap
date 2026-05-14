// components/contact/ContactSection.tsx
"use client";

import React, { useState, useRef, useEffect } from "react";
import { MapPin, Mail, Phone, MessageCircle, User, ChevronDown, CheckCircle } from "lucide-react";
import { submitContactForm } from "@/lib/api";

const classes = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
const boards  = ["CBSE", "ICSE", "State Board"];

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

// ── Address Card ──────────────────────────────────────────────────────────────

function AddressCard({
  icon: Icon,
  color,
  bg,
  label,
  value,
  subValue,
  href,
}: {
  icon: React.ElementType;
  color: string;
  bg: string;
  label: string;
  value: string;
  subValue?: string;
  href?: string;
}) {
  const content = (
    <div
      className="flex items-start gap-4 p-5 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 group"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
        style={{ background: bg }}
      >
        <Icon size={18} style={{ color }} />
      </div>
      <div className="flex flex-col gap-1 min-w-0">
        <p className="text-[11px] font-bold text-[#FF6B2C] uppercase tracking-widest">
          {label}
        </p>
        <p className="text-[13.5px] font-semibold text-white leading-snug break-words">
          {value}
        </p>
        {subValue && (
          <p className="text-[12px] text-[#94A3B8] mt-0.5">{subValue}</p>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} style={{ textDecoration: "none" }}>
        {content}
      </a>
    );
  }
  return content;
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
        source: "other",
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
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
            The Way to Contact Us
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-xl leading-relaxed">
            Reach out to us via any of the channels below or fill the form and
            one of our academic mentors will get back to you within 24 hours.
          </p>
        </div>

        {/* ── Google Map ── */}
        <div
          className="w-full rounded-2xl overflow-hidden"
          style={{
            height: 400,
            border: "1px solid #E8ECF4",
            boxShadow: "0 4px 24px rgba(11,31,75,0.08)",
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d219.31057287141067!2d77.04010103345085!3d28.420187239936176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d229c4a61db17%3A0x877fd1e1cd668cac!2sSpazedge!5e0!3m2!1sen!2sin!4v1775043698799!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="SkillSnap Learning location"
          />
        </div>

        {/* ── Form + Addresses ── */}
        <div className="flex flex-col lg:flex-row gap-10 items-start">

          {/* ── Left: Form ── */}
          <div
            className="w-full lg:w-[440px] flex-shrink-0 p-6 sm:p-8 rounded-3xl"
            style={{
              border: "1px solid #E8ECF4",
              boxShadow: "0 4px 24px rgba(11,31,75,0.06)",
            }}
          >
            <h3 className="text-[16px] font-bold text-[#1C2333] mb-6">
              Book a Free Demo
            </h3>

            {success ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ background: "#ECFDF5" }}
                >
                  <CheckCircle size={28} style={{ color: "#16A34A" }} />
                </div>
                <h4 className="text-[16px] font-bold text-[#1C2333]">We'll be in touch soon!</h4>
                <p className="text-[13px] text-[#6B7280] max-w-xs">
                  Thanks {name}! One of our academic mentors will call you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">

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
                    style={{ border: "1.5px solid #E8ECF4", color: "#1C2333", background: "white" }}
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
                    style={{ border: "1.5px solid #E8ECF4", color: "#1C2333", background: "white" }}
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

                {/* Class + Board */}
                <div className="grid grid-cols-2 gap-3">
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
                    I authorise SkillSnap & its representatives to contact me via
                    Email/SMS/WhatsApp/Call. This will override DND/NDNC.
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
                  className="w-full py-4 rounded-xl text-[15px] font-bold text-white transition-all border-none cursor-pointer mt-1"
                  style={{
                    background: isSubmitting || !name || !phone ? "#D1D5DB" : "#1A3A8F",
                    boxShadow: isSubmitting || !name || !phone ? "none" : "0 4px 16px rgba(26,58,143,0.30)",
                    cursor: isSubmitting || !name || !phone ? "not-allowed" : "pointer",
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

          {/* ── Right: Addresses ── */}
          <div
            className="flex-1 flex flex-col gap-4 p-6 sm:p-8 rounded-3xl"
            style={{ background: "#0B1F4B" }}
          >
            <div className="mb-2">
              <span className="text-xs font-bold text-[#FF6B2C] uppercase tracking-widest">
                Find Us
              </span>
              <h3 className="text-[18px] font-bold text-white mt-1">
                Our Addresses
              </h3>
            </div>

            {/* Operations — full width */}
            <AddressCard
              icon={MapPin}
              color="#60A5FA"
              bg="rgba(96,165,250,0.12)"
              label="Operations"
              value="218-219, Tower-A, Spaze Edge, Sector 47, Gurugram, Haryana – 122018"
            />

            {/* Registered + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AddressCard
                icon={MapPin}
                color="#60A5FA"
                bg="rgba(96,165,250,0.12)"
                label="Registered Address"
                value="216, Kakru, Ambala – 134003, Haryana, India"
              />
              <AddressCard
                icon={Mail}
                color="#A78BFA"
                bg="rgba(167,139,250,0.12)"
                label="Email Us"
                value="info@skillsnaplearning.com"
                subValue="We'll reply within 24 hours"
                href="mailto:info@skillsnaplearning.com"
              />
            </div>

            {/* Call + WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AddressCard
                icon={Phone}
                color="#34D399"
                bg="rgba(52,211,153,0.12)"
                label="Call Us"
                value="+91 9217374255"
                subValue="Mon – Sat, 9 AM to 7 PM"
                href="tel:+919217374255"
              />
              <AddressCard
                icon={MessageCircle}
                color="#FBBF24"
                bg="rgba(251,191,36,0.12)"
                label="WhatsApp"
                value="+91 9311933962"
                subValue="Message us anytime"
                href="https://wa.me/919311933962"
              />
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @keyframes ssDropIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}