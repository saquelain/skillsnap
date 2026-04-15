import React from "react";
import { Briefcase } from "lucide-react";

const OpportunityCard = ({ role, salary, desc }: { role: string; salary: string; desc: string }) => (
  <div className="bg-white p-8 rounded-3xl text-left border border-white shadow-sm hover:border-green-400 hover:shadow-lg transition-all">
    
    <div className="bg-[#E8F5E9] w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-[#2E7D32]">
      <Briefcase size={24} />
    </div>

    <h3 className="font-bold text-lg text-gray-800">{role}</h3>
    <p className="text-[#2E7D32] font-extrabold text-xl my-1">{salary}</p>
    <p className="text-gray-400 text-sm">{desc}</p>

  </div>
);

const OpportunitiesSection = ({ opportunities }: { opportunities: { role: string; salary: string; desc: string }[] }) => {
  return (
    <section className="py-20 bg-[#F0F2F5]">
      <div className="max-w-7xl mx-auto px-4 text-center">
        
        <h2 className="text-3xl font-bold mb-2">
          Career Opportunities after Completion
        </h2>

        <p className="text-gray-500 mb-12 italic text-sm">
          High-demand roles waiting for you
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((item, i) => (
            <OpportunityCard key={i} {...item} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default OpportunitiesSection;