import React from "react";

const ToolCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="bg-white p-5 rounded-2xl border border-gray-100 flex gap-4 items-center hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
    <div className="bg-[#FF7A30] p-2.5 rounded-xl text-white shadow-lg shadow-orange-100">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-[13px]">{title}</h4>
      <p className="text-[11px] text-gray-400">{desc}</p>
    </div>
  </div>
);

const ToolsSection = ({ tools }: { tools: { icon: React.ReactNode; title: string; desc: string }[] }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Tools & Benefits
          </h2>
          <p className="text-gray-500 italic">
            Everything you need to succeed
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, i) => (
            <ToolCard key={i} {...tool} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;