import React from "react";

const SafetyCard = ({ icon, title, desc, iconBg }: { icon: React.ReactNode; title: string; desc: string; iconBg: string }) => {
  return (
    <div className="p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-lg transition-all">
      <div className={`${iconBg} w-10 h-10 rounded-lg flex items-center justify-center mb-6`}>
        {icon}
      </div>
      <h3 className="font-bold text-sm mb-3 leading-tight">{title}</h3>
      <p className="text-[11px] text-gray-500 leading-relaxed">{desc}</p>
    </div>
  );
};

export const SafetyGridSection = ({ items }: { items: { icon: React.ReactNode; title: string; desc: string; iconBg: string }[] }) => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12 relative">
        <h2 className="text-3xl font-bold">How We Keep Students Safe</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <SafetyCard key={i} {...item} />
        ))}
      </div>
    </section>
  );
};