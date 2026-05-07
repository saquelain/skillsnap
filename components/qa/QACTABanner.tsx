import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/919311933962?text=Hi%2C%20I%20want%20to%20know%20more%20about%20SkillSnap";

export default function QACTABanner() {
  return (
    <div className="rounded-2xl border border-blue-100 bg-[#EEF3FF] px-5 py-4 flex items-center justify-between gap-4">
      {/* Placeholder image slot */}
      <div className="w-12 h-12 rounded-xl bg-[#1A3A8F] flex-shrink-0 flex items-center justify-center">
        <span className="text-white text-xl font-bold">S</span>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[#1A3A8F] font-bold text-sm leading-snug">
          Your Exam Success, Personally Taken Care Of
        </p>
        <p className="text-gray-500 text-xs mt-0.5 line-clamp-2">
          1:1 expert mentors customize learning to your strength and weaknesses – so you score higher in school, IIT JEE and NEET entrance exams.
        </p>
      </div>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-shrink-0 bg-[#1A3A8F] text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-[#0F2A6B] transition-colors whitespace-nowrap"
      >
        KNOW MORE ↗
      </a>
    </div>
  );
}