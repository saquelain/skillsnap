import Image from "next/image";
import galleryImg from "@/public/assets/ourculture/gallery-item.png";

const CultureGallery = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 text-center">
      
      <h2 className="text-2xl sm:text-3xl font-bold mb-2">
        Life at SkillSnap
      </h2>

      <p className="text-slate-500 mb-8 sm:mb-12 text-xs sm:text-sm max-w-xl mx-auto">
        Moments from behind the scenes and beyond the screens.
      </p>

      <div className="max-w-7xl mx-auto">
        
        {/* IMAGE WRAPPER */}
        <div className="relative overflow-hidden rounded-xl 
                        h-[40vh] sm:h-[50vh] md:h-[70vh] lg:h-[80vh] group">
          
          <Image
            src={galleryImg}
            alt="gallery"
            fill
            className="object-cover 
                       transition-transform duration-500 
                       group-hover:scale-110"
          />
        </div>
      </div>

      {/* BUTTON */}
      <button className="mt-8 sm:mt-10 bg-blue-900 text-white 
                         px-6 sm:px-8 py-2.5 sm:py-3 
                         rounded-md text-xs sm:text-sm font-medium 
                         hover:bg-blue-800 transition-colors">
        JOIN THE TEAM
      </button>
    </section>
  );
};

export default CultureGallery;