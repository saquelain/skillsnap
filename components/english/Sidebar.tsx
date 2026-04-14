import Image, { StaticImageData } from "next/image";

type Props = {
  title: string;          
  otherSubjects: string[];
  img1: StaticImageData;
  img2: StaticImageData;
};

export default function Sidebar({ title, otherSubjects, img1, img2 }: Props) {
  return (
    <div className="space-y-6">

      {/* Dynamic Subject List Card */}
      <div className="bg-[#F2F2F7] p-6 rounded-2xl ">
        <h4 className="font-bold text-gray-800 mb-4 text-sm leading-tight">
          {title}
        </h4>

        <ul className="space-y-3">
          {otherSubjects.map((item, i) => (
            <li key={i} className="text-blue-700 font-bold text-[11px] hover:underline cursor-pointer uppercase tracking-tight">
              {item}
            </li>
          ))}
        </ul>
      </div>



        {/* Image 1 */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h4 className="font-semibold mb-3 text-xl">Classes</h4>
        <div className="relative h-40 w-full rounded-lg overflow-hidden">
          <Image src={img1} alt="Classes" fill className="object-cover" />
        </div>
      </div>

      {/* Image 2 */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h4 className="font-semibold mb-3 text-xl">Future Tech Skills</h4>
        <div className="relative h-40 w-full rounded-lg overflow-hidden">
          <Image src={img2} alt="Future Tech" fill className="object-cover" />
        </div>
      </div>

    </div>
  );
}