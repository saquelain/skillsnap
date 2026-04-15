import React from "react";

const ParentFeature = ({ icon, label }: { icon: React.ReactElement; label: string }) => {
  return (
    <div className="group flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-1">
      
      {/* icon box */}
      <div className="relative">
        {/* glow effect */}
        <div className="absolute inset-0 bg-white/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition duration-300" />

        <div className="relative bg-white/20 p-4 rounded-2xl backdrop-blur-md border border-white/30 shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
          {React.cloneElement(icon as React.ReactElement<{ size?: number; className?: string }>, {
            size: 24,
            className: "transition-transform duration-300 group-hover:rotate-6",
          })}
        </div>
      </div>

      {/* label (UNCHANGED COLOR) */}
      <span className="text-xs font-medium uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
};

export const ParentsSection = ({ items }: { items: { icon: React.ReactElement; label: string }[] }) => {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-[#8b5cf6] text-white">
      
      {/* subtle glow blobs */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-purple-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center relative z-10">

        {/* heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
          Designed With Parents in Mind
        </h2>

        {/* description (UNCHANGED COLOR) */}
        <p className="text-purple-100 text-sm mb-16 max-w-2xl mx-auto leading-relaxed">
          We understand that safety is your top priority. That's why SkillSnap ensures a controlled, transparent, and secure environment where your child can focus only on learning.
        </p>

        {/* features */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {items.map((item, i) => (
            <ParentFeature key={i} {...item} />
          ))}
        </div>

      </div>
    </section>
  );
};