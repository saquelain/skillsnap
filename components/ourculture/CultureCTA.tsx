import Link from "next/link";

const CultureCTA = () => {
  return (
    <section>
      <div className="relative overflow-hidden  bg-gradient-to-r from-purple-500 to-indigo-600 px-8 py-16 md:py-24 text-center text-white">
        
        <h2 className="mb-4 text-3xl md:text-5xl font-bold">
          Join Our Mission
        </h2>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90">
          We're always looking for passionate professionals to join our team
          and help shape the future of forex solutions.
        </p>

        <Link
          href="/careers"
          className="inline-block rounded-lg bg-white px-8 py-4 text-sm font-semibold text-indigo-600 shadow-lg hover:bg-slate-50 transition-all"
        >
          View Open Roles
        </Link>

      </div>
    </section>
  );
};

export default CultureCTA;