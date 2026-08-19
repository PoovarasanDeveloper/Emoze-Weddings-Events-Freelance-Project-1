import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/weddingData';
import { Quote, Star, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-zinc-900/60 text-white relative border-y border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-button text-amber-300 text-xs tracking-[0.25em] uppercase font-semibold mb-8">
          <Heart className="w-3.5 h-3.5 text-rose-400" />
          <span>Real Bride & Groom Reviews</span>
        </div>

        <Quote className="w-12 h-12 text-amber-300/40 mx-auto mb-6" />

        {/* Active Testimonial Card */}
        <div className="min-h-[220px] flex flex-col items-center justify-center space-y-6">
          <p className="text-lg sm:text-2xl font-serif font-light text-zinc-100 leading-relaxed italic max-w-3xl">
            "{current.review}"
          </p>

          <div className="flex items-center space-x-1 text-amber-300">
            {Array.from({ length: current.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>

          <div className="flex items-center space-x-4 pt-2">
            <img
              src={current.avatar}
              alt={current.names}
              className="w-12 h-12 rounded-full object-cover border-2 border-amber-300/40 shadow-lg"
            />
            <div className="text-left">
              <h4 className="text-sm font-semibold text-white tracking-wider uppercase">
                {current.names}
              </h4>
              <p className="text-xs text-amber-200/70 font-mono">
                {current.location} • {current.weddingDate}
              </p>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center space-x-4 mt-10">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full glass-button text-white hover:text-amber-300 transition-colors cursor-pointer"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex ? 'bg-amber-300 w-6' : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full glass-button text-white hover:text-amber-300 transition-colors cursor-pointer"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
