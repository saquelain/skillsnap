// components/shared/PageHeader.tsx
"use client";

type PageHeaderProps = {
  title: string;
  subtitle: string;
};

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#0B1F4B" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 15% 50%, rgba(26,58,143,0.7) 0%, transparent 50%),
                            radial-gradient(circle at 85% 50%, rgba(255,107,44,0.08) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center gap-5">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>

      </div>
    </section>
  );
}