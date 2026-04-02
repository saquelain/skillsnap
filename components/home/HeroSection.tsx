import React from "react";

const HOME_BANNER = "/assets/home-banner.jpg";

export default function HeroSection({
  bannerImage,
  hideFeatureCard = false,
}: {
  bannerImage?: string;
  hideFeatureCard?: boolean;
}) {
  const banner = bannerImage ?? HOME_BANNER;

  return (
<section className="relative w-full bg-white">
      {/* BACKGROUND IMAGE */}
      <div className="w-full">
        <img
          src={banner}
          alt="banner"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* FLOATING CARD WRAPPER */}
      {!hideFeatureCard && (
      <div className="relative z-10 px-3 sm:px-6 md:px-10 lg:px-20
                      mt-6 md:mt-8 lg:-mt-10">

        <div className="max-w-6xl mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-xl py-5 sm:py-6 md:py-8 px-4 sm:px-6">

          {/* ================= MOBILE + TABLET (NO OVERLAP) ================= */}
          <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-center lg:hidden">

            <FeatureItem title="Daily Structured" desc="Planned Lectures" />
            <FeatureItem title="Smart Practice" desc="Tests & Quiz" />

            <div className="col-span-2 h-px bg-gray-200" />

            <FeatureItem title="24/7 Support" desc="Instant help" />
            <FeatureItem title="Gamified Learning" desc="Rewards & badges" />

            <div className="col-span-2 h-px bg-gray-200" />

            <div className="col-span-2 flex justify-center">
              <FeatureItem title="Parent Insights" desc="Reports & insights" />
            </div>

          </div>

          {/* ================= DESKTOP ONLY (OVERLAP + DIVIDERS) ================= */}
          <div className="hidden lg:flex justify-between items-center gap-4">

            <FeatureItem title="Daily Structured" desc="Planned Streamed Lectures" />
            <Divider />
            <FeatureItem title="Smart Practice" desc="Tests, Quiz & Assessments" />
            <Divider />
            <FeatureItem title="24/7 Support" desc="Instant doubt help" />
            <Divider />
            <FeatureItem title="Gamified Learning" desc="Rewards & badges" />
            <Divider />
            <FeatureItem title="Parent Insights" desc="Progress reports" />

          </div>

        </div>
      </div>
      )}
    </section>
  );
}

/* FEATURE CARD */
function FeatureItem({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center text-center w-full group">

      <div className="w-9 h-9 sm:w-10 sm:h-10 mb-2 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition">
        <span className="text-blue-900 text-base sm:text-lg">★</span>
      </div>

      <h3 className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base">
        {title}
      </h3>

      <p className="text-gray-500 text-[10px] sm:text-xs md:text-sm mt-1">
        {desc}
      </p>

    </div>
  );
}

/* DIVIDER (DESKTOP ONLY) */
function Divider() {
  return <div className="h-10 w-[1px] bg-gray-300 opacity-70"></div>;
}