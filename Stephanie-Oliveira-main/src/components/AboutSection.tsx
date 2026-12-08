import React from 'react';
import siteContent from '../data/siteContent.json';

export const AboutSection: React.FC = () => {
  const { badge, heading, portraitImage, portraitAlt, bio, stats } = siteContent.about;

  return (
    <section 
      id="about-section" 
      className="w-full py-16 sm:py-20 md:py-24 border-t border-[#EAE3D2]/80 bg-[#FAF7F2] select-none"
      aria-label={`${badge} - ${heading}`}
    >
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-10 sm:gap-12 lg:gap-14 xl:gap-16">
          
          {/* Left Column: Large Tall Portrait Image */}
          <div className="w-full sm:max-w-lg lg:max-w-none lg:w-[42%] xl:w-[40%] flex-shrink-0">
            <div className="relative w-full aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] xl:aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden shadow-md bg-[#E8E1D3]">
              <img
                src={portraitImage}
                alt={portraitAlt}
                className="w-full h-full object-cover object-top sm:object-center transition-transform duration-700 ease-out hover:scale-102"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Middle Column: Bio Narrative */}
          <div className="w-full lg:w-[38%] xl:w-[40%] flex flex-col justify-center text-left">
            <div className="mb-3.5 sm:mb-4 lg:mb-5">
              <span className="font-clean text-sm sm:text-[15px] lg:text-base font-bold tracking-[0.28em] sm:tracking-[0.32em] uppercase text-[#2B2721] block">
                {badge}
              </span>
            </div>

            <h3 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem] 2xl:text-[4.75rem] font-normal tracking-[0.03em] text-[#141311] uppercase leading-[1.05] sm:leading-[1.02] mb-6 sm:mb-7 lg:mb-8">
              {heading}
            </h3>

            <p className="font-clean text-[16px] sm:text-[17.5px] lg:text-[19px] xl:text-[20.5px] text-[#221F1A] font-semibold leading-[1.75] sm:leading-[1.8]">
              {bio}
            </p>
          </div>

          {/* Right Column: Key Stats with Sleek Vertical Divider */}
          <div className="w-full lg:w-[22%] xl:w-[22%] flex lg:border-l lg:border-[#E2DAD0] lg:pl-10 xl:pl-12 items-center border-t border-[#E2DAD0]/70 pt-6 mt-2 lg:border-t-0 lg:pt-0 lg:mt-0">
            <div className="w-full grid grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-6 lg:gap-8 py-2">
              {stats.map((stat) => {
                const isLongWord = stat.value.length > 4;
                return (
                  <div key={stat.id} className="flex flex-col min-w-0">
                    <span 
                      className={`font-clean font-extrabold text-[#11100E] leading-none mb-1.5 sm:mb-2 ${
                        isLongWord 
                          ? 'text-xl sm:text-2xl lg:text-3xl xl:text-4xl tracking-tight' 
                          : 'text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-tight'
                      }`}
                    >
                      {stat.value}
                    </span>
                    <span className="font-clean text-xs sm:text-[13px] lg:text-[14px] font-bold tracking-wider sm:tracking-widest uppercase text-[#2B2721] leading-snug">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

