import Image from "next/image";
import ourculture1 from "@/public/assets/ourculture/our-culture1.jpg";

const CultureHero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <div className="relative">
        <div className="overflow-hidden rounded-3xl shadow-lg">
          <Image
            src={ourculture1}
            alt="Built on Curiosity"
            className="object-cover w-full h-auto hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      <div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Built on Curiosity and Ownership
        </h2>
        <p className="text-slate-600 leading-relaxed text-lg">
          SkillSnap is powered by a team that questions, explores, and improves constantly.
          We believe the best ideas come from collaboration, and the best results come from ownership.
        </p>
      </div>
    </section>
  );
};

export default CultureHero;