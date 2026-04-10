import Image, { StaticImageData } from "next/image";

type Props = {
  title: string;          
  ncertLinks: string[];
  img1: StaticImageData;
  img2: StaticImageData;
};

export default function Sidebar({ title, ncertLinks, img1, img2 }: Props) {
  return (
    <div className="space-y-6">

      {/* NCERT */}
      <div className="bg-[#F2F2F7] p-4 rounded-xl shadow">
        <h4 className="font-semibold mb-3 text-xl">
          {title}   {/* 👈 dynamic */}
        </h4>

        <ul className="space-y-2 text-blue-600">
          {ncertLinks.map((item, i) => (
            <li key={i} className="hover:underline cursor-pointer">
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