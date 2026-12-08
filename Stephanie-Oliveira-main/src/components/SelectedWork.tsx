import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, X, Volume2, VolumeX, ArrowRight } from 'lucide-react';
import siteContent from '../data/siteContent.json';

export interface GalleryImageItem {
  id?: string;
  url: string;
}

export interface WorkItem {
  id: string;
  title: string;
  brand: string;
  category: string;
  hasVideo: boolean;
  image: string;
  videoUrl?: string;
  galleryImages?: (string | GalleryImageItem)[];
  metrics: string;
  deliverable: string;
  description: string;
}

// Normalize galleryImages whether stored as string[] or { id, url }[]
const getGalleryImages = (images?: (string | GalleryImageItem)[]): string[] => {
  if (!images || !Array.isArray(images)) return [];
  return images.map((img) => (typeof img === 'string' ? img : img.url));
};

const getVideoUrl = (item?: WorkItem | null): string | undefined => {
  if (!item) return undefined;
  if (item.videoUrl) return item.videoUrl;
  if (item.image && (item.image.endsWith('.mp4') || item.image.endsWith('.mov') || item.image.includes('/video/upload/'))) {
    return item.image;
  }
  return undefined;
};

// Seamless right-to-left infinite slideshow for card showcasing
const CardSlideshow: React.FC<{ images: string[]; altText?: string }> = ({ images, altText = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const imagesKey = images.join('|');

  useEffect(() => {
    if (!images || images.length < 2) return;

    let resetTimer: NodeJS.Timeout;

    // Seamless loop: pause ~2.55s, slide smoothly for 850ms, then reset instantly and pause again
    const interval = setInterval(() => {
      setIsSliding(true);

      resetTimer = setTimeout(() => {
        setIsSliding(false);
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 850);
    }, 3400);

    return () => {
      clearInterval(interval);
      clearTimeout(resetTimer);
    };
  }, [imagesKey]);

  const currentImg = images[currentIndex % images.length];
  const nextImg = images[(currentIndex + 1) % images.length];

  return (
    <div className="relative w-full h-full overflow-hidden bg-black select-none">
      <div
        className="flex w-full h-full"
        style={{
          transform: isSliding ? 'translateX(-100%)' : 'translateX(0%)',
          transition: isSliding ? 'transform 850ms cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
          willChange: 'transform',
        }}
      >
        {/* Outgoing Image */}
        <div className="w-full h-full flex-shrink-0 relative overflow-hidden">
          <img
            src={currentImg}
            alt={altText}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Incoming Image from the Right */}
        <div className="w-full h-full flex-shrink-0 relative overflow-hidden">
          <img
            src={nextImg}
            alt={altText}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
};

export const SelectedWork: React.FC<{ onOpenContact?: () => void }> = ({ onOpenContact }) => {
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const togglePlay = () => {
    if (modalVideoRef.current) {
      if (isPlaying) {
        modalVideoRef.current.pause();
        setIsPlaying(false);
      } else {
        modalVideoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const portfolioContent = siteContent.portfolio;
  const primaryItems = (portfolioContent.primaryItems || []) as WorkItem[];
  const secondaryItems = (portfolioContent.secondaryItems || []) as WorkItem[];
  const allItems = [...primaryItems, ...secondaryItems];

  // Initially display only 4 cards (single row of 4). When "VIEW ALL" is toggled, reveal all items.
  const displayedItems = showAll ? allItems : allItems.slice(0, 4);

  return (
    <section 
      id="work-section" 
      className="w-full py-16 sm:py-20 md:py-24 bg-[#201B17] text-[#FAF7F2] select-none relative overflow-hidden"
      aria-label="My Portfolio - Explore My Work"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16">
        
        {/* Section Header matching MAKEE.PNG */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 md:mb-14">
          
          {/* Left Title Block */}
          <div>
            <span className="font-clean text-xs sm:text-[13px] font-semibold tracking-[0.22em] text-[#C9BFB0] uppercase block mb-2 sm:mb-3">
              {portfolioContent.badge}
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] font-normal tracking-tight text-[#FAF7F2] leading-tight">
              {portfolioContent.heading}
            </h2>
          </div>

          {/* Center Subtitle Tagline */}
          <div className="hidden lg:block text-center pb-2">
            <p className="font-clean text-sm sm:text-[15px] lg:text-[16px] text-[#FAF7F2] font-semibold tracking-wide">
              {portfolioContent.tagline}
            </p>
          </div>

          {/* Right Action Button ("VIEW ALL →") */}
          {allItems.length > 4 && (
            <div className="flex items-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="group inline-flex items-center gap-2 border border-[#FAF7F2]/35 hover:border-[#FAF7F2] rounded-full px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-[12.5px] font-medium tracking-[0.16em] uppercase text-[#FAF7F2] hover:bg-white/10 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <span>{showAll ? portfolioContent.showLessButtonText : portfolioContent.viewAllButtonText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          )}

        </div>

        {/* Smartphone Mockups Grid - 4 cards in a row */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-6 xl:gap-8">
          {displayedItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative aspect-[9/18.2] sm:aspect-[9/18.5] bg-black rounded-[28px] sm:rounded-[34px] md:rounded-[38px] overflow-hidden cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.45)] border-[2.5px] sm:border-[3px] border-[#D4BFAB]/85 hover:border-[#F2DEC9] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
              role="button"
              tabIndex={0}
              aria-label={`Open project details for ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
            >
              {/* Smartphone Dynamic Island / Camera Notch (matches MAKEE.PNG) */}
              <div 
                className="absolute top-2.5 sm:top-3 left-1/2 -translate-x-1/2 w-12 sm:w-14 md:w-16 h-3 sm:h-3.5 bg-black rounded-full z-20 flex items-center justify-end pr-2 pointer-events-none shadow-xs"
                aria-hidden="true"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#181822]" />
              </div>

              {/* Media Content: Video if videoUrl, Automatic Slideshow if galleryImages, otherwise single image */}
              {getVideoUrl(item) ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                >
                  <source src={getVideoUrl(item)} type={getVideoUrl(item)?.endsWith('.mov') ? 'video/quicktime' : 'video/mp4'} />
                  {getVideoUrl(item)?.endsWith('.mov') && (
                    <source src={getVideoUrl(item)!.replace(/\.mov$/, '.mp4')} type="video/mp4" />
                  )}
                </video>
              ) : getGalleryImages(item.galleryImages).length > 1 ? (
                <CardSlideshow images={getGalleryImages(item.galleryImages)} altText={item.title} />
              ) : (
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading={index < 6 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              )}

              {/* Gentle gradient vignette */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35 group-hover:from-black/15 group-hover:to-black/45 transition-colors duration-300" />

              {/* Circular Play Button Center (Rendered only for video items) */}
              {(item.hasVideo || !!getVideoUrl(item)) && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-full border border-white/50 bg-black/40 backdrop-blur-[3px] flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-black/60 group-hover:border-white">
                    <Play className="w-4.5 h-4.5 sm:w-5 sm:h-5 fill-white text-white translate-x-0.5" />
                  </div>
                </div>
              )}

              {/* Notice: Per instruction, "with no name under each card until you click on the card."
                  The card exterior remains completely clean and text-free, mirroring MAKEE.PNG! */}
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox / Details Modal (Minimal: IMAGE -> TITLE -> REQUEST SIMILAR CONTENT) */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
        >
          <div 
            className="bg-[#FAF7F2] text-[#1E1D1B] w-full max-w-[360px] sm:max-w-[400px] md:max-w-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative border border-[#E9E2D4] animate-in zoom-in-95 duration-200 flex flex-col p-4 sm:p-5 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors focus:outline-none cursor-pointer shadow-md"
              aria-label="Close modal"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* 1. The Portfolio Card / Image */}
            <div className="relative w-full aspect-[9/16] rounded-xl sm:rounded-2xl overflow-hidden bg-[#1A1816] shadow-sm">
              {getVideoUrl(selectedItem) ? (
                <video
                  ref={modalVideoRef}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={getVideoUrl(selectedItem)} type={getVideoUrl(selectedItem)?.endsWith('.mov') ? 'video/quicktime' : 'video/mp4'} />
                  {getVideoUrl(selectedItem)?.endsWith('.mov') && (
                    <source src={getVideoUrl(selectedItem)!.replace(/\.mov$/, '.mp4')} type="video/mp4" />
                  )}
                </video>
              ) : getGalleryImages(selectedItem.galleryImages).length > 1 ? (
                <CardSlideshow images={getGalleryImages(selectedItem.galleryImages)} altText={selectedItem.title} />
              ) : (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Video Playback / Audio Controls if item has video */}
              {(selectedItem.hasVideo || !!getVideoUrl(selectedItem)) && (
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
                  <button 
                    onClick={toggleMute}
                    className="p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                  <button 
                    onClick={togglePlay}
                    className="p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5 text-white" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                  </button>
                </div>
              )}
            </div>

            {/* 2. The Card Title Directly Underneath */}
            <div className="pt-4 pb-3.5 text-left">
              <h3 id="work-modal-title" className="font-editorial text-2xl sm:text-[26px] text-[#141311] leading-tight">
                {selectedItem.title}
              </h3>
            </div>

            {/* 3. The "REQUEST SIMILAR CONTENT" Button Directly Underneath the Title */}
            <button
              onClick={() => {
                setSelectedItem(null);
                if (onOpenContact) {
                  onOpenContact();
                }
              }}
              className="w-full bg-[#1E1D1B] hover:bg-black text-[#FAF7F2] py-3.5 px-6 rounded-full font-clean text-xs sm:text-[13px] font-semibold tracking-widest uppercase transition-all duration-200 text-center cursor-pointer shadow-md hover:scale-[1.01]"
            >
              Request Similar Content
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
