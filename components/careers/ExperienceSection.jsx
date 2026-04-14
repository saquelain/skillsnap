import { CheckCircle2 } from "lucide-react";
import experience from "@/public/assets/career/experience.jpg";
import Image from "next/image";

const ExperienceSection = () => {
  const items = [
    { t: "Real Ownership", d: "Work on meaningful problems from day one." },
    { t: "Fast Growth", d: "Learn by doing, not waiting." },
    {
      t: "Collaborative Team",
      d: "Work with people who support and challenge you.",
    },
    { t: "Flexible Mindset", d: "Ideas matter more than hierarchy." },
  ];

  return (
    <section className="bg-[#F2F2F7] py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* TEXT */}
        <div className="order-2 md:order-1 space-y-8">
          <h2 className="text-3xl font-bold">What You'll Experience</h2>

          <div className="grid gap-6">
            {items.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="text-emerald-500 mt-1 w-5 h-5" />
                <div>
                  <h4 className="font-bold">{item.t}</h4>
                  <p className="text-slate-500 text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

       <div className="order-1 md:order-2 relative w-full h-64 md:h-80 group">
  <Image
    src={experience}
    alt="Team collaboration"
    fill
    className="rounded-2xl border-4 border-orange-400 object-cover 
    transition-all duration-500 
    group-hover:scale-105 
    group-hover:shadow-xl 
    group-hover:brightness-110"
  />
</div>

      </div>
    </section>
  );
};

export default ExperienceSection;