import React from "react";
import Image from "next/image";

const WhyProgramSection = ({ benefits, image }: { benefits: string[]; image: any }) => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      
      <div>
        <h2 className="text-3xl font-bold mb-6">
          Why Choose This Program
        </h2>

        <ul className="space-y-4">
          {benefits.map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-gray-700">
              <div className="h-1.5 w-1.5 bg-black rounded-full" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl hover:scale-[1.02] transition">
        <Image src={image} alt="Student" fill className="object-cover" />
      </div>

    </section>
  );
};

export default WhyProgramSection;