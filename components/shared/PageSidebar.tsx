import Image from "next/image";

interface PageSidebarProps {
  title: string;
  otherSubjects: string[];
  img1: string;
  img2: string;
}

export default function PageSidebar({
  title,
  otherSubjects,
  img1,
  img2,
}: PageSidebarProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Images */}
      <div className="grid grid-cols-2 gap-1">
        <div className="relative h-28 bg-gray-100">
          <Image src={img1} alt="Study material" fill className="object-cover" />
        </div>
        <div className="relative h-28 bg-gray-100">
          <Image src={img2} alt="Study material" fill className="object-cover" />
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-gray-800 text-base mb-4">{title}</h3>
        <ul className="space-y-2">
          {otherSubjects.map((subject, i) => (
            <li
              key={i}
              className="text-sm text-blue-700 font-semibold cursor-pointer hover:underline"
            >
              {subject}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}