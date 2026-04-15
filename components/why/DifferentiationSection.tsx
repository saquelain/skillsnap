
// ================= DiffCard =================
const DiffCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="p-7 bg-[#f8faff] border border-blue-50 rounded-2xl hover:bg-white hover:shadow-md transition-all">
    <div className="bg-blue-100/50 w-8 h-8 rounded-lg flex items-center justify-center mb-4 text-blue-600">
      {icon}
    </div>
    <h3 className="font-bold text-[13px] mb-3 leading-tight min-h-[32px]">{title}</h3>
    <p className="text-[11px] text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

// ================= DifferentiationSection.jsx =================
export const DifferentiationSection = ({ items }: { items: { icon: React.ReactNode; title: string; desc: string }[] }) => (
  <section className="py-24 px-6 max-w-7xl mx-auto bg-white">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-3">What Makes SkillSnap Different?</h2>
      <p className="text-gray-400 text-sm max-w-xl mx-auto">We're not just another EdTech platform</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, i) => (
        <DiffCard key={i} {...item} />
      ))}
    </div>
  </section>
);
