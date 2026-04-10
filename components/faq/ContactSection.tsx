"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="bg-[#F2F2F7] py-20 text-center px-4">
      
      {/* Chat Icon */}
      <div className="flex justify-center mb-4">
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#DADFEC] ">
          
          {/* SVG Chat Icon */}
          <svg
            className="w-6 h-6 text-[#042F87]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M21 15a4 4 0 01-4 4H7l-4 4V7a4 4 0 014-4h10a4 4 0 014 4v8z"
            />
          </svg>

        </div>
      </div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-semibold text-[#262626]"
      >
        Still have questions?
      </motion.h2>

      {/* Text */}
      <p className="text-[#262626] mt-3 text-sm sm:text-base">
       Our support team is here to help you with any questions about forex, transfers, or documentation.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
        <a
          href="tel:+919217374255"
          className="bg-[#042F87] text-white border border-gray-300 px-6 py-3 rounded-lg text-sm font-medium hover:opacity-90 transition text-center"
        >
          Call Us Now
        </a>
        <a
          href="https://wa.me/919311933962"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-gray-300 px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-100 transition text-center"
        >
          WhatsApp Us
        </a>
      </div>
    </section>
  );
}