import Image from "next/image";

const WHATSAPP_URL = "https://wa.me/919311933962?text=Hi%2C%20I%20want%20to%20know%20more%20about%20SkillSnap";

export default function QACTABanner() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl overflow-hidden hover:opacity-95 transition-opacity"
    >
      <Image
        src="/QnA-banner.jpeg"
        alt="Your Exam Success, Personally Taken Care Of"
        width={900}
        height={200}
        className="w-full object-cover"
      />
    </a>
  );
}