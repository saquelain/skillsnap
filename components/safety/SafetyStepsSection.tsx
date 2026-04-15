import React from "react";
import { CheckCircle2 } from "lucide-react";

export const SafetyStepsSection = () => {
  const steps = [
    "Secure login & authentication",
    "Role-based access control",
    "Activity monitoring & tracking",
    "Regular system audits",
    "No third-party data misuse"
  ];

  return (
    <section className="py-20 bg-[#F2F2F7] px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        <div>
          <h2 className="text-3xl font-bold mb-8">
            Built With Safety at Every Step
          </h2>

          <ul className="space-y-4">
            {steps.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                <CheckCircle2 size={18} className="text-green-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Mock UI */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
          <div className="space-y-4">
            <div className="h-4 w-3/4 bg-slate-100 rounded animate-pulse"></div>
            <div className="h-1 bg-slate-50 w-full"></div>

            <div className="flex justify-between items-center">
              <div className="h-3 w-1/2 bg-slate-100 rounded"></div>
              <CheckCircle2 size={14} className="text-green-400" />
            </div>

            <div className="h-1 bg-slate-50 w-full"></div>

            <div className="flex justify-between items-center">
              <div className="h-3 w-2/3 bg-slate-100 rounded"></div>
              <CheckCircle2 size={14} className="text-green-400" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};