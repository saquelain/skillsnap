"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { submitContactForm } from "@/lib/api";


const contactImg = "/assets/contact.jpg";

interface ContactSectionProps {
  bgColor?: string;
}

export default function ContactSection({ bgColor }: ContactSectionProps) {
  const [classOpen, setClassOpen] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedBoard, setSelectedBoard] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [saveInfo, setSaveInfo] = useState(false);

  const classRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (classRef.current && !classRef.current.contains(e.target as Node)) {
        setClassOpen(false);
      }
      if (boardRef.current && !boardRef.current.contains(e.target as Node)) {
        setBoardOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
        source: "contact_form",
        consent: saveInfo,
      });
      setSubmitStatus("success");
      setName("");
      setPhone("");
      setSelectedClass("");
      setSelectedBoard("");
      setSaveInfo(false);
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={`${bgColor ? bgColor : 'bg-white'} w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden`}>

      <svg className="absolute top-16 right-10 opacity-50" width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L13.8 8.2H20.4L15 11.8L16.8 18L12 14.4L7.2 18L9 11.8L3.6 8.2H10.2L12 2Z" fill="#FF5E54"/>
      </svg>
      <svg className="absolute bottom-10 left-1/2 opacity-30" width="12" height="12" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L13.8 8.2H20.4L15 11.8L16.8 18L12 14.4L7.2 18L9 11.8L3.6 8.2H10.2L12 2Z" fill="#FF5E54"/>
      </svg>

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <p
            className="font-bold mb-3 text-lg"
            style={{ color: "#FF5E54", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Contact Us <img src="/assets/sparkle.svg" alt="sparkle" className="inline-block w-6 h-6 ml-1 align-middle" />
          </p>
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "#262626", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            The Way to Contact Us
          </h1>
          <p
            className="text-sm sm:text-base leading-relaxed"
            style={{ color: "#474967", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Online courses offer flexible, accessible learning for personal and
            professional growth. They cover diverse topics, allowing you to study
            anytime, anywhere, at your own pace.
          </p>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* LEFT — FORM */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8 space-y-5"
          >
            {/* Name */}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full px-4 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#042F87] text-sm"
              style={{ color: "#262626", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            />

            {/* Phone */}
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="w-full px-4 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#042F87] text-sm"
              style={{ color: "#262626", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            />

            {/* Class Dropdown */}
            <div className="relative" ref={classRef}>
              <div
                onClick={() => { setClassOpen(!classOpen); setBoardOpen(false); }}
                className="w-full px-4 py-4 rounded-xl border border-gray-200 flex justify-between items-center cursor-pointer"
              >
                <span
                  className="text-sm"
                  style={{
                    color: selectedClass ? "#262626" : "#9899B3",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {selectedClass || "Select Class"}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${classOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 24 24" fill="none" stroke="#9899B3" strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <AnimatePresence>
                {classOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute z-20 w-full bg-white mt-1 rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                  >
                    {classes.map((item, i) => (
                      <li
                        key={i}
                        onClick={() => { setSelectedClass(item); setClassOpen(false); }}
                        className="px-4 py-3 text-sm cursor-pointer hover:bg-[#042F87] hover:text-white transition-colors"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#262626" }}
                      >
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
                className="w-full px-4 py-4 rounded-xl border border-gray-200 flex justify-between items-center cursor-pointer"
              >
                <span
                  className="text-sm"
                  style={{
                    color: selectedBoard ? "#262626" : "#9899B3",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {selectedBoard || "Select Board"}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${boardOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 24 24" fill="none" stroke="#9899B3" strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <AnimatePresence>
                {boardOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute z-20 w-full bg-white mt-1 rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                  >
                    {boards.map((item, i) => (
                      <li
                        key={i}
                        onClick={() => { setSelectedBoard(item); setBoardOpen(false); }}
                        className="px-4 py-3 text-sm cursor-pointer hover:bg-[#042F87] hover:text-white transition-colors"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#262626" }}
                      >
                        {item}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Checkbox */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#042F87]"
              />
              <span
                className="text-sm leading-relaxed"
                style={{ color: "#666885", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                I authorise SkillSnap & its representatives to contact me with updates and notifications via Email/SMS/What&apos;sApp/Call. This will override DND/NDNC.
              </span>
            </label>

            {/* Submit */}
            {submitStatus === "success" && (
              <p className="text-sm text-green-600 font-medium text-center">
                Thank you! We will contact you soon.
              </p>
            )}
            {submitStatus === "error" && (
              <p className="text-sm text-red-500 font-medium text-center">
                Something went wrong. Please try again.
              </p>
            )}

            <motion.button
              onClick={handleSubmit}
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              className="w-full py-4 rounded-xl text-white font-bold text-base sm:text-lg shadow-md transition disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ backgroundColor: "#042F87", fontFamily: "'Poppins', sans-serif" }}
            >
              {isSubmitting ? "Submitting..." : "Submit Now"}
            </motion.button>
          </motion.div>

          {/* RIGHT — IMAGE + INFO */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5"
          >
            <img
              src={contactImg}
              alt="Contact"
              className="w-full object-cover rounded-3xl"
              style={{ height: "269px" }}
            />

            <p
              className="text-sm font-medium"
              style={{ color: "#FF5E54", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Contact Us
            </p>

            <h2
              className="text-2xl sm:text-3xl font-semibold leading-snug"
              style={{ color: "#262626", fontFamily: "'Poppins', sans-serif" }}
            >
              Tell us what you're curious about.
            </h2>

            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: "#474967", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Feel free to reach out to us with any questions or inquiries. We're
              here to assist and ensure you have the best experience possible.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
