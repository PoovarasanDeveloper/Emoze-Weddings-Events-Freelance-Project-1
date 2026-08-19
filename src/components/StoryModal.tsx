import React, { useState } from 'react';
import { WeddingGalleryItem } from '../types';
import { X, Play, MapPin, Calendar, Heart, Camera, Sparkles, Image as ImageIcon } from 'lucide-react';
import { LightboxModal } from './LightboxModal';

interface StoryModalProps {
  item: WeddingGalleryItem | null;
  onClose: () => void;
  onPlayVideo: (videoUrl: string, title: string) => void;
  onOpenEnquiry: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({
  item,
  onClose,
  onPlayVideo,
  onOpenEnquiry,
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!item) return null;

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto no-scrollbar bg-black/95 backdrop-blur-lg">
      
      {/* Top Fixed Control Bar */}
      <div className="sticky top-0 z-50 glass-header px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Camera className="w-5 h-5 text-amber-300" />
          <span className="text-xs font-serif tracking-[0.25em] uppercase text-white font-semibold hidden sm:inline">
            WEVA Story Journal
          </span>
        </div>

        <div className="flex items-center space-x-3">
          {item.hasVideo && item.videoUrl && (
            <button
              onClick={() => onPlayVideo(item.videoUrl!, item.title)}
              className="px-4 py-2 rounded-full glass-play-btn text-xs font-semibold uppercase tracking-wider text-amber-300 flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Watch Film</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="p-2.5 rounded-full glass-button text-white hover:text-amber-300 transition-colors cursor-pointer"
            aria-label="Close story"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Narrative Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-white">
        
        {/* Cover Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden glass-card aspect-[16/9] shadow-2xl">
          <img
            src={item.coverImage}
            alt={item.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-button text-amber-300 text-xs uppercase tracking-widest font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{item.categoryLabel}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-light text-white leading-tight">
              {item.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-300 uppercase tracking-widest">
              <span className="flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span>{item.location}</span>
              </span>
              {item.storyDate && (
                <span className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  <span>{item.storyDate}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Story Subtitle & Photographer Notes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-3xl glass-card-dark border border-white/10">
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xl font-serif text-amber-200 leading-snug">
              {item.subtitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              {item.photographerNotes ||
                'Captured with authentic emotion, delicate lighting, and timeless framing. Each photograph holds an indelible memory of love, heritage, and joy.'}
            </p>
          </div>

          {/* Vendors Box */}
          {item.vendors && (
            <div className="p-5 rounded-2xl glass-card border border-white/10 space-y-3 text-xs">
              <h3 className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-300 pb-2 border-b border-white/10">
                Creative Team & Vendors
              </h3>
              {item.vendors.venue && (
                <div>
                  <span className="text-zinc-500 uppercase tracking-wider block">Venue</span>
                  <span className="text-zinc-200 font-medium">{item.vendors.venue}</span>
                </div>
              )}
              {item.vendors.decor && (
                <div>
                  <span className="text-zinc-500 uppercase tracking-wider block">Decor & Design</span>
                  <span className="text-zinc-200 font-medium">{item.vendors.decor}</span>
                </div>
              )}
              {item.vendors.outfits && (
                <div>
                  <span className="text-zinc-500 uppercase tracking-wider block">Couture Outfits</span>
                  <span className="text-zinc-200 font-medium">{item.vendors.outfits}</span>
                </div>
              )}
              {item.vendors.planner && (
                <div>
                  <span className="text-zinc-500 uppercase tracking-wider block">Wedding Planner</span>
                  <span className="text-zinc-200 font-medium">{item.vendors.planner}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Photo Story Narrative Gallery Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-serif text-white tracking-wide flex items-center space-x-2">
              <ImageIcon className="w-5 h-5 text-amber-300" />
              <span>Full Photo Narrative ({item.images.length})</span>
            </h3>
            <span className="text-xs text-zinc-400 font-mono">
              Click any photo to open full resolution viewer
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {item.images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => openLightbox(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden glass-card cursor-pointer border border-white/10 hover:border-amber-300/50 transition-all"
              >
                <img
                  src={img}
                  alt={`${item.title} - ${idx + 1}`}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 rounded-full glass-button text-xs font-semibold uppercase tracking-wider text-white">
                    View Image
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Booking Callout */}
        <div className="p-8 sm:p-12 rounded-3xl glass-card bg-gradient-to-r from-amber-500/10 via-amber-900/20 to-purple-900/10 text-center space-y-4 border border-amber-300/30">
          <Heart className="w-8 h-8 text-amber-300 mx-auto animate-bounce" />
          <h3 className="text-2xl font-serif text-white font-light">
            Capture Your Own Timeless Celebration
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto font-light leading-relaxed">
            Reserve your wedding dates with South India's premier wedding storytellers.
          </p>
          <button
            onClick={() => {
              onClose();
              onOpenEnquiry();
            }}
            className="px-8 py-3.5 rounded-full bg-amber-400 text-zinc-950 font-semibold text-xs tracking-[0.25em] uppercase hover:bg-amber-300 transition-all shadow-xl hover:scale-105 cursor-pointer"
          >
            Request Date Availability
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={item.images}
        initialIndex={lightboxIndex}
        title={item.title}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
};
