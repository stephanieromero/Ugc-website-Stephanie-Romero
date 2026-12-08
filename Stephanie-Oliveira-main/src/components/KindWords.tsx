import React from 'react';
import siteContent from '../data/siteContent.json';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role?: string;
  rating?: number;
}

export const KindWords: React.FC = () => {
  const { heading, items: testimonials } = siteContent.testimonials;

  // Render a group of cards; two identical groups create a mathematically seamless infinite loop
  const renderCardGroup = (groupKey: string) => (
    <div key={groupKey} className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6">
      {testimonials.map((item, idx) => (
        <article
          key={`${groupKey}-${item.id || idx}`}
          className="w-[290px] xs:w-[320px] sm:w-[370px] md:w-[410px] lg:w-[440px] shrink-0 bg-[#FAF7F2] rounded-2xl sm:rounded-3xl border border-[#E8E1D3] p-6 sm:p-7 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:border-[#D8CFBF] transition-all duration-300 flex flex-col justify-between text-left select-text"
        >
          {/* Top: Elegant Editorial Quote Mark & Text */}
          <div>
            <div 
              className="text-2xl sm:text-3xl text-[#968E80] font-serif leading-none mb-3 sm:mb-4 select-none"
              aria-hidden="true"
            >
              “
            </div>
            <p className="font-clean text-[13.5px] sm:text-[14.5px] md:text-[15.5px] text-[#14120F] font-semibold leading-[1.65] sm:leading-[1.7]">
              {item.quote}
            </p>
          </div>

          {/* Bottom: Client Name & Attribution */}
          <div className="pt-5 sm:pt-6 mt-4 border-t border-[#EDE5D8]/80 flex flex-col">
            <span className="font-clean text-xs sm:text-[13px] font-bold tracking-[0.2em] sm:tracking-[0.24em] text-[#1E1D1B] uppercase">
              {item.author}
            </span>
            {item.role && (
              <span className="font-clean text-[11px] sm:text-xs text-[#4D463B] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase mt-1">
                {item.role}
              </span>
            )}
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <section 
      id="reviews-section"
      className="w-full py-16 sm:py-20 md:py-24 border-t border-[#EAE3D2]/80 bg-[#FAF7F2] relative overflow-hidden select-none"
      aria-label="Client testimonials and kind words"
    >
      {/* Editorial Background Portrait on the Left (Spanning upper-left down through lower-left) */}
      <div 
        className="pointer-events-none select-none absolute top-0 bottom-0 left-0 h-full w-[300px] xs:w-[360px] sm:w-[460px] md:w-[540px] lg:w-[640px] xl:w-[720px] 2xl:w-[800px] max-w-[55vw] overflow-hidden z-0"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to right, black 40%, rgba(0,0,0,0.85) 65%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, black 40%, rgba(0,0,0,0.85) 65%, transparent 100%)',
        }}
      >
        <img 
          src="https://res.cloudinary.com/r2yfrcqs/image/upload/v1791135863/kind.jpg"
          alt="" 
          className="w-full h-full object-cover object-top sm:object-left-top pointer-events-none select-none opacity-45 sm:opacity-55 lg:opacity-65 mix-blend-multiply transition-opacity duration-500" 
          loading="eager"
        />
        {/* Soft edge feathering gradients to dissolve into warm canvas */}
        <div className="absolute inset-y-0 right-0 w-28 sm:w-44 lg:w-60 bg-gradient-to-r from-transparent via-[#FAF7F2]/50 to-[#FAF7F2] pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-10 sm:h-14 bg-gradient-to-b from-[#FAF7F2] to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-10 sm:h-14 bg-gradient-to-t from-[#FAF7F2] to-transparent pointer-events-none" />
      </div>

      <div className="w-full relative z-10">
        
        {/* Section Heading - Clean, Bold Sans-Serif */}
        <div className="text-center mb-10 sm:mb-12 md:mb-14 px-4 sm:px-8">
          <h3 className="font-clean text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] font-extrabold tracking-[0.16em] sm:tracking-[0.2em] text-[#141311] uppercase">
            {heading}
          </h3>
        </div>

        {/* Carousel Outer Track with Subtle Edge Fade Gradients */}
        <div className="relative w-full overflow-hidden">
          {/* Subtle Left & Right Fade Masks for smooth entrance & exit */}
          <div 
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-20 md:w-32 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent z-20"
            aria-hidden="true"
          />
          <div 
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-20 md:w-32 bg-gradient-to-l from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent z-20"
            aria-hidden="true"
          />

          {/* Continuously Sliding Horizontal Marquee Track */}
          <div 
            className="animate-testimonials-marquee py-2"
            aria-label="Continuously scrolling client testimonials"
          >
            {renderCardGroup('group-1')}
            {renderCardGroup('group-2')}
          </div>
        </div>

      </div>
    </section>
  );
};
