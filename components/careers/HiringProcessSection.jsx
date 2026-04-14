const HiringProcessSection = ({ hiringSteps }) => {

    
  return (
    <section className="py-16 md:py-20 px-4 md:px-6 max-w-6xl mx-auto text-center">
      {" "}
      <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-2">
        {" "}
        Our Hiring Process{" "}
      </h2>{" "}
      <p className="text-slate-500 mb-10 md:mb-16 text-xs md:text-sm">
        {" "}
        A simple, proven path from confusion to confidence{" "}
      </p>{" "}
      <div className="relative flex flex-col md:flex-row gap-10 md:gap-0 items-center md:items-start justify-between">
        {" "}
        {hiringSteps.map((step, i) => (
          <div
            key={i}
            className="relative flex flex-col items-center text-center w-full md:flex-1"
          >
            {" "}
            {/* Step Circle */}{" "}
            <div className="w-12 h-12 md:w-14 md:h-14 bg-[#8B5CF6] text-white rounded-full flex items-center justify-center font-bold text-base md:text-lg mb-3 md:mb-4 z-10 shadow-md md:shadow-lg">
              {" "}
              {step.id}{" "}
            </div>{" "}
            {/* 🔽 Mobile Vertical Line */}{" "}
            {i < hiringSteps.length - 1 && (
              <div className="md:hidden w-[2px] h-8 bg-orange-400 my-2"></div>
            )}{" "}
            {/* 🔼 Desktop Arrow Line */}{" "}
            {i < hiringSteps.length - 1 && (
              <div className="hidden md:block absolute top-7 left-[70%] w-[60%] z-0">
                {" "}
                <div className="relative w-full border-t-2 border-dashed border-orange-400">
                  {" "}
                  <div className="absolute -right-2 -top-[6px] border-t-[6px] border-b-[6px] border-l-[10px] border-t-transparent border-b-transparent border-l-orange-400" />{" "}
                </div>{" "}
              </div>
            )}{" "}
            <h4 className="font-semibold md:font-bold text-slate-800 text-sm md:text-base">
              {" "}
              {step.title}{" "}
            </h4>{" "}
            <p className="text-xs text-slate-400 mt-1 max-w-[220px] md:max-w-[140px] leading-tight">
              {" "}
              {step.subtitle}{" "}
            </p>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </section>
  );
};

export default HiringProcessSection;
