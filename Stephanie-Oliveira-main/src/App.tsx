import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X, Mail, Check, Instagram, Sparkles, Film, Award, Send, Loader2, AlertCircle, Copy, ExternalLink } from 'lucide-react';
import siteContent from './data/siteContent.json';
import { WorkedWith } from './components/WorkedWith';
import { SelectedWork } from './components/SelectedWork';
import { ResultsAndReach } from './components/ResultsAndReach';
import { WhatICreate } from './components/WhatICreate';
import { AboutSection } from './components/AboutSection';
import { KindWords } from './components/KindWords';
import { FooterSection } from './components/FooterSection';

type ActiveModal = 'contact' | 'work' | 'about' | 'services' | 'designer' | null;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [designerEmailCopied, setDesignerEmailCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    email: '',
    deliverable: 'Organic TikTok / Reel Video',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmittedData, setLastSubmittedData] = useState<{
    name: string;
    email: string;
    brand: string;
    deliverable: string;
  } | null>(null);

  const { site, hero, modals } = siteContent;

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when modal or mobile menu is open
  useEffect(() => {
    if (activeModal || mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeModal, mobileMenuOpen]);

  const scrollToSection = (targetId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(site.contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyDesignerEmail = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    navigator.clipboard.writeText('mustaphaomalik@gmail.com');
    setDesignerEmailCopied(true);
    setTimeout(() => setDesignerEmailCopied(false), 2500);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Validation
    if (!formData.name.trim()) {
      setSubmitError('Please enter your name.');
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setSubmitError('Please enter a valid work email address.');
      return;
    }
    if (!formData.message.trim()) {
      setSubmitError('Please enter your project brief and timeline.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        brand: formData.brand.trim() || 'N/A',
        email: formData.email.trim(),
        deliverable: formData.deliverable,
        message: formData.message.trim(),
        _subject: `New Inquiry & Collaboration: ${formData.name.trim()}${formData.brand.trim() ? ` (${formData.brand.trim()})` : ''}`,
        _replyto: formData.email.trim(),
        _template: 'table',
        _captcha: 'false',
      };

      const response = await fetch('https://formsubmit.co/ajax/stete.vlog@hotmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      // FormSubmit returns success: "true" when activated, or activation notice on initial submission
      if (response.ok || data.success === 'true' || (data.message && data.message.toLowerCase().includes('activation'))) {
        setLastSubmittedData({
          name: formData.name.trim(),
          email: formData.email.trim(),
          brand: formData.brand.trim(),
          deliverable: formData.deliverable,
        });
        setFormSubmitted(true);
        setFormData({
          name: '',
          brand: '',
          email: '',
          deliverable: 'Organic TikTok / Reel Video',
          message: '',
        });
      } else {
        throw new Error(data.message || 'Submission could not be completed. Please try again.');
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#1E1D1B] flex flex-col justify-between selection:bg-[#E4DCCE] selection:text-[#181715] font-clean relative overflow-x-hidden">
      {/* Top Header / Navigation */}
      <header className="w-full z-40 px-6 sm:px-10 md:px-14 lg:px-20 pt-6 sm:pt-8 md:pt-10 pb-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          {/* Brand Logo: Signature + Subtitle */}
          <div 
            onClick={() => setActiveModal(null)}
            className="group cursor-pointer select-none flex flex-col items-start"
            role="button"
            tabIndex={0}
            aria-label={`${site.brandName} - ${site.brandTitle} Home`}
          >
            <h1 className="font-script text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[#191816] tracking-wide leading-none transition-transform duration-300 group-hover:scale-[1.01]">
              {site.brandName}
            </h1>
            <span className="text-[10px] sm:text-[11px] md:text-xs font-bold tracking-[0.28em] sm:tracking-[0.3em] uppercase text-[#2B2721] mt-1 sm:mt-1.5 pl-1 font-clean">
              {site.brandTitle}
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-[11px] lg:text-xs font-semibold tracking-[0.22em] text-[#2C2925]" aria-label="Main Navigation">
            {site.navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.target)}
                className="py-1 uppercase hover:text-black transition-colors duration-200 relative group cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#1E1D1B] transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-full text-[#1E1D1B] hover:bg-[#EAE4D7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.75]" /> : <Menu className="w-6 h-6 stroke-[1.75]" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-down Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-[#F8F5EE]/95 backdrop-blur-md pt-28 px-8 pb-10 flex flex-col justify-between animate-in fade-in duration-200">
          <nav className="flex flex-col gap-6 text-center" aria-label="Mobile Navigation">
            {site.navLinks.map((link) => (
              <button
                key={`mobile-${link.id}`}
                onClick={() => scrollToSection(link.target)}
                className="text-lg font-medium tracking-[0.2em] uppercase py-2 text-[#2C2925] active:text-black"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col items-center gap-4 pt-6 border-t border-[#E5DECF]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setActiveModal('contact');
              }}
              className="w-full bg-[#1E1D1B] text-white py-3.5 rounded-full text-xs font-medium uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-sm"
            >
              {hero.ctaButtonText} <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#6B655B] tracking-wider">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#1E1D1B] transition-colors"
                aria-label="Instagram @steteromero (opens in new tab)"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@steteromero</span>
              </a>
              <span>·</span>
              <a
                href={site.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#1E1D1B] transition-colors"
                aria-label="TikTok @_steromero (opens in new tab)"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
                <span>@_steromero</span>
              </a>
              <span>·</span>
              <span>{site.contactEmail}</span>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section Container */}
      <main className="flex-1 w-full flex items-center py-4 sm:py-6 md:py-8 lg:py-10">
        <div className="w-full max-w-[1560px] mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-10 lg:gap-12 xl:gap-16 px-4 sm:px-6 md:px-8 lg:px-12">
          {/* Left Column: Creator Portrait */}
          <div className="w-full flex items-center justify-center md:justify-end">
            <div className="relative w-full flex items-center justify-center md:justify-end">
              {/* Subtle aesthetic backdrop glow */}
              <div 
                className="absolute inset-0 bg-radial from-amber-100/40 via-transparent to-transparent pointer-events-none -z-10" 
                aria-hidden="true" 
              />
              
              <img
                src={hero.portraitImage}
                alt={hero.portraitAlt}
                className="w-full max-w-[360px] sm:max-w-[440px] md:max-w-[490px] lg:max-w-[560px] xl:max-w-[620px] 2xl:max-w-[660px] h-auto object-contain rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl transition-all duration-300 ring-1 ring-black/5"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>

          {/* Right Column: Editorial Hero Typography & Action */}
          <div className="w-full flex flex-col justify-center text-left py-2 sm:py-4 md:py-6 lg:py-8">
            {/* Tagline / Kicker with vertical separators */}
            <div className="flex items-center gap-3 sm:gap-3.5 md:gap-4 text-xs sm:text-sm md:text-base lg:text-[1.05rem] xl:text-[1.125rem] font-bold tracking-[0.24em] sm:tracking-[0.28em] text-[#332E27] uppercase mb-4 sm:mb-5 lg:mb-6 select-none">
              <span>{hero.tagline1}</span>
              <span className="text-[#968E82] font-light">|</span>
              <span>{hero.tagline2}</span>
              <span className="text-[#968E82] font-light">|</span>
              <span>{hero.tagline3}</span>
            </div>

            {/* Substantial, Highly Readable Hero Headline with clean CREATOR line */}
            <h2 
              className="font-editorial text-6xl sm:text-7xl md:text-[5.5rem] lg:text-[7rem] xl:text-[8.5rem] 2xl:text-[9.5rem] font-normal tracking-[0.02em] text-[#141311] leading-[0.92] sm:leading-[0.9] lg:leading-[0.88] mb-5 sm:mb-6 lg:mb-8 uppercase select-none"
            >
              {hero.heading.includes(' ') ? (
                <>
                  <span className="block font-editorial">{hero.heading.split(' ')[0]}</span>
                  <span className="block font-editorial whitespace-nowrap">{hero.heading.slice(hero.heading.indexOf(' ') + 1)}</span>
                </>
              ) : (
                hero.heading
              )}
            </h2>

            {/* Description Subtext */}
            <p className="text-base sm:text-lg md:text-xl lg:text-[1.35rem] xl:text-[1.5rem] font-semibold text-[#26211B] leading-[1.65] max-w-xl lg:max-w-2xl xl:max-w-[42rem] mb-7 sm:mb-8 lg:mb-10">
              {hero.description}
            </p>

            {/* Call to Action Button */}
            <div>
              <button
                onClick={() => setActiveModal('contact')}
                className="group inline-flex items-center justify-center gap-4 bg-[#1F1E1C] hover:bg-[#34322E] text-white px-8 sm:px-9 md:px-10 py-4 sm:py-4.5 md:py-5 rounded-full text-xs sm:text-sm md:text-[15px] uppercase font-medium tracking-[0.22em] transition-all duration-300 shadow-md hover:shadow-lg active:scale-98 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                aria-label="Let's work together - Open collaboration form"
              >
                <span className="tracking-[0.22em]">{hero.ctaButtonText}</span>
                <ArrowRight className="w-4.5 h-4.5 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Brand Collaborations Section */}
      <WorkedWith />

      {/* Selected Work Portfolio Grid Section */}
      <SelectedWork onOpenContact={() => setActiveModal('contact')} />

      {/* RESULTS & REACH Section */}
      <ResultsAndReach />

      {/* What I Create Services Section */}
      <WhatICreate onSelectService={() => setActiveModal('contact')} />

      {/* About Stephanie Romero & Key Stats Section */}
      <AboutSection />

      {/* Kind Words Testimonials Carousel Section */}
      <KindWords />

      {/* Dark Modern Footer & Call to Action Bar */}
      <FooterSection 
        onOpenContact={() => setActiveModal('contact')} 
        onOpenDesignerModal={() => setActiveModal('designer')}
      />

      {/* Quick Interactive Modal for Work, About, Services, or Contact */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div 
            className="bg-[#FAF7F2] text-[#1E1D1B] w-full max-w-xl rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl relative border border-[#E9E2D4] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#5B554B] hover:text-[#1E1D1B] hover:bg-[#EDE6D8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal: CONTACT / COLLABORATE */}
            {activeModal === 'contact' && (
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#787165]">
                  {modals.contactBadge}
                </span>
                <h3 id="modal-title" className="font-editorial text-3xl sm:text-4xl text-[#191816] mt-1 mb-2">
                  {modals.contactTitle}
                </h3>
                <p className="text-sm font-semibold text-[#2C2720] mb-6">
                  {modals.contactDescription}
                </p>

                {formSubmitted ? (
                  <div className="bg-[#EFEAE0] border border-[#DDD5C7] rounded-xl p-6 sm:p-8 text-center flex flex-col items-center animate-in fade-in duration-200">
                    <div className="w-12 h-12 rounded-full bg-[#1E1D1B] text-white flex items-center justify-center mb-3.5 shadow-sm">
                      <Check className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <h4 className="font-editorial text-2xl sm:text-3xl text-[#191816] mb-1.5">
                      {modals.contactSuccessTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4A453D] max-w-md mb-4 leading-relaxed">
                      Thank you{lastSubmittedData?.name ? `, ${lastSubmittedData.name}` : ''}! Your inquiry has been sent directly to <strong className="text-[#1E1D1B]">stete.vlog@hotmail.com</strong>. Stephanie typically responds within 24 business hours.
                    </p>

                    {lastSubmittedData && (
                      <div className="w-full max-w-sm bg-[#F8F5EE] border border-[#DDD5C7] rounded-lg p-3.5 text-left text-xs mb-5 space-y-1 text-[#4E4841]">
                        <div><span className="font-semibold text-[#1E1D1B]">Deliverable:</span> {lastSubmittedData.deliverable}</div>
                        <div><span className="font-semibold text-[#1E1D1B]">Sender:</span> {lastSubmittedData.name} ({lastSubmittedData.email})</div>
                        {lastSubmittedData.brand && lastSubmittedData.brand !== 'N/A' && (
                          <div><span className="font-semibold text-[#1E1D1B]">Brand:</span> {lastSubmittedData.brand}</div>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setSubmitError(null);
                        }}
                        className="bg-[#1E1D1B] hover:bg-[#34322E] text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                      <button
                        onClick={() => {
                          setActiveModal(null);
                          setFormSubmitted(false);
                        }}
                        className="bg-transparent hover:bg-[#E2DCCE] text-[#1E1D1B] border border-[#CCC4B4] px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    {submitError && (
                      <div className="bg-red-50/90 border border-red-200 text-red-800 text-xs rounded-lg p-3 flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <span>{submitError}</span>{' '}
                          <a 
                            href={`mailto:stete.vlog@hotmail.com?subject=Collaboration Inquiry from ${encodeURIComponent(formData.name || 'Brand')}&body=${encodeURIComponent(formData.message || '')}`}
                            className="underline font-semibold hover:text-red-950 ml-1"
                          >
                            Send via email app instead
                          </a>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#4E4841] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g. Sarah Jenkins"
                          disabled={isSubmitting}
                          className="w-full bg-[#F3EFE7] border border-[#DDD5C7] rounded-lg px-3.5 py-2.5 text-sm text-[#1E1D1B] placeholder-[#8F887D] focus:outline-none focus:border-[#1E1D1B] transition-colors disabled:opacity-60"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#4E4841] mb-1.5">
                          Brand / Company
                        </label>
                        <input
                          type="text"
                          value={formData.brand}
                          onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                          placeholder="e.g. Lumina Skincare"
                          disabled={isSubmitting}
                          className="w-full bg-[#F3EFE7] border border-[#DDD5C7] rounded-lg px-3.5 py-2.5 text-sm text-[#1E1D1B] placeholder-[#8F887D] focus:outline-none focus:border-[#1E1D1B] transition-colors disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#4E4841] mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="sarah@brand.com"
                          disabled={isSubmitting}
                          className="w-full bg-[#F3EFE7] border border-[#DDD5C7] rounded-lg px-3.5 py-2.5 text-sm text-[#1E1D1B] placeholder-[#8F887D] focus:outline-none focus:border-[#1E1D1B] transition-colors disabled:opacity-60"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#4E4841] mb-1.5">
                          Deliverable Type
                        </label>
                        <select
                          value={formData.deliverable}
                          onChange={(e) => setFormData(prev => ({ ...prev, deliverable: e.target.value }))}
                          disabled={isSubmitting}
                          className="w-full bg-[#F3EFE7] border border-[#DDD5C7] rounded-lg px-3 py-2.5 text-sm text-[#1E1D1B] focus:outline-none focus:border-[#1E1D1B] transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          <option>Organic TikTok / Reel Video</option>
                          <option>Paid Ad Creative / Spark Ads</option>
                          <option>Product Unboxing & Review</option>
                          <option>Monthly UGC Package (3-5 videos)</option>
                          <option>Full Campaign / Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#4E4841] mb-1.5">
                        Project Brief & Timeline *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Tell me a bit about your product and campaign goals..."
                        disabled={isSubmitting}
                        className="w-full bg-[#F3EFE7] border border-[#DDD5C7] rounded-lg px-3.5 py-2.5 text-sm text-[#1E1D1B] placeholder-[#8F887D] focus:outline-none focus:border-[#1E1D1B] transition-colors resize-none disabled:opacity-60"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="text-xs text-[#5B554B] hover:text-[#1E1D1B] flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>{copiedEmail ? 'Copied to clipboard!' : site.contactEmail}</span>
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto bg-[#1E1D1B] hover:bg-[#34322E] disabled:bg-[#1E1D1B]/70 disabled:cursor-not-allowed text-white px-7 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Proposal</span>
                            <Send className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Modal: WORK */}
            {activeModal === 'work' && (
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#787165]">
                  {modals.workBadge}
                </span>
                <h3 id="modal-title" className="font-editorial text-3xl sm:text-4xl text-[#191816] mt-1 mb-2">
                  {modals.workTitle}
                </h3>
                <p className="text-sm font-semibold text-[#2C2720] mb-6">
                  {modals.workDescription}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                  {modals.workStats.map((stat, idx) => (
                    <div 
                      key={stat.id} 
                      className={`bg-[#EFE9DD] rounded-xl p-4 text-center ${idx === 2 ? 'col-span-2 sm:col-span-1' : ''}`}
                    >
                      <div className="font-editorial text-2xl sm:text-3xl text-[#191816]">{stat.value}</div>
                      <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#635D53] mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  {modals.workCampaigns.map((camp) => (
                    <div key={camp.id} className="p-3.5 rounded-lg bg-[#F2EDE2] border border-[#E2DBCF] flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-semibold tracking-wider uppercase text-[#1E1D1B]">{camp.title}</h4>
                        <p className="text-xs text-[#5E584D]">{camp.description}</p>
                      </div>
                      <span className="text-[11px] font-medium text-[#7C7467]">{camp.count}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setActiveModal('contact')}
                    className="bg-[#1E1D1B] hover:bg-[#34322E] text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2"
                  >
                    <span>{modals.workCtaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Modal: ABOUT */}
            {activeModal === 'about' && (
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#787165]">
                  {modals.aboutBadge}
                </span>
                <h3 id="modal-title" className="font-editorial text-3xl sm:text-4xl text-[#191816] mt-1 mb-2">
                  {modals.aboutTitle}
                </h3>
                <div className="space-y-3.5 text-sm font-semibold text-[#2C2720] leading-relaxed my-4">
                  <p>{modals.aboutParagraph1}</p>
                  <p>{modals.aboutParagraph2}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 pb-4 border-t border-[#E5DECF] text-xs">
                  <div>
                    <span className="font-semibold text-[#191816] block uppercase tracking-wider text-[10px]">Location</span>
                    <span className="text-[#5B554B]">{modals.aboutLocation}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#191816] block uppercase tracking-wider text-[10px]">Production</span>
                    <span className="text-[#5B554B]">{modals.aboutProduction}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#191816] block uppercase tracking-wider text-[10px]">Turnaround</span>
                    <span className="text-[#5B554B]">{modals.aboutTurnaround}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#191816] block uppercase tracking-wider text-[10px]">Focus</span>
                    <span className="text-[#5B554B]">{modals.aboutFocus}</span>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setActiveModal('contact')}
                    className="bg-[#1E1D1B] hover:bg-[#34322E] text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2"
                  >
                    <span>{modals.aboutCtaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Modal: SERVICES */}
            {activeModal === 'services' && (
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#787165]">
                  {modals.servicesBadge}
                </span>
                <h3 id="modal-title" className="font-editorial text-3xl sm:text-4xl text-[#191816] mt-1 mb-2">
                  {modals.servicesTitle}
                </h3>
                <p className="text-sm text-[#4E4841] mb-5">
                  {modals.servicesDescription}
                </p>

                <div className="space-y-3 mb-6">
                  {modals.servicesPackages.map((pkg) => (
                    <div key={pkg.id} className="p-3.5 rounded-xl bg-[#F1ECE0] border border-[#E2DACD]">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#191816]">{pkg.title}</h4>
                        <span className="text-[11px] text-[#6E675B]">{pkg.tag}</span>
                      </div>
                      <p className="text-xs text-[#554F44]">{pkg.description}</p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveModal('contact')}
                    className="bg-[#1E1D1B] hover:bg-[#34322E] text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2"
                  >
                    <span>{modals.servicesCtaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Modal: DESIGNER CONTACT */}
            {activeModal === 'designer' && (
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-full bg-[#EFE9DD] flex items-center justify-center text-[#1E1D1B] shrink-0">
                    <Mail className="w-4 h-4 stroke-[1.8]" />
                  </div>
                  <h3 id="modal-title" className="font-editorial text-2xl sm:text-3xl text-[#191816] tracking-tight">
                    Contact Designer
                  </h3>
                </div>

                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#787165] block mb-3 pl-10.5">
                  Design &amp; Development inquiries
                </span>

                <p className="text-sm font-medium text-[#4E4841] mb-5 leading-relaxed">
                  Get in touch with Malik for website design, UI/UX, or developer inquiries:
                </p>

                {/* Email Display Box with Functional Copy Button */}
                <div className="bg-[#F3EFE7] border border-[#DDD5C7] rounded-xl p-3 sm:p-3.5 flex items-center justify-between gap-3 mb-6 transition-colors">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-4 h-4 text-[#787165] shrink-0" />
                    <span className="font-clean text-xs sm:text-sm font-semibold text-[#1E1D1B] truncate select-all">
                      mustaphaomalik@gmail.com
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyDesignerEmail}
                    className="shrink-0 bg-white hover:bg-[#EAE4D7] text-[#1E1D1B] border border-[#DDD5C7] text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
                    aria-label="Copy designer email address"
                  >
                    {designerEmailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                        <span className="text-emerald-700">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#5B554B]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Action Buttons: Close (Secondary) & Open Mail App (Primary) */}
                <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="w-full sm:w-auto bg-transparent hover:bg-[#EAE4D7] text-[#1E1D1B] border border-[#CCC4B4] px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer text-center"
                  >
                    Close
                  </button>

                  <a
                    href="mailto:mustaphaomalik@gmail.com?subject=Website%20Design%20%26%20Development%20Inquiry"
                    className="w-full sm:w-auto bg-[#1E1D1B] hover:bg-[#34322E] text-white px-7 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer text-center"
                  >
                    <span>Open Mail App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

