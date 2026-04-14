import Image from "next/image";
import ourculture2 from "@/public/assets/ourculture/our-culture2.jpg";
import { GraduationCap, Zap, UserCheck, TrendingUp } from "lucide-react";

const Item = ({ icon, title, desc }: any) => (
  <div className="flex gap-4 items-start">
    <div className="p-2 bg-blue-50 rounded-lg">{icon}</div>
    <div>
      <h4 className="font-bold text-slate-800">{title}</h4>
      <p className="text-slate-500 text-xs">{desc}</p>
    </div>
  </div>
);

const CultureDefinition = () => {
  return (
    <section className="bg-[#F2F2F7] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        <div>
          <h2 className="text-3xl font-bold mb-2">
            What Defines Our Culture
          </h2>

          <p className="text-slate-500 mb-10 text-sm">
            The principles that guide how we work and grow
          </p>

          <div className="space-y-6">
            <Item icon={<GraduationCap size={18} />} title="Student-First Mindset" desc="Every decision starts with improving learning outcomes" />
            <Item icon={<Zap size={18} />} title="Fast Execution" desc="We act quickly, test ideas, and iterate" />
            <Item icon={<UserCheck size={18} />} title="Ownership Culture" desc="Everyone takes responsibility, not just tasks" />
            <Item icon={<TrendingUp size={18} />} title="Continuous Learning" desc="Growth is part of our everyday work" />
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl shadow-md group">
          <Image
            src={ourculture2}
            alt="Culture"
            className="object-cover w-full h-auto transition-transform duration-500 group-hover:scale-105"
          />
        </div>

      </div>
    </section>
  );
};

export default CultureDefinition;