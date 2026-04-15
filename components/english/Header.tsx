"use client";

import { motion } from "framer-motion";

type HeaderProps = {
  title: string;
  subtitle: string;
};

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="bg-[#FE60061A] min-h-[220px] flex flex-col justify-center text-center px-4 shadow-sm">
      
      <div className="max-w-3xl mx-auto space-y-4">

        {/* 🔥 Title Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl lg:text-4xl font-bold text-orange-600 leading-tight"
        >
          {title}
        </motion.h1>

        {/* 🔥 Subtitle Animation */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-base text-gray-700"
        >
          {subtitle}
        </motion.p>

      </div>

    </div>
  );
}