import { ArrowRight } from "lucide-react";
import Link from "next/link";
const OpenPositionsSection = ({ jobs }) => {
  return (
    <section className="bg-[#F2F2F7] py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">Open Positions</h2>
        <p className="text-slate-500">Find the role that fits your passion</p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-lg">{job.title}</h3>
                <span className="text-[10px] bg-slate-100 px-2 py-1 rounded text-slate-500">
                  {job.type}
                </span>
              </div>

              <p className="text-xs text-slate-400 mb-4">{job.location}</p>

              <p className="text-sm text-slate-600 mb-6">{job.desc}</p>
            </div>

            <Link href={`/jobs/${job.slug}`}>
              <button className="w-full bg-slate-900 text-white py-3 rounded-lg text-sm flex items-center justify-center gap-2">
                Apply Now <ArrowRight size={14} />
              </button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OpenPositionsSection;
