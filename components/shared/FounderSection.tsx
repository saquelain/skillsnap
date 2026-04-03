import React from "react";
const founder = "/assets/founder.png";

export default function FounderSection() {
  return (
    <section className="bg-white text-gray-900 py-12 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="border-2 border-orange-500 rounded-3xl p-1">
            <img
              src={founder}
              alt="Founder"
              className="rounded-3xl w-full h-auto object-cover max-h-[350px]"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          
          {/* Small Heading */}
          <p className="text-orange-500 font-semibold mb-2">
            About Founder
          </p>

          {/* Main Heading */}
          <h2 className="text-2xl md:text-4xl font-bold leading-snug mb-4 text-gray-800">
            Education should not be <br />
            <span className="text-gray-900">one-size-fits-all.</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            We design customized learning paths tailored to each student's 
            individual strengths and potential, considering more than just 
            their age or grade level. Our approach ensures that every learner 
            receives the support and challenges they need to thrive and grow 
            at their own pace.
          </p>

          {/* Name */}
          <h3 className="text-lg font-semibold text-gray-900">
            Aryan Aneja
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Founder, SkillSnap Learning
          </p>

          {/* Quote */}
          <p className="text-orange-500 italic font-medium">
            “We believe success is not just marks – but confidence, understanding, growth.”
          </p>
        </div>
      </div>
    </section>
  );
}