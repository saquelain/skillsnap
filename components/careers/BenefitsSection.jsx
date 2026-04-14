import { Briefcase, TrendingUp, Users, Heart } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    { icon: Briefcase, title: "Impact-Driven Work", color: "bg-orange-500" },
    { icon: TrendingUp, title: "Learning Culture", color: "bg-orange-600" },
    { icon: Users, title: "Supportive Team", color: "bg-orange-500" },
    { icon: Heart, title: "Work-Life Balance", color: "bg-orange-600" },
  ];

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-2">
        Why You'll Love Working Here
      </h2>
      <p className="text-slate-500 mb-12">
        Because great work happens in the right environment.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((b, i) => (
          <div
            key={i}
            className="p-8 border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div
              className={`${b.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4`}
            >
              <b.icon className="text-white w-6 h-6" />
            </div>

            <h4 className="font-bold text-sm mb-2">{b.title}</h4>
            <p className="text-xs text-slate-400">
              We prioritize growth and impact across all our teams.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BenefitsSection;