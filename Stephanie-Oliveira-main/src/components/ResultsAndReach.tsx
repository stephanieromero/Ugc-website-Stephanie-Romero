import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import siteContent from '../data/siteContent.json';

interface ScreenshotItem {
  id: string;
  type: 'instagram-reel' | 'tiktok' | 'instagram-post' | 'screenshot';
  image: string;
  avatar: string;
  username: string;
  likes: string;
  comments: string;
  shares?: string;
  caption?: string;
  overlayText?: string;
}

export const ResultsAndReach: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  const stephanieAvatar = 'https://res.cloudinary.com/r2yfrcqs/image/upload/v1790862894/IMG_9296.JPG.jpg';
  const backgroundPortrait = 'https://res.cloudinary.com/r2yfrcqs/image/upload/v1790862894/IMG_9295.JPG.jpg';

  const screenshots: ScreenshotItem[] = [
    // 1. Performance Screenshot (Uploaded)
    {
      id: 'screen-1',
      type: 'screenshot',
      image: 'https://res.cloudinary.com/r2yfrcqs/image/upload/v1791032711/WhatsApp_Image_2026-10-03_at_5.05.56_AM.jpg',
      avatar: stephanieAvatar,
      username: 'steteromero',
      likes: '12.4K',
      comments: '342',
      shares: '1.2K',
      overlayText: 'Morning skincare routine ✨',
    },
    // 2. Performance Screenshot (Uploaded)
    {
      id: 'screen-2',
      type: 'screenshot',
      image: 'https://res.cloudinary.com/r2yfrcqs/image/upload/v1791035829/WhatsApp_Image_2026-10-03_at_12.54.58_PM.jpg',
      avatar: stephanieAvatar,
      username: 'steteromero',
      likes: '98.7K',
      comments: '1.4K',
      shares: '3.2K',
      caption: 'This really works... must have! 💕',
    },
    // 3. Performance Screenshot (Uploaded)
    {
      id: 'screen-3',
      type: 'screenshot',
      image: 'https://res.cloudinary.com/r2yfrcqs/image/upload/v1791035828/WhatsApp_Image_2026-10-03_at_12.52.26_PM.jpg',
      avatar: stephanieAvatar,
      username: 'steteromero',
      likes: '8,942',
      comments: '215',
      caption: 'Good vibes, healthy choices ✨',
    },
    // 4. Performance Screenshot (Uploaded)
    {
      id: 'screen-4',
      type: 'screenshot',
      image: 'https://res.cloudinary.com/r2yfrcqs/image/upload/v1791032691/IMG_6313.jpg',
      avatar: stephanieAvatar,
      username: 'steteromero',
      likes: '84.2K',
      comments: '2.1K',
      shares: '4.5K',
      caption: 'Mauritius sun, salty air and healthy hair 🌴✨',
    },
    // 5. Performance Screenshot (Uploaded)
    {
      id: 'screen-5',
      type: 'screenshot',
      image: 'https://res.cloudinary.com/r2yfrcqs/image/upload/v1791032671/IMG_4304.jpg',
      avatar: stephanieAvatar,
      username: 'steteromero',
      likes: '24.8K',
      comments: '890',
      shares: '3.1K',
      overlayText: 'High-shine glaze lip routine 💄✨',
    },
    // 6. Performance Screenshot (Uploaded)
    {
      id: 'screen-6',
      type: 'screenshot',
      image: 'https://res.cloudinary.com/r2yfrcqs/image/upload/v1791032671/IMG_6161.jpg',
      avatar: stephanieAvatar,
      username: 'steteromero',
      likes: '11,430',
      comments: '430',
      caption: 'Movement, hydration and good energy ☀️🏃‍♀️',
    },
  ];

  // Desktop shows 3 cards at once; max start index is length - 3
  const maxDesktopIndex = Math.max(0, screenshots.length - 3);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxDesktopIndex : prev - 1));
    if (mobileScrollRef.current) {
      mobileScrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxDesktopIndex ? 0 : prev + 1));
    if (mobileScrollRef.current) {
      mobileScrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const handleDotClick = (index: number) => {
    const target = Math.min(index, maxDesktopIndex);
    setCurrentIndex(target);
    if (mobileScrollRef.current) {
      const cardWidth = 320;
      mobileScrollRef.current.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="results-and-reach-section" 
      className="w-full py-16 sm:py-20 md:py-24 border-t border-[#EAE3D2]/80 bg-[#FAF7F2] relative overflow-hidden select-none"
      aria-label="Results & Reach - Performance Screenshots"
    >
      {/* Editorial Naturally Blended Background Portrait on the Right */}
      <div 
        className="absolute top-0 sm:top-2 lg:top-3 xl:top-4 right-[-6%] xs:right-[-2%] sm:right-1 lg:right-4 xl:right-10 2xl:right-16 h-[66%] xs:h-[72%] sm:h-[82%] md:h-[88%] lg:h-[92%] xl:h-[96%] max-h-[900px] aspect-[3808/5712] pointer-events-none select-none overflow-hidden z-0"
        aria-hidden="true"
        style={{
          maskImage: 'radial-gradient(ellipse 95% 92% at 65% 40%, black 62%, rgba(0,0,0,0.85) 78%, transparent 98%)',
          WebkitMaskImage: 'radial-gradient(ellipse 95% 92% at 65% 40%, black 62%, rgba(0,0,0,0.85) 78%, transparent 98%)',
        }}
      >
        <img 
          src={backgroundPortrait} 
          alt="" 
          className="w-full h-full object-contain object-top sm:object-right-top pointer-events-none select-none opacity-65 xs:opacity-75 sm:opacity-85 lg:opacity-92 mix-blend-multiply transition-opacity duration-500" 
          loading="eager"
        />
        {/* Soft edge feathering gradients into the section canvas */}
        <div className="absolute inset-y-0 left-0 w-32 sm:w-48 lg:w-64 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/50 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/40 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-14 sm:h-18 bg-gradient-to-b from-[#FAF7F2] to-transparent pointer-events-none" />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-10 sm:mb-12 md:mb-14">
          <span className="font-clean text-xs sm:text-sm md:text-[15px] font-bold tracking-[0.24em] uppercase text-[#2B2721] inline-flex items-center px-4 sm:px-5 py-1.5 sm:py-2 rounded-full border border-[#C4B7A2] bg-white/80 backdrop-blur-sm shadow-xs mb-4 sm:mb-5">
            RESULTS & REACH
          </span>
          <h2 
            className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal tracking-tight text-[#141311] leading-[1.08] sm:leading-[1.04]"
          >
            Real Performance.<br className="hidden sm:inline" /> Real Audience. Real Content.
          </h2>
          <div className="mt-4 sm:mt-5 max-w-2xl">
            <p className="font-clean text-base sm:text-lg md:text-[19px] text-[#181512] font-semibold leading-relaxed inline-block bg-[#FAF7F2]/95 sm:bg-[#FAF7F2]/90 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none px-3.5 py-2 sm:px-4 sm:py-2.5 lg:px-0 lg:py-0 -ml-1 sm:-ml-1.5 lg:ml-0 rounded-2xl lg:rounded-none border border-[#ECE5D8] lg:border-transparent shadow-[0_2px_12px_rgba(0,0,0,0.03)] lg:shadow-none">
              Selected performance insights from Stephanie&apos;s content across social platforms.
            </p>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          
          {/* Circular Left Arrow Button */}
          <button 
            onClick={handlePrev}
            aria-label="Previous screenshots"
            className="absolute -left-3 sm:-left-5 lg:-left-6 top-[52%] -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white shadow-md border border-[#EAE3D2] flex items-center justify-center text-[#1E1D1B] hover:bg-[#F5EFE6] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
          </button>

          {/* Circular Right Arrow Button */}
          <button 
            onClick={handleNext}
            aria-label="Next screenshots"
            className="absolute -right-3 sm:-right-5 lg:-right-6 top-[52%] -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white shadow-md border border-[#EAE3D2] flex items-center justify-center text-[#1E1D1B] hover:bg-[#F5EFE6] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.2]" />
          </button>

          {/* Desktop 3-Card Carousel Track */}
          <div className="hidden md:block overflow-hidden rounded-3xl">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
            >
              {screenshots.map((item) => (
                <div 
                  key={item.id} 
                  className="w-1/3 flex-shrink-0 px-3 lg:px-4"
                >
                  <ScreenshotCard item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Swipeable Horizontal Track */}
          <div 
            ref={mobileScrollRef}
            className="flex md:hidden overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 sm:gap-6 px-1 pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {screenshots.map((item) => (
              <div 
                key={`mobile-${item.id}`} 
                className="w-[84vw] max-w-[340px] flex-shrink-0 snap-center"
              >
                <ScreenshotCard item={item} />
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
            {screenshots.map((_, idx) => {
              const isActive = idx === currentIndex || (idx > maxDesktopIndex && currentIndex === maxDesktopIndex);
              return (
                <button
                  key={`dot-${idx}`}
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`transition-all ${
                    isActive 
                      ? 'w-2.5 h-2.5 rounded-full bg-[#181715]' 
                      : 'w-2 h-2 rounded-full bg-[#D1C7B7] hover:bg-[#A89E8E]'
                  }`}
                />
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

// Clean, unclickable screenshot card adhering strictly to the reference design
const ScreenshotCard: React.FC<{ item: ScreenshotItem }> = ({ item }) => {
  // Verified Blue Badge SVG
  const VerifiedBadge = () => (
    <svg className="w-3.5 h-3.5 text-[#0095F6] flex-shrink-0 fill-current" viewBox="0 0 24 24">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.8 14.2l-3.4-3.4 1.4-1.4 2 2 5.4-5.4 1.4 1.4-6.8 6.8z" />
    </svg>
  );

  if (item.type === 'screenshot') {
    return (
      <div className="w-full bg-white rounded-3xl overflow-hidden shadow-lg border border-[#ECE5D8]/80 flex items-center justify-center aspect-[9/16] relative">
        <img 
          src={item.image} 
          alt={`${item.username} performance screenshot`}
          className="w-full h-full object-contain object-center transition-all duration-300"
          loading="lazy"
        />
      </div>
    );
  }

  if (item.type === 'tiktok') {
    return (
      <div className="w-full bg-[#1A1817] rounded-3xl overflow-hidden shadow-lg border border-[#ECE5D8]/60 flex flex-col aspect-[9/16] relative text-white">
        {/* Full Bleed Video Frame */}
        <img 
          src={item.image} 
          alt={`${item.username} TikTok post`}
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="lazy"
        />
        {/* Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/50 pointer-events-none" />

        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between px-4 py-3.5 text-white/95">
          <a
            href={siteContent.site.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-sans font-bold text-sm tracking-tight drop-shadow-xs hover:opacity-85 transition-opacity cursor-pointer group"
            aria-label="Visit Stephanie Romero on TikTok (opens in new tab)"
          >
            <span>♪</span>
            <span className="group-hover:underline">TikTok</span>
          </a>
          <MoreHorizontal className="w-4 h-4 text-white/80" />
        </div>

        {/* Right Vertical Action Stack */}
        <div className="absolute right-3.5 bottom-16 z-10 flex flex-col items-center gap-3.5 text-white">
          {/* Avatar with red plus */}
          <div className="relative mb-1">
            <img 
              src={item.avatar} 
              alt={item.username} 
              className="w-9 h-9 rounded-full border border-white object-cover" 
            />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-[#FE2C55] rounded-full flex items-center justify-center text-[10px] font-bold">
              +
            </div>
          </div>

          {/* Likes */}
          <div className="flex flex-col items-center">
            <Heart className="w-6 h-6 fill-white text-white drop-shadow-xs" />
            <span className="text-[11px] font-semibold mt-0.5 drop-shadow-xs">{item.likes}</span>
          </div>

          {/* Comments */}
          <div className="flex flex-col items-center">
            <MessageCircle className="w-6 h-6 fill-white text-white drop-shadow-xs" />
            <span className="text-[11px] font-semibold mt-0.5 drop-shadow-xs">{item.comments}</span>
          </div>

          {/* Shares */}
          {item.shares && (
            <div className="flex flex-col items-center">
              <Send className="w-5 h-5 fill-white text-white drop-shadow-xs -rotate-12" />
              <span className="text-[11px] font-semibold mt-0.5 drop-shadow-xs">{item.shares}</span>
            </div>
          )}
        </div>

        {/* Bottom Overlay Text */}
        <div className="absolute left-4 bottom-4 right-16 z-10 text-left text-white drop-shadow-xs">
          <a
            href={siteContent.site.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-xs sm:text-[13px] mb-1 hover:underline cursor-pointer group"
            aria-label="Visit @_steromero on TikTok (opens in new tab)"
          >
            <span>@_steromero</span>
            <VerifiedBadge />
          </a>
          {item.caption && (
            <p className="text-xs text-white/95 leading-snug line-clamp-2">
              {item.caption}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (item.type === 'instagram-reel') {
    return (
      <div className="w-full bg-[#1E1C1A] rounded-3xl overflow-hidden shadow-lg border border-[#ECE5D8]/60 flex flex-col aspect-[9/16] relative text-white">
        {/* Full Bleed Image Frame */}
        <img 
          src={item.image} 
          alt={`${item.username} Instagram reel`}
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="lazy"
        />
        {/* Subtle Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/45 pointer-events-none" />

        {/* Top Header: Instagram profile bar */}
        <div className="relative z-10 flex items-center justify-between px-4 py-3 bg-white/90 backdrop-blur-xs text-[#1E1D1B] border-b border-black/5">
          <a
            href={siteContent.site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-85 transition-opacity cursor-pointer group"
            aria-label={`Visit @${item.username} on Instagram (opens in new tab)`}
          >
            <img 
              src={item.avatar} 
              alt={item.username} 
              className="w-6 h-6 rounded-full object-cover border border-black/10" 
            />
            <span className="font-semibold text-xs text-gray-950 group-hover:underline">@{item.username}</span>
            <VerifiedBadge />
          </a>
          <MoreHorizontal className="w-4 h-4 text-gray-700" />
        </div>

        {/* Right Vertical Overlay */}
        <div className="absolute right-3.5 bottom-12 z-10 flex flex-col items-center gap-3.5 text-white">
          <div className="flex flex-col items-center">
            <Heart className="w-6 h-6 fill-white text-white drop-shadow-md" />
            <span className="text-[11px] font-semibold mt-0.5 drop-shadow-md">{item.likes}</span>
          </div>

          <div className="flex flex-col items-center">
            <MessageCircle className="w-6 h-6 fill-white text-white drop-shadow-md" />
            <span className="text-[11px] font-semibold mt-0.5 drop-shadow-md">{item.comments}</span>
          </div>

          {item.shares && (
            <div className="flex flex-col items-center">
              <Send className="w-5 h-5 fill-white text-white drop-shadow-md -rotate-12" />
              <span className="text-[11px] font-semibold mt-0.5 drop-shadow-md">{item.shares}</span>
            </div>
          )}
        </div>

        {/* Bottom Left Overlay Text */}
        {item.overlayText && (
          <div className="absolute left-4 bottom-4 z-10 text-left">
            <span className="inline-block bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md text-xs font-medium text-white drop-shadow-xs">
              {item.overlayText}
            </span>
          </div>
        )}
      </div>
    );
  }

  // Default: Instagram Feed Post (Card 3 in reference)
  return (
    <div className="w-full bg-white rounded-3xl overflow-hidden shadow-lg border border-[#ECE5D8]/80 flex flex-col aspect-[9/16] relative text-[#1E1D1B]">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white text-[#1E1D1B] border-b border-gray-100 flex-shrink-0">
        <a
          href={siteContent.site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:opacity-85 transition-opacity cursor-pointer group"
          aria-label={`Visit @${item.username} on Instagram (opens in new tab)`}
        >
          <img 
            src={item.avatar} 
            alt={item.username} 
            className="w-6 h-6 rounded-full object-cover border border-black/10" 
          />
          <span className="font-semibold text-xs text-gray-950 group-hover:underline">@{item.username}</span>
          <VerifiedBadge />
        </a>
        <MoreHorizontal className="w-4 h-4 text-gray-700" />
      </div>

      {/* Main Post Image */}
      <div className="relative flex-1 overflow-hidden bg-stone-100">
        <img 
          src={item.image} 
          alt={`${item.username} post`}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>

      {/* Bottom Instagram Action Bar & Caption */}
      <div className="px-4 py-3 bg-white flex-shrink-0 text-left">
        {/* Actions Row */}
        <div className="flex items-center justify-between mb-2 text-[#1E1D1B]">
          <div className="flex items-center gap-3.5">
            <Heart className="w-5 h-5 stroke-[2] text-rose-600 fill-rose-600" />
            <MessageCircle className="w-5 h-5 stroke-[2] text-[#1E1D1B]" />
            <Send className="w-5 h-5 stroke-[2] text-[#1E1D1B] -rotate-12" />
          </div>
          <Bookmark className="w-5 h-5 stroke-[2] text-[#1E1D1B]" />
        </div>

        {/* Likes Count */}
        <div className="flex items-center gap-1.5 text-xs text-gray-900 font-semibold mb-1">
          <div className="flex -space-x-1">
            <span className="w-3.5 h-3.5 rounded-full bg-amber-700/60 border border-white" />
            <span className="w-3.5 h-3.5 rounded-full bg-stone-700/60 border border-white" />
          </div>
          <span>Liked by {item.likes} others</span>
        </div>

        {/* Caption */}
        {item.caption && (
          <p className="text-xs text-gray-800 line-clamp-1">
            {item.caption}
          </p>
        )}
      </div>
    </div>
  );
};
