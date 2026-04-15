import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";

const StrugglingSection = ({ challenges, solutions }: { challenges: { icon: React.ReactNode; text: string }[]; solutions: { icon: React.ReactNode; text: string }[] }) => {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto relative">
      {/* subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-50/30 to-transparent pointer-events-none" />

      {/* heading */}
      <div className="text-center mb-16 relative">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Struggling with Traditional Learning?
        </h2>
        <p className="text-gray-400 text-sm mt-3">
          We've Fixed That.
        </p>
      </div>

      {/* cards */}
      <div className="grid md:grid-cols-2 gap-10 relative">
        
        {/* Challenges */}
        <div className="group bg-[#fcf7f7] p-8 rounded-3xl border border-red-50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-100/40 hover:-translate-y-1">
          
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-red-100 p-2 rounded-lg text-red-500 transition-transform duration-300 group-hover:scale-110">
              <XCircle size={20} />
            </div>
            <h3 className="font-bold text-lg">Common Challenges</h3>
          </div>

          <ul className="space-y-6">
            {challenges.map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-4 text-[13px] text-gray-600 font-medium transition-all duration-200 hover:translate-x-1"
              >
                <div className="bg-white p-1.5 rounded-md shadow-sm border border-red-50 transition hover:shadow-md">
                  {item.icon}
                </div>
                <span className="transition-colors hover:text-red-500">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions */}
        <div className="group bg-[#f5f7ff] p-8 rounded-3xl border border-indigo-50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-100/40 hover:-translate-y-1">
          
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-lg shadow-indigo-100 transition-transform duration-300 group-hover:scale-110">
              <CheckCircle2 size={20} />
            </div>
            <h3 className="font-bold text-lg text-indigo-900">
              Our Solutions
            </h3>
          </div>

          <ul className="space-y-6">
            {solutions.map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-4 text-[13px] text-gray-600 font-medium transition-all duration-200 hover:translate-x-1"
              >
                <div className="bg-white p-1.5 rounded-md shadow-sm border border-indigo-50 transition hover:shadow-md">
                  {item.icon}
                </div>
                <span className="transition-colors hover:text-indigo-600">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default StrugglingSection;