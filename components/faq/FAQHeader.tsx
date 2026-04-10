"use client";
import { motion } from "framer-motion";

export default function FAQHeader() {
  return (
    <section className="bg-[#FDE7DB] py-20 px-4 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[#FE6006] text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-center max-w-2xl mx-auto"
        >
          Got Questions? We’ve Got Answers.
        </motion.h1>

        {/* Description */}
        <p className="mt-6 text-[#262626] text-base sm:text-lg leading-relaxed text-center ">
          Everything you need to know about SkillSnap Learning—courses, pricing, access, and more.
        </p>

      </div>
    </section>
  );
}