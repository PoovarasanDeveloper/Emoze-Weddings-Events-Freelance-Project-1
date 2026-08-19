import React, { useState, useEffect } from "react";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Video,
  Image as ImageIcon,
} from "lucide-react";
import { HERO_SLIDES } from "../data/weddingData";

interface HeroSlideshowProps {
  onPlayVideo: (videoUrl: string, title: string) => void;
  onExploreGallery: () => void;
  onOpenEnquiry: () => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  onPlayVideo,
  onExploreGallery,
  onOpenEnquiry,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // Auto-advance slides every 6 seconds
  useEffect(() => {
    if (!isAutoplay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoplay]);

  const currentSlide = HERO_SLIDES[currentIndex];

  const handlePrev = () => {
    setIsAutoplay(false);
    setCurrentIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setIsAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="relative w-full h-screen min-h-[680px] lg:min-h-[720px] overflow-hidden bg-black flex flex-col justify-between pt-20 sm:pt-24 lg:pt-28">
      {/* Background Images / Slides with transition */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105 pointer-events-none"
          }`}
          style={{ transitionProperty: "opacity, transform" }}
        >
          <img
            src={slide.bgImage}
            alt={slide.title}
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-10000"
          />
          {/* Subtle gradient overlays for cinematic mood */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/30" />
          <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />
        </div>
      ))}

      {/* Main Glass Hero Center Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 md:pt-12 pb-32 sm:pb-36 my-auto">
        <div className="max-w-auto space-y-4 sm:space-y-5">
          {/* Category Pill with Glassmorphism */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-button border-amber-300/30 text-amber-200 text-xs tracking-[0.25em] uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{currentSlide.category}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-white leading-tight sm:leading-none tracking-wide drop-shadow-lg font-light">
            {currentSlide.title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg text-zinc-200/90 font-light max-w-2xl leading-relaxed tracking-wide">
            {currentSlide.subtitle}
          </p>

          {/* Glass Action Buttons Bar (Glass Play Button + Glass Load / Explore Button) */}
          <div className=" w-auto pt-4 flex flex-wrap items-center gap-4 sm:gap-6">
            {/* GLASS PLAY BUTTON (If slide has video) */}
            {currentSlide.hasVideo && currentSlide.videoUrl && (
              <button
                onClick={() =>
                  onPlayVideo(currentSlide.videoUrl!, currentSlide.title)
                }
                className="glass-play-btn group flex items-center space-x-3 px-6 py-3.5 rounded-full text-white cursor-pointer"
                title="Watch Cinematic Film"
              >
                <div className="w-9 h-9 rounded-full bg-amber-400 text-zinc-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 fill-current translate-x-0.5" />
                </div>
                <div className="text-left">
                  <span className=" text-xs font-semibold text-white tracking-wider">
                    Watch Teaser
                  </span>
                </div>
              </button>
            )}

            {/* GLASS LOAD / EXPLORE GALLERIES BUTTON */}
            <button
              onClick={onExploreGallery}
              className="glass-button group flex items-center space-x-3 px-7 py-4 rounded-full text-white text-xs font-semibold tracking-[0.25em] uppercase cursor-pointer"
            >
              <span>Explore Wedding Gallery</span>
              <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1.5 transition-transform" />
            </button>

            {/* TELL YOUR STORY / BOOKING BUTTON */}
            <button
              onClick={onOpenEnquiry}
              className="px-6 py-4 rounded-full bg-white text-zinc-950 hover:bg-amber-300 font-semibold text-xs tracking-[0.2em] uppercase transition-all shadow-xl hover:scale-105 cursor-pointer hidden sm:inline-flex"
            >
              Book Wedding Session
            </button>
          </div>
        </div>
      </div>

      {/* Glassmorphism Bottom Slider Progress Tabs & Nav Arrows */}
      <div className="absolute bottom-6 left-0 right-0 z-30 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto glass-card rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-4">
          {/* Glass Slide Indicator Tabs */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 overflow-x-auto no-scrollbar">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => {
                  setIsAutoplay(false);
                  setCurrentIndex(idx);
                }}
                className={`text-left p-2.5 sm:p-3 rounded-xl transition-all cursor-pointer border ${
                  idx === currentIndex
                    ? "bg-white/20 border-amber-300/60 shadow-lg"
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono text-amber-200/90 font-bold">
                    0{idx + 1}
                  </span>
                  {slide.hasVideo ? (
                    <Video className="w-3 h-3 text-amber-300" />
                  ) : (
                    <ImageIcon className="w-3 h-3 text-zinc-400" />
                  )}
                </div>
                <span className="block text-[11px] font-semibold text-white truncate">
                  {slide.title.split("|")[0]}
                </span>

                {/* Glass Progress Bar Indicator */}
                <div className="w-full bg-white/20 h-1 rounded-full mt-2 overflow-hidden">
                  <div
                    className={`h-full bg-amber-300 transition-all duration-500 ${
                      idx === currentIndex ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Previous / Next Navigation Arrows */}
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full glass-button text-white hover:text-amber-300 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full glass-button text-white hover:text-amber-300 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
