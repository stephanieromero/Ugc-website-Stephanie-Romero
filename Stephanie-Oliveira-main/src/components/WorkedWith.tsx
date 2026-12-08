import React from 'react';
import siteContent from '../data/siteContent.json';

// Helper to render authentic brand logos by brand ID, with clean fallback for new admin-added brands
const renderBrandLogo = (id: string, name: string) => {
  switch (id) {
    case 'birkenstock':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/birkenstock.svg" 
            alt="Birkenstock" 
            className="h-6 sm:h-7 md:h-8 w-auto max-w-[170px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'meals-on-me':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/meals-on-me.png" 
            alt="Meals on Me" 
            className="h-9 sm:h-10 md:h-11 w-auto max-w-[160px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'elite-eleven':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/elite-eleven.svg" 
            alt="Elite Eleven Sporting" 
            className="h-6 sm:h-7 md:h-8 w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'aster-pharmacy':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/aster-pharmacy.svg" 
            alt="Aster Pharmacy" 
            className="h-8 sm:h-9 md:h-10 w-auto max-w-[160px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'rair-oil':
      return (
        <div className="flex flex-col items-center justify-center py-2 px-3 select-none group transition-transform duration-300 group-hover:scale-105">
          <svg className="w-7 h-8 sm:w-8 sm:h-9 md:w-9 md:h-10 text-[#161513] mb-1.5" viewBox="0 0 24 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3C12 3 5 13 5 18a7 7 0 0 0 14 0c0-5-7-15-7-15z" />
            <path d="M12 8C12 8 8 14.5 8 18a4 4 0 0 0 8 0c0-3.5-4-10-4-10z" strokeWidth="1.4" opacity="0.6" />
          </svg>
          <span className="font-sans font-bold text-xs sm:text-[13px] md:text-sm tracking-[0.32em] uppercase text-[#161513] leading-none">
            RAIR OIL
          </span>
        </div>
      );
    case 'nazih-cosmetics':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/nazih.png" 
            alt="Nazih Cosmetics" 
            className="h-9 sm:h-10 md:h-11 w-auto max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'macadamia-arabia':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/macadamia.png" 
            alt="Macadamia Arabia" 
            className="h-8 sm:h-9 md:h-10 w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'dr-al-dental':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/dr-al-dental.png" 
            alt="Dr Al Dental Clinic" 
            className="h-8 sm:h-9 md:h-10 w-auto max-w-[170px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'one-zaabeel':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/one-zaabeel.svg" 
            alt="One Za'abeel" 
            className="h-4 sm:h-5 md:h-5.5 w-auto max-w-[180px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'alkemy-salon':
      return (
        <div className="flex items-center justify-center py-2 px-3 group">
          <img 
            src="/logos/alkemy.svg" 
            alt="Alkemy Salon" 
            className="h-7 sm:h-8 md:h-9 w-auto max-w-[180px] object-contain transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
          />
        </div>
      );
    case 'andaliman':
      return (
        <div className="flex flex-col items-center justify-center py-2 px-3 select-none group transition-transform duration-300 group-hover:scale-105">
          <span className="font-script text-3xl sm:text-4xl md:text-[2.85rem] text-[#161513] leading-none">
            Andaliman
          </span>
          <span className="font-sans font-semibold text-[7.5px] sm:text-[8.5px] md:text-[9px] tracking-[0.34em] uppercase text-[#47423A] mt-1">
            RESTAURANT
          </span>
        </div>
      );
    default:
      return (
        <div className="flex items-center justify-center py-2 px-3 select-none group transition-transform duration-300 group-hover:scale-105">
          <span className="font-sans font-bold text-base sm:text-lg tracking-[0.24em] uppercase text-[#161513]">
            {name}
          </span>
        </div>
      );
  }
};

export const WorkedWith: React.FC = () => {
  const { heading, brands } = siteContent.workedWith;

  return (
    <section 
      className="w-full py-14 sm:py-18 md:py-22 border-t border-[#EAE3D2]/80 bg-[#FAF7F2] relative overflow-hidden select-none"
      aria-label="Brands Stephanie Romero has worked with"
    >
      {/* Section Heading - Clean, Bold Sans-Serif */}
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 text-center mb-10 sm:mb-14 md:mb-16">
        <h3 className="font-clean text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] font-extrabold tracking-[0.16em] sm:tracking-[0.2em] text-[#141311] uppercase">
          {heading}
        </h3>
      </div>

      {/* Smooth Continuous Marquee Container with Gradient Fades */}
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Left Fade Gradient Mask */}
        <div 
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/90 to-transparent z-10" 
          aria-hidden="true" 
        />
        
        {/* Right Fade Gradient Mask */}
        <div 
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-l from-[#FAF7F2] via-[#FAF7F2]/90 to-transparent z-10" 
          aria-hidden="true" 
        />

        {/* Continuous Moving Track: Two duplicate sets for seamless 0% to -50% loop */}
        <div className="flex w-max animate-marquee items-center py-2">
          {/* First Complete Set */}
          <div className="flex items-center gap-12 sm:gap-16 md:gap-20 lg:gap-24 shrink-0 px-6 sm:px-8 md:px-12">
            {brands.map((brand) => (
              <div 
                key={`brand-1-${brand.id}`}
                className="shrink-0 flex items-center justify-center min-w-[160px] sm:min-w-[190px] md:min-w-[230px] opacity-85 hover:opacity-100 transition-opacity duration-200"
              >
                {renderBrandLogo(brand.id, brand.name)}
              </div>
            ))}
          </div>

          {/* Second Duplicate Set for 100% Seamless Infinite Looping */}
          <div className="flex items-center gap-12 sm:gap-16 md:gap-20 lg:gap-24 shrink-0 px-6 sm:px-8 md:px-12" aria-hidden="true">
            {brands.map((brand) => (
              <div 
                key={`brand-2-${brand.id}`}
                className="shrink-0 flex items-center justify-center min-w-[160px] sm:min-w-[190px] md:min-w-[230px] opacity-85 hover:opacity-100 transition-opacity duration-200"
              >
                {renderBrandLogo(brand.id, brand.name)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

