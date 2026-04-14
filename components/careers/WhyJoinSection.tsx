import Image from "next/image";
import whyjoin from "@/public/assets/career/why-join.jpg";

const WhyJoinSection = () => {
  return (
    <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-12 items-center">
      
      {/* IMAGE */}
      <div className="relative w-full h-64 md:h-80 group">
        <div className="absolute -inset-1 bg-orange-200 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>

        <Image
          src={whyjoin}
          alt="Students"
          fill
          className="relative rounded-2xl border-4 border-orange-400 object-cover 
          transition-all duration-500 
          group-hover:scale-105 
          group-hover:shadow-xl"
        />
      </div>

      {/* TEXT */}
      <div>
        <h2 className="text-3xl font-bold">Why Join SkillSnap?</h2>
        <p className="text-slate-500 mt-2">
          We're building a team that believes in growth and impact.
        </p>
      </div>
    </section>
  );
};

export default WhyJoinSection;