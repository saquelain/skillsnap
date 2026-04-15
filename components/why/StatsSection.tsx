import React from "react";

// ================= StatCard =================
const StatCard = ({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) => (
  <div className="p-8 bg-[#1e3a8a]/40 rounded-2xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all text-left">
    <div className="mb-6">{icon}</div>
    <div className="text-4xl font-bold mb-2 tracking-tight">{value}</div>
    <p className="text-[12px] leading-relaxed text-blue-100/70 font-medium">{label}</p>
  </div>
);

// ================= StatsSection.jsx =================
export const StatsSection = ({ stats }: { stats: { icon: React.ReactNode; value: string; label: string }[] }) => (
  <section className="py-24 bg-[#112a7d] text-white px-6">
    <div className="max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-3">Real Growth You Can See</h2>
      <p className="text-blue-200/60 mb-16 text-sm">Measurable results that matter</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>
    </div>
  </section>
);
