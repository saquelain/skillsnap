import Image from "next/image";
import ourculture2 from "@/public/assets/ourculture/our-culture2.jpg";
import ourcommitment from "@/public/assets/ourculture/ourcommitment.jpg";

import { Target, Users, ShieldCheck } from "lucide-react";

const Item = ({ icon, title, desc }: any) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border flex items-center gap-5 hover:translate-x-2 transition-all duration-300">
    <div className="p-3 bg-blue-50 rounded-lg">{icon}</div>
    <div>
      <h4 className="font-bold text-sm">{title}</h4>
      <p className="text-xs text-slate-400">{desc}</p>
    </div>
  </div>
);

const CultureCommitment = () => {
  return (
    <section className="bg-[#F2F2F7] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div className="space-y-4">
          <Item icon={<Target size={18} />} title="Focused Work Environment" desc="A distraction-free space where meaningful work happens" />
          <Item icon={<Users size={18} />} title="Supportive Team Culture" desc="We help each other grow, solve, and succeed" />
          <Item icon={<ShieldCheck size={18} />} title="Outcome-Driven Approach" desc="We focus on results that actually make an impact" />
        </div>

        <div className="overflow-hidden rounded-3xl shadow-md group">
          <Image
            src={ourcommitment}
            alt="commitment"
            className="object-cover w-full h-auto transition-transform duration-500 group-hover:scale-105"
          />
        </div>

      </div>
    </section>
  );
};

export default CultureCommitment;