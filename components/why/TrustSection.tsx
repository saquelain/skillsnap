import React from "react";

// ================= IconDiffCard =================
const IconDiffCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="p-8 bg-white border border-gray-100 rounded-[2rem] text-center hover:shadow-xl transition-all group shadow-sm">
    <div className="bg-orange-50 text-orange-500 w-14 h-14 rounded-full mb-5 mx-auto flex items-center justify-center group-hover:rotate-12 transition-transform">
      {icon}
    </div>
    <h4 className="font-bold text-[13px] mb-2">{title}</h4>
    <p className="text-[11px] text-gray-400 leading-relaxed px-4">{desc}</p>
  </div>
);

// ================= TrustSection.jsx =================
export const TrustSection = ({ items }: { items: { icon: React.ReactNode; title: string; desc: string }[] }) => (
  <section className="py-24 px-6 w-full bg-[#F2F2F7]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-3 text-slate-900">Trusted by Parents, Loved by Students</h2>
        <p className="text-gray-500 text-sm max-w-xl mx-auto">Building confidence through safe, effective learning</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <IconDiffCard key={i} {...item} />
        ))}
      </div>
    </div>
  </section>
);