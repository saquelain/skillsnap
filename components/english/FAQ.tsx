"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type FAQType = {
  question: string;
  answer: string;
};

type Props = {
  faqs: FAQType[];
};

export default function FAQ({ faqs }: Props) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>

      <div className="divide-y divide-gray-200">
        {faqs.map((faq, i) => (
          <FAQItem key={i} faq={faq} />
        ))}
      </div>
    </div>
  );
}

function FAQItem({ faq }: { faq: FAQType }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="py-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between text-left"
      >
        <span className="font-medium">{faq.question}</span>
        <span>{open ? "−" : "+"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-2 text-gray-600">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}