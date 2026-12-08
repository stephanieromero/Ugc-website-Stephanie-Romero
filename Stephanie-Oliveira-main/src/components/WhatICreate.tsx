import React from 'react';
import siteContent from '../data/siteContent.json';

interface WhatICreateProps {
  onSelectService?: (serviceTitle: string) => void;
}

const renderServiceIcon = (id: string) => {
  switch (id) {
    case 'product-ugc':
      return (
        <svg className="w-8 h-10 sm:w-9 sm:h-11 text-[#1D1B18]" viewBox="0 0 28 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="24" height="36" rx="5" />
          <line x1="11" y1="6" x2="17" y2="6" strokeWidth="1.8" />
          <circle cx="14" cy="33" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'lifestyle-beauty':
      return (
        <svg className="w-9 h-10 sm:w-10 sm:h-11 text-[#1D1B18]" viewBox="0 0 36 34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 31s-13-8-13-18a8.5 8.5 0 0 1 13-7.2A8.5 8.5 0 0 1 31 13c0 10-13 18-13 18z" />
        </svg>
      );
    case 'food-hospitality':
      return (
        <svg className="w-8 h-10 sm:w-9 sm:h-11 text-[#1D1B18]" viewBox="0 0 32 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 3v10c0 2 1.5 3 3 3v20" />
          <path d="M13 3v10c0 2-1.5 3-3 3" />
          <line x1="10" y1="3" x2="10" y2="13" />
          <path d="M22 36V18c0-8 3-14 3-14s3 6 3 14v18h-6z" />
        </svg>
      );
    case 'short-form-video':
      return (
        <svg className="w-10 h-10 sm:w-11 sm:h-11 text-[#1D1B18]" viewBox="0 0 40 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="11" width="32" height="22" rx="2" />
          <path d="M4 11l30-6" />
          <path d="M9 10l3-5M18 8l3-5M27 6l3-5" />
          <path d="M17 18l8 4-8 4v-8z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'photography':
    default:
      return (
        <svg className="w-10 h-9 sm:w-11 sm:h-10 text-[#1D1B18]" viewBox="0 0 38 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="34" height="23" rx="4" />
          <circle cx="19" cy="18" r="6" />
          <path d="M12 7V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
          <circle cx="29" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
  }
};

export const WhatICreate: React.FC<WhatICreateProps> = ({ onSelectService }) => {
  const { heading, items } = siteContent.services;

  return (
    <section 
      id="services-section" 
      className="w-full py-16 sm:py-20 md:py-24 border-t border-[#EAE3D2]/80 bg-[#FAF7F2] select-none"
      aria-label="What I Create - UGC Creator Services"
    >
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Heading - Clean, Bold Sans-Serif */}
        <div className="text-center mb-14 sm:mb-16 md:mb-20">
          <h3 className="font-clean text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] font-extrabold tracking-[0.16em] sm:tracking-[0.2em] text-[#141311] uppercase">
            {heading}
          </h3>
        </div>

        {/* Desktop 5-Column Grid with Sleek Vertical Dividers */}
        <div className="hidden lg:grid lg:grid-cols-5 items-stretch">
          {items.map((item, index) => (
            <div 
              key={item.id}
              onClick={() => onSelectService?.(item.title)}
              className="group relative flex flex-col items-center text-center px-6 xl:px-8 py-2 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectService?.(item.title);
                }
              }}
            >
              {/* Vertical divider line (except on the first item) */}
              {index > 0 && (
                <div 
                  className="absolute left-0 top-2 bottom-2 w-[1px] bg-[#E3DBD0] pointer-events-none" 
                  aria-hidden="true" 
                />
              )}

              {/* Icon Container */}
              <div className="h-14 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                {renderServiceIcon(item.id)}
              </div>

              {/* Title */}
              <h4 className="font-clean text-xs xl:text-[13px] font-semibold tracking-[0.22em] text-[#1D1B18] uppercase mb-2.5">
                {item.title}
              </h4>

              {/* Description */}
              <p className="font-clean text-[13.5px] xl:text-[14.5px] text-[#24201A] font-semibold leading-[1.55] max-w-[210px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tablet & Mobile Layout: Responsive Grid with Clean Subtle Borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:hidden gap-8 sm:gap-10">
          {items.map((item, index) => (
            <div
              key={item.id}
              onClick={() => onSelectService?.(item.title)}
              className={`flex flex-col items-center text-center p-6 rounded-xl bg-[#F4EFE6]/50 border border-[#E7DFD2] sm:bg-transparent sm:border-0 sm:p-4 ${
                index === 4 ? 'sm:col-span-2 md:col-span-1' : ''
              }`}
              role="button"
              tabIndex={0}
            >
              {/* Icon */}
              <div className="h-12 flex items-center justify-center mb-4">
                {renderServiceIcon(item.id)}
              </div>

              {/* Title */}
              <h4 className="font-clean text-xs font-semibold tracking-[0.22em] text-[#1D1B18] uppercase mb-2">
                {item.title}
              </h4>

              {/* Description */}
              <p className="font-clean text-xs sm:text-[13px] text-[#24201A] font-semibold leading-relaxed max-w-[220px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

