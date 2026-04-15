import React from "react";

const WorkStep = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => {
  return (
    <div className="group">
      <div className="bg-orange-500 text-white w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-lg shadow-orange-100 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="font-bold text-sm mb-2">{title}</h3>
      <p className="text-[11px] text-gray-400">{desc}</p>
    </div>
  );
};

export const HowItWorksSafety = ({ steps }: { steps: { icon: React.ReactNode; title: string; desc: string }[] }) => {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-2">How SkillSnap Works</h2>
      <p className="text-gray-400 text-sm mb-16">
        Getting started is simple and quick
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <WorkStep key={i} {...step} />
        ))}
      </div>
    </section>
  );
};