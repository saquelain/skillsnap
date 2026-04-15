import React from "react";

const ScheduleCard = ({ type, batch, time, days, isProfessional }: { type: string; batch: string; time: string; days: string; isProfessional?: boolean }) => (
  <div className="flex-1 p-6 border border-gray-100 rounded-2xl bg-white hover:shadow-xl transition-all">
    
    <p className="text-[10px] font-bold uppercase mb-2 text-orange-500">
      {type}
    </p>

    <h3 className="text-xl font-bold mb-4">{batch}</h3>

    <div className="space-y-1 text-sm text-gray-600">
      <p><span className="font-semibold">Time:</span> {time}</p>
      <p><span className="font-semibold">Days:</span> {days}</p>
    </div>

  </div>
);

const ScheduleSection = ({ schedules }: { schedules: { type: string; batch: string; time: string; days: string; isProfessional?: boolean }[] }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        
        <h2 className="text-3xl font-bold mb-2">
          Flexible Schedule
        </h2>

        <p className="text-gray-500 mb-8 italic text-sm">
          Choose what works best for you
        </p>

        <div className="flex flex-col md:flex-row gap-6">
          {schedules.map((item, i) => (
            <ScheduleCard key={i} {...item} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ScheduleSection;