import React, { useState } from 'react';
import { ArrowRight, Mail, Instagram, Check } from 'lucide-react';
import siteContent from '../data/siteContent.json';

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenDesignerModal?: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenContact, onOpenDesignerModal }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { contactEmail, instagramUrl, tiktokUrl } = siteContent.site;
  const { tagline, ctaButtonText, signature, subtitle } = siteContent.footer;

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="contact-footer"
      className="w-full bg-[#1F1D1B] text-[#FAF7F2] py-14 sm:py-16 md:py-20 relative select-none border-t border-[#312E2A]"
      aria-label="Site Footer and Contact"
    >
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-8">
          
          {/* Left: Social Icons */}
          <div className="w-full md:w-1/4 flex items-center justify-center md:justify-start gap-5 sm:gap-6">
            {/* Instagram */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[#E8E1D3] hover:text-white hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label={`${signature} Instagram (@steteromero)`}
            >
              <Instagram className="w-6 h-6 sm:w-[1.65rem] sm:h-[1.65rem] stroke-[1.8]" />
            </a>

            {/* TikTok */}
            <a
              href={tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[#E8E1D3] hover:text-white hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label={`${signature} TikTok (@_steromero)`}
            >
              <svg 
                className="w-5.5 h-5.5 sm:w-[1.5rem] sm:h-[1.5rem] fill-current" 
                viewBox="0 0 24 24" 
                aria-hidden="true"
              >
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>

            {/* Email / Mail Envelope */}
            <div className="relative">
              <button
                onClick={handleCopyEmail}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[#E8E1D3] hover:text-white hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-6 h-6 sm:w-[1.65rem] sm:h-[1.65rem] text-emerald-400 stroke-[2]" /> : <Mail className="w-6 h-6 sm:w-[1.65rem] sm:h-[1.65rem] stroke-[1.8]" />}
              </button>

              {/* Copied Email Toast Tooltip */}
              {copiedEmail && (
                <div 
                  className="absolute -top-11 left-1/2 -translate-x-1/2 bg-[#2D2A26] border border-[#443F37] text-white text-[11px] font-clean px-2.5 py-1 rounded-md shadow-lg whitespace-nowrap animate-in fade-in duration-150"
                  role="status"
                >
                  Email copied!
                </div>
              )}
            </div>
          </div>

          {/* Center: "Let's create something amazing." & "GET IN TOUCH →" Button */}
          <div className="w-full md:w-2/4 flex flex-col items-center justify-center text-center">
            <h3 className="font-editorial italic text-2xl sm:text-3xl lg:text-[2.1rem] text-[#FAF7F2] font-medium tracking-wide mb-5 sm:mb-6">
              {tagline}
            </h3>

            <button
              onClick={onOpenContact}
              className="group bg-[#FAF7F2] hover:bg-white text-[#1F1D1B] px-8 sm:px-9 py-3 sm:py-3.5 rounded-full font-clean text-xs font-bold tracking-[0.22em] uppercase inline-flex items-center gap-3 shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{ctaButtonText}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right: Signature & UGC CREATOR Label */}
          <div className="w-full md:w-1/4 flex flex-col items-center md:items-end justify-center text-center md:text-right">
            <button
              onClick={scrollToTop}
              className="group flex flex-col items-center md:items-end cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-lg p-1"
              title="Back to top"
            >
              <span className="font-script text-3xl sm:text-4xl lg:text-[2.6rem] text-[#FAF7F2] tracking-wide leading-none transition-transform duration-300 group-hover:scale-[1.02]">
                {signature}
              </span>
              <span className="font-clean text-[9.5px] sm:text-[10.5px] md:text-[11px] font-bold tracking-[0.32em] uppercase text-[#E0D9CC] mt-1.5">
                {subtitle}
              </span>
            </button>
          </div>

        </div>
        
        {/* Designer Credit */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-white/10 flex items-center justify-center text-center">
          <p className="font-clean text-[11px] sm:text-xs text-[#B8AF9F] tracking-wider">
            Designed by{' '}
            <button
              type="button"
              onClick={onOpenDesignerModal}
              className="text-[#FAF7F2] hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-all cursor-pointer font-medium focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded px-0.5"
            >
              Malik
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
};

