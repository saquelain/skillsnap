import { Users, MessageCircle, TrendingUp, Lightbulb } from "lucide-react";

const Card = ({ icon, title, desc }: any) => (
  <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 text-left">
    <div className="bg-orange-600 w-12 h-12 rounded-full flex items-center justify-center mb-6">
      {icon}
    </div>
    <h4 className="font-bold mb-3 text-slate-800 text-sm">{title}</h4>
    <p className="text-slate-500 text-xs">{desc}</p>
  </div>
);

const CultureValues = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 text-center">
      <h2 className="text-3xl font-bold mb-2">Why Our Culture Works</h2>

      <p className="text-slate-500 text-sm mb-12">
        Not just values on paper—but actions we live by
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card icon={<Users className="text-white" size={24} />} title="Collaborative Environment" desc="We work together, share ideas, and build as a team" />
        <Card icon={<MessageCircle className="text-white" size={24} />} title="Open Communication" desc="Feedback is direct, honest, and always constructive" />
        <Card icon={<TrendingUp className="text-white" size={24} />} title="Growth Opportunities" desc="We encourage learning, experimentation, and improvement" />
        <Card icon={<Lightbulb className="text-white" size={24} />} title="Balanced Work Culture" desc="We believe productivity comes from clarity, not pressure" />
      </div>
    </section>
  );
};

export default CultureValues;