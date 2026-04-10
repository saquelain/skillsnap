"use client";

import React, { useState } from "react";
import { submitContactForm } from "@/lib/api";

const LocationIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.998 10C19.998 14.993 14.459 20.193 12.599 21.799C12.4258 21.9293 12.2148 21.9998 11.998 21.9998C11.7812 21.9998 11.5703 21.9293 11.397 21.799C9.53705 20.193 3.99805 14.993 3.99805 10C3.99805 7.87827 4.8409 5.84344 6.34119 4.34315C7.84148 2.84285 9.87631 2 11.998 2C14.1198 2 16.1546 2.84285 17.6549 4.34315C19.1552 5.84344 19.998 7.87827 19.998 10Z" stroke="#FE6006" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#FE6006" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EmailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4H4C2.89543 4 2 4.89543 2 6V18C2 19.1046 2.89543 20 4 20H20C21.1046 20 22 19.1046 22 18V6C22 4.89543 21.1046 4 20 4Z" stroke="#FE6006" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 7L13.03 12.7C12.7213 12.8934 12.3643 12.996 12 12.996C11.6357 12.996 11.2787 12.8934 10.97 12.7L2 7" stroke="#FE6006" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.0014 16.92V19.92C22.0025 20.1985 21.9455 20.4741 21.8339 20.7293C21.7223 20.9845 21.5587 21.2136 21.3535 21.4018C21.1483 21.5901 20.906 21.7335 20.6421 21.8227C20.3783 21.9119 20.0988 21.945 19.8214 21.92C16.7442 21.5856 13.7884 20.5341 11.1914 18.85C8.77523 17.3146 6.72673 15.2661 5.1914 12.85C3.50138 10.2412 2.44964 7.27097 2.1214 4.17997C2.09641 3.90344 2.12927 3.62474 2.2179 3.3616C2.30652 3.09846 2.44897 2.85666 2.63616 2.6516C2.82336 2.44653 3.0512 2.28268 3.30519 2.1705C3.55917 2.05831 3.83374 2.00024 4.1114 1.99997H7.1114C7.5967 1.9952 8.06719 2.16705 8.43516 2.48351C8.80313 2.79996 9.04348 3.23942 9.1114 3.71997C9.23802 4.68004 9.47285 5.6227 9.8114 6.52997C9.94594 6.8879 9.97506 7.27689 9.8953 7.65086C9.81555 8.02482 9.63026 8.36809 9.3614 8.63998L8.0914 9.90997C9.51495 12.4135 11.5879 14.4864 14.0914 15.91L15.3614 14.64C15.6333 14.3711 15.9766 14.1858 16.3505 14.1061C16.7245 14.0263 17.1135 14.0554 17.4714 14.19C18.3787 14.5285 19.3213 14.7634 20.2814 14.89C20.7672 14.9585 21.2108 15.2032 21.5279 15.5775C21.8451 15.9518 22.0136 16.4296 22.0014 16.92Z" stroke="#FE6006" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const WhatsappIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.9 20C9.80858 20.9791 12.0041 21.2443 14.0909 20.7478C16.1777 20.2514 18.0186 19.0259 19.2818 17.2922C20.545 15.5586 21.1474 13.4308 20.9806 11.2922C20.8137 9.15366 19.8886 7.14502 18.3718 5.62824C16.855 4.11146 14.8464 3.1863 12.7078 3.01946C10.5693 2.85263 8.44147 3.45509 6.70782 4.71829C4.97417 5.98149 3.74869 7.82236 3.25222 9.90916C2.75575 11.996 3.02094 14.1915 4 16.1L2 22L7.9 20Z" stroke="#FE6006" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronDown = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 9L12 15L18 9" stroke="#072E83" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function AddressCard({ icon, iconBg, label, value, subValue }: {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string;
  subValue?: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 bg-[#F2F2F7] rounded-2xl">
      <div className="p-2.5 rounded-lg shrink-0" style={{ backgroundColor: iconBg }}>
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[#FF4600] text-xl font-medium leading-[30px]" style={{ fontFamily: "Poppins, sans-serif" }}>
          {label}
        </span>
        <span className="text-[#343654] text-lg font-normal leading-[27px] whitespace-pre-line break-all" style={{ fontFamily: "Poppins, sans-serif" }}>
          {value}
        </span>
        {subValue && (
          <span className="text-[#9899B3] text-sm font-normal leading-[21px]" style={{ fontFamily: "Poppins, sans-serif" }}>
            {subValue}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedBoard, setSelectedBoard] = useState("");
  const [saveInfo, setSaveInfo] = useState(false);
  const [classOpen, setClassOpen] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const classes = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
  const boards = ["CBSE", "ICSE", "State Board"];

  const handleSubmit = async () => {
    if (!name || !phone) return;
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      await submitContactForm({
        name,
        phone,
        board: selectedBoard || undefined,
        source: "other",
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

  const inputClass = "w-full h-[75px] px-5 text-lg font-normal leading-[27px] rounded-lg text-[#262626] placeholder-[#9899B3] outline-none focus:outline-[#042F87] transition-all";
  const inputStyle = { outline: "1px solid #E2E0E5", fontFamily: "Poppins, sans-serif" };

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
          <h2
            className="text-[#262626] font-bold text-3xl sm:text-4xl lg:text-[48px]"
            style={{ lineHeight: "57.6px", fontFamily: "Poppins, sans-serif" }}
          >
            The Way to Contact Us
          </h2>
          <p
            className="text-[#474967] font-normal text-base sm:text-lg"
            style={{ lineHeight: "27px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Online courses offer flexible, accessible learning for personal and professional growth. They cover diverse topics, allowing you to study anytime, anywhere, at your own pace.
          </p>
        </div>

        {/* ── Google Map ── */}
        <div className="w-full rounded-[10px] overflow-hidden" style={{ height: "500px", boxShadow: "0px 4.71px 7.07px -4.71px rgba(0,0,0,0.10), 0px 11.78px 17.67px -3.53px rgba(0,0,0,0.10)" }}>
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
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">

          {/* ── Left: Form ── */}
          <div className="flex flex-col gap-10 w-full lg:w-[450px] shrink-0">
            <div className="flex flex-col gap-6">

              {/* Name */}
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                style={inputStyle}
              />

              {/* Phone */}
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
                style={inputStyle}
              />

              {/* Select Class */}
              <div className="relative">
                <button
                  onClick={() => { setClassOpen(!classOpen); setBoardOpen(false); }}
                  className="w-full h-[75px] px-5 flex items-center justify-between rounded-lg bg-white"
                  style={inputStyle}
                >
                  <span className={`text-lg font-normal leading-[27px] ${selectedClass ? "text-[#262626]" : "text-[#9899B3]"}`} style={{ fontFamily: "Poppins, sans-serif" }}>
                    {selectedClass || "Select Class"}
                  </span>
                  <ChevronDown />
                </button>
                {classOpen && (
                  <div className="absolute top-full left-0 right-0 bg-white rounded-lg shadow-lg z-20 mt-1" style={{ outline: "1px solid #E2E0E5" }}>
                    {classes.map((cls) => (
                      <button
                        key={cls}
                        onClick={() => { setSelectedClass(cls); setClassOpen(false); }}
                        className="w-full px-5 py-3 text-left text-base text-[#262626] hover:bg-[#F2F2F7] transition-colors"
                        style={{ fontFamily: "Poppins, sans-serif" }}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Select Board */}
              <div className="relative">
                <button
                  onClick={() => { setBoardOpen(!boardOpen); setClassOpen(false); }}
                  className="w-full h-[75px] px-5 flex items-center justify-between rounded-lg bg-white"
                  style={inputStyle}
                >
                  <span className={`text-lg font-normal leading-[27px] ${selectedBoard ? "text-[#262626]" : "text-[#9899B3]"}`} style={{ fontFamily: "Poppins, sans-serif" }}>
                    {selectedBoard || "Select Board"}
                  </span>
                  <ChevronDown />
                </button>
                {boardOpen && (
                  <div className="absolute top-full left-0 right-0 bg-white rounded-lg shadow-lg z-20 mt-1" style={{ outline: "1px solid #E2E0E5" }}>
                    {boards.map((board) => (
                      <button
                        key={board}
                        onClick={() => { setSelectedBoard(board); setBoardOpen(false); }}
                        className="w-full px-5 py-3 text-left text-base text-[#262626] hover:bg-[#F2F2F7] transition-colors"
                        style={{ fontFamily: "Poppins, sans-serif" }}
                      >
                        {board}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Save info checkbox */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="saveInfo"
                  checked={saveInfo}
                  onChange={(e) => setSaveInfo(e.target.checked)}
                  className="w-4 h-4 rounded border-[#666885] cursor-pointer"
                />
                <label htmlFor="saveInfo" className="text-[#666885] text-base font-normal leading-6 cursor-pointer" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  I authorise SkillSnap & its representatives to contact me with updates and notifications via Email/SMS/What&apos;sApp/Call. This will override DND/NDNC.
                </label>
              </div>
            </div>

            {/* Submit status */}
            {submitStatus === "success" && (
              <p className="text-sm text-green-600 font-medium text-center" style={{ fontFamily: "Poppins, sans-serif" }}>
                Thank you! We will contact you soon.
              </p>
            )}
            {submitStatus === "error" && (
              <p className="text-sm text-red-500 font-medium text-center" style={{ fontFamily: "Poppins, sans-serif" }}>
                Something went wrong. Please try again.
              </p>
            )}

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full py-4 px-10 bg-[#042F87] rounded-[10px] text-[#E2E0E5] text-base font-semibold leading-6 hover:bg-[#031f5a] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              {isSubmitting ? "Submitting..." : "Submit now"}
            </button>
          </div>

          {/* ── Right: Addresses ── */}
          <div className="flex-1 flex flex-col gap-6 p-6 bg-white rounded-3xl" style={{ outline: "1px solid #E2E0E5" }}>
            <h3 className="text-[#141420] text-[28px] font-semibold leading-[42px]" style={{ fontFamily: "Poppins, sans-serif" }}>
              Our Addresses
            </h3>

            <div className="flex flex-col gap-6">
              {/* Operations — full width */}
              <AddressCard
                icon={<LocationIcon />}
                iconBg="rgba(254, 96, 6, 0.20)"
                label="Operations"
                value={"218-219, Tower-A, Spaze Edge, Sector 47\nGurugram, Haryana – 122018"}
              />

              {/* Registered + Email — 2 col */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AddressCard
                  icon={<LocationIcon />}
                  iconBg="rgba(254, 96, 6, 0.20)"
                  label="Registered Address"
                  value={"216, Kakru, Ambala – 134003\nHaryana, India"}
                />
                <AddressCard
                  icon={<EmailIcon />}
                  iconBg="rgba(255, 70, 0, 0.20)"
                  label="Email Us"
                  value="info@skillsnaplearning.com"
                  subValue="We'll get back to you in 24 hours"
                />
              </div>

              {/* Call + Whatsapp — 2 col */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AddressCard
                  icon={<PhoneIcon />}
                  iconBg="rgba(255, 70, 0, 0.20)"
                  label="Call us"
                  value="+91 9217374255"
                  subValue="Mon - Sat, 9 AM to 7 PM"
                />
                <AddressCard
                  icon={<WhatsappIcon />}
                  iconBg="rgba(255, 70, 0, 0.20)"
                  label="Whatsapp"
                  value="+91 9311933962"
                  subValue="Message us anytime"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}