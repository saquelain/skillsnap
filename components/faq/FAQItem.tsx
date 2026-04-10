
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQItem({ q, a }: any) {
  const [open, setOpen] = useState(false);

  return (
<div className="border-b border-[#E2E0E5] py-5 last:border-none">
        <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left"
      >
        <span className="font-medium text-gray-800">{q}</span>
        <span className="text-xl">{open ? "−" : "+"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="mt-3 text-gray-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
