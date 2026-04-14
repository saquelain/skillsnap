import { ChevronRight } from "lucide-react";

interface HeroProps {
  className: string;
  subjectName: string;
}

export const ResourceHero = ({ className, subjectName }: HeroProps) => (
 
    <div className="bg-[#FE60061A] min-h-[220px] flex flex-col justify-center text-center px-4 shadow-sm">

      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl lg:text-4xl font-bold text-orange-600 leading-tight">
        NCERT Solutions For {className} {subjectName} – 2025-26 


        </h1>

        <nav className="text-sm text-gray-500 flex justify-center items-center gap-2 font-medium">
        <span className="uppercase text-gray-400">NCERT Solutions</span> 
        <ChevronRight size={14} /> 
        <span className="uppercase text-gray-400">{className}</span> 
        <ChevronRight size={14} /> 
        <span className="font-bold text-[#202E3F] uppercase">{subjectName}</span>
      </nav>
      </div>

    </div>
);

