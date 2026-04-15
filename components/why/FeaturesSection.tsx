import React from "react";

// ================= FeatureCard (same UI) =================
const FeatureCard = ({ icon, title, desc, bgColor }: { icon: React.ReactNode; title: string; desc: string; bgColor: string }) => (
  <div className="group p-8 bg-white border border-gray-100 rounded-[2rem] text-left transition-all duration-300 hover:shadow-2xl hover:shadow-orange-100/50 hover:-translate-y-1">
    <div className={`${bgColor} w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-orange-200`}>
      {icon}
    </div>
    <h3 className="font-bold text-[17px] mb-3 group-hover:text-orange-600 transition-colors">
      {title}
    </h3>
    <p className="text-gray-400 text-[13px] leading-relaxed">{desc}</p>
  </div>
);

// ================= FeaturesSection.jsx =================
export const FeaturesSection = ({ features }: { features: { icon: React.ReactNode; title: string; desc: string; bgColor: string }[] }) => (
  <section className="py-24 bg-[#f8faff] px-6">
    <div className="max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">Everything Your Child Needs To Succeed</h2>
      <p className="text-gray-500 mb-16 text-sm max-w-xl mx-auto">
        Comprehensive tools and features designed to make learning effective and enjoyable
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <FeatureCard key={i} {...f} />
        ))}
      </div>
    </div>
  </section>
);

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
