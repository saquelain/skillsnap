"use client";

import React, { useState } from "react";

const team1 = "/assets/team1.png";
const team2 = "/assets/team2.png";
const team3 = "/assets/team3.png";
const team4 = "/assets/team4.png";
const team5 = "/assets/team5.png";

const team = [
  {
    name: "Pooja Yadav",
    role: "English Faculty",
    desc: "A NET-qualified teacher with 5 years' experience, she helps students master English confidently on their first try.",
    image: team1,
  },
  {
    name: "Manish Dudi",
    role: "Mathematics Expert",
    desc: "With 5 years teaching, he blends humor and depth. His teaching helps students enjoy math and gain clarity.",
    image: team2,
  },
  {
    name: "Krati Sahu",
    role: "Social Science Expert",
    desc: "With over 8 years teaching IM+ students, she makes Social Science relatable and easy to understand.",
    image: team3,
  },
  {
    name: "Anand Kumar",
    role: "Coding Instructor",
    desc: "With 5 years teaching, he makes coding simple and practical, focusing on logic and future tech skills.",
    image: team4,
  },
  {
    name: "Varsha Kumari",
    role: "Science",
    desc: "With 6 years of teaching experience, she simplifies science concepts and makes learning practical and engaging for students.",
    image: team5,
  },
];

export default function TeamSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const handleClick = (index: number | null) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="bg-[#f5f5f7] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Meet Our Super Learning Heroes
        </h2>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
          Education is a learning process, gaining knowledge and growing every day and being capable of excelling in the field wherever we go
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
          {team.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className={`
                  min-w-[240px] rounded-3xl p-4 cursor-pointer
                  border transition-all duration-300 flex flex-col items-center text-center overflow-hidden
                  ${isActive 
                    ? "bg-blue-900 text-white border-blue-900 shadow-xl"
                    : "bg-gray-100 text-gray-900 border-gray-200 hover:shadow-lg"
                  }
                `}
              >
                {/* Image */}
                <div className={`w-full rounded-3xl bg-white mb-4 flex items-center justify-center overflow-hidden h-[150px] transition-transform duration-300 ${isActive ? "scale-105" : "scale-100"}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`object-contain transition-all duration-300 h-full`}
                  />
                </div>

                {/* Content */}
                <h3 className={`text-base font-semibold mb-1 ${isActive ? "text-white" : "text-gray-900"}`}>
                  {item.name}
                </h3>
                <p className={`text-xs mb-2 ${isActive ? "text-gray-200" : "text-gray-500"}`}>
                  {item.role}
                </p>
                <p className={`text-xs leading-relaxed ${isActive ? "text-gray-200" : "text-gray-600"}`}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}