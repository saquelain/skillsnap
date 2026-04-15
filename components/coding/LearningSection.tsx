import React from "react";

// --- ICONS ---
const GraduationCapIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const CodeIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>
);

const LaptopIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);

const StackIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

// --- ICON MAPPER ---
const getIcon = (type: string) => {
  switch (type) {
    case "graduation":
      return <GraduationCapIcon />;
    case "code":
      return <CodeIcon />;
    case "globe":
      return <GlobeIcon />;
    case "laptop":
      return <LaptopIcon />;
    case "stack":
      return <StackIcon />;
    default:
      return null;
  }
};

// --- CARD ---
const LearningCard = ({ type, title, desc }: { type: string; title: string; desc: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    
    <div className="bg-[#FF7A30] p-3 rounded-2xl text-white mb-4 shadow-lg shadow-orange-100">
      {getIcon(type)}
    </div>

    <h3 className="font-bold text-sm mb-1">{title}</h3>

    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
      {desc}
    </p>

  </div>
);

// --- SECTION ---
export const LearningSection = ({ items }: { items: { type: string; title: string; desc: string }[] }) => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          What You'll Learn
        </h2>
        <p className="text-gray-500 italic">
          Your journey to becoming a web developer
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {items.map((item, i) => (
          <LearningCard key={i} {...item} />
        ))}
      </div>

    </section>
  );
};