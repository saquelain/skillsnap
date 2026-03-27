import React from "react";
const img1 = "/assets/image1.jpg";
const img2 = "/assets/image2.jpg";
const img3 = "/assets/image3.jpg";

const courses = [
  {
    title: "Class 6 – 8",
    subjects: ["ENGLISH", "SOCIAL SCIENCE", "MATHEMATICS", "SCIENCE"],
    image: img1,
  },
  {
    title: "Class 8 – 10",
    subjects: ["ENGLISH", "SOCIAL SCIENCE", "MATHEMATICS", "SCIENCE"],
    image: img2,
  },
  {
    title: "Coding & Future Tech Skills",
    subjects: [
      "WEB DEVELOPMENT",
      "ARTIFICIAL INTELLIGENCE",
      "DATA ANALYTICS",
      "CYBER SECURITY",
    ],
    image: img3,
  },
];

export default function ExploreCourses() {
  return (
    <section className="bg-white w-full py-14 sm:py-16 px-4 sm:px-6 lg:px-10">
      
      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
          Explore courses
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        
        {courses.map((course, index) => (
          <div
            key={index}
            className="relative rounded-3xl overflow-hidden h-[380px] sm:h-[420px] group"
          >
            {/* Background Image */}
            <img
              src={course.image}
              alt={course.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            {/* LEFT GRADIENT OVERLAY (Important Fix) */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
              
              {/* TOP CONTENT */}
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">
                  {course.title}
                </h3>

                {/* Vertical Tags (Important Fix) */}
                <div className="flex flex-col gap-2">
                  {course.subjects.map((sub, i) => (
                    <span
                      key={i}
                      className="w-fit px-4 py-1.5 text-[10px] sm:text-xs font-medium bg-white/90 text-orange-600 rounded-full"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              {/* BUTTON */}
              <button className="w-fit bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2 rounded-lg shadow-md transition">
                Explore Courses
              </button>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}