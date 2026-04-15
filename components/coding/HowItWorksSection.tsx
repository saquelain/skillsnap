import React from "react";

const HowItWorksSection = ({ steps }: { steps: { n: string | number; t: string; d: string }[] }) => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        
        <h2 className="text-4xl font-extrabold mb-3">
          How It Works
        </h2>

        <p className="text-gray-500 mb-20 italic">
          Your path to success in 4 simple steps
        </p>

        <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-0">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              
              <div className="flex flex-col items-center flex-1 relative z-10">
                <div className="w-16 h-16 bg-[#8B5CF6] text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-lg mb-6 hover:scale-110 transition">
                  {step.n}
                </div>

                <h4 className="font-bold text-[17px] mb-1">
                  {step.t}
                </h4>

                <p className="text-sm text-gray-400 max-w-[150px]">
                  {step.d}
                </p>
              </div>

              {index !== steps.length - 1 && (
                <div className="hidden md:flex flex-1 items-center justify-center h-16">
                  <div className="w-full border-t-2 border-dashed border-orange-400 relative mx-2">
                    <div className="absolute -right-1 -top-[7px]">
                      <svg width="14" height="14" viewBox="0 0 24 24">
                        <path
                          d="M9 5L16 12L9 19"
                          stroke="#FB923C"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              )}

            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;