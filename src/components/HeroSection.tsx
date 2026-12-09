import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, SALON_INFO } from '../config/salonData';
import { SalonImage } from './SalonImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(nextSlide, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      id="home"
      aria-label="Hero showcase"
      className="relative w-full min-h-[88vh] lg:min-h-[92vh] flex items-end lg:items-center bg-[#0B0B0C] overflow-hidden"
    >
      {/* Background Slides with Crossfade & Subtle Ken Burns Zoom */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <div
                key={`${slide.id}-${isActive ? 'active' : 'idle'}`}
                className={`w-full h-full ${isActive && !isPaused ? 'animate-ken-burns' : ''}`}
              >
                <SalonImage
                  src={slide.image}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fallbackTitle={slide.title}
                  className={`w-full h-full object-cover ${slide.objectPosition || 'object-center'}`}
                />
              </div>
            </div>
          );
        })}

        {/* Multi-layer Scrim for Reliable >= 4.5:1 Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#0B0B0C]/90 via-[#0B0B0C]/60 to-[#0B0B0C]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/55"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-30 w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 lg:py-32">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] font-medium tracking-[0.22em] uppercase text-[#DFC693] mb-4"
          >
            {SALON_INFO.shortCity} · Hair · Beauty · Bridal Atelier
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.08] font-medium text-[#FAF7F2] tracking-tight mb-5"
          >
            Where Beauty Meets Luxury.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15px] sm:text-base lg:text-lg leading-relaxed text-[#EFE8DC]/90 max-w-xl mb-8"
          >
            Discover your signature look with professional hairstyling, personalized beauty care
            and premium makeup services.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onBookClick}
              className="px-7 py-3.5 text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase bg-[#C9A96E] text-[#0B0B0C] hover:bg-[#DFC693] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FAF7F2] focus-visible:outline-offset-2"
            >
              Book Appointment
            </button>

            <a
              href="#services"
              className="px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase border border-[#FAF7F2]/40 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2"
            >
              Explore Services
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Slider Indicators & Manual Controls */}
      <div className="absolute bottom-6 sm:bottom-8 inset-x-0 z-30">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          {/* Slide Indicators */}
          <div className="flex items-center gap-4" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex items-center gap-2.5 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
                >
                  <span
                    className={`text-[11px] font-medium tabular-nums tracking-wider transition-colors ${
                      isActive ? 'text-[#DFC693]' : 'text-[#FAF7F2]/50 group-hover:text-[#FAF7F2]/80'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`block h-[2px] transition-all duration-300 ${
                      isActive
                        ? 'w-10 bg-[#C9A96E]'
                        : 'w-5 bg-[#FAF7F2]/30 group-hover:bg-[#FAF7F2]/60'
                    }`}
                  />
                  <span className="hidden md:inline text-[11px] tracking-[0.08em] uppercase text-[#FAF7F2]/75">
                    {isActive ? slide.title : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Manual Navigation & Pause Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero slide"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/20 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero slide"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/20 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              aria-pressed={isPaused}
              className="h-10 px-3.5 inline-flex items-center gap-2 border border-white/20 text-[11px] font-medium tracking-[0.12em] uppercase text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
