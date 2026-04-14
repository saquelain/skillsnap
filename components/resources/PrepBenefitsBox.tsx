type PrepBenefitsBoxProps = {
  title: string;
  points: string[];
};

export default function PrepBenefitsBox({ title, points }: PrepBenefitsBoxProps) {
  return (
    <div className="bg-[#F2F2F7] p-8 rounded-2xl border border-gray-100">
      <h3 className="font-bold text-lg mb-4">{title}</h3>

      <ul className="space-y-3">
        {points.map((text, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed"
          >
            <span className="text-blue-500 mt-1">•</span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}