const CTASection = () => {
  return (
    <section>
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-500 to-indigo-600 px-8 py-16 md:py-24 text-center text-white">
        <span className="border border-white/30 rounded-full px-4 py-1 text-xs">
          Meet Our Team
        </span>

        <h2 className="text-4xl font-bold mt-4">
          We're Building More Than a Company
        </h2>

        <p className="text-white/80 mt-4 max-w-2xl mx-auto">
          At SkillSnap, every team member contributes to something bigger than themselves.
        </p>

        <div className="bg-[#FFD166] text-black p-8 rounded-xl mt-12 max-w-xl mx-auto">
          <p className="italic text-lg">
            "Great products are built by great teams—and great teams are built on trust."
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;