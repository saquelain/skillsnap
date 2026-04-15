import React from "react";

// ================= StepCard =================
const StepCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="p-8 bg-white rounded-3xl border border-gray-50 hover:border-orange-100 transition-all hover:shadow-lg group">
    <div className="bg-orange-50 text-orange-500 w-14 h-14 rounded-2xl mb-6 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="font-bold text-sm mb-2">{title}</h3>
    <p className="text-[11px] text-gray-400 leading-relaxed px-2">{desc}</p>
  </div>
);

// ================= HowItWorksSection.jsx =================
export const HowItWorksSection = ({ steps }: { steps: { icon: React.ReactNode; title: string; desc: string }[] }) => (
  <section className="py-20 px-6 max-w-6xl mx-auto text-center">
    <h2 className="text-3xl font-bold mb-3">How SkillSnap Works</h2>
    <p className="text-gray-400 text-sm mb-16">Getting started is simple and quick</p>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {steps.map((s, i) => (
        <StepCard key={i} {...s} />
      ))}
    </div>
  </section>
);