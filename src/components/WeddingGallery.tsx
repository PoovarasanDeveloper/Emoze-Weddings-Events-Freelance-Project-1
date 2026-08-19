import React, { useState, useEffect } from "react";
import { CategoryType, WeddingGalleryItem } from "../types";
import { GALLERY_ITEMS } from "../data/weddingData";
import {
  Sparkles,
  Play,
  Eye,
  Maximize2,
  MapPin,
  Film,
  Grid,
  Move,
  Heart,
} from "lucide-react";

interface WeddingGalleryProps {
  onSelectItem: (item: WeddingGalleryItem) => void;
  onPlayVideo: (videoUrl: string, title: string) => void;
  searchQuery?: string;
}

export const WeddingGallery: React.FC<WeddingGalleryProps> = ({
  onSelectItem,
  onPlayVideo,
  searchQuery = "",
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("all");
  const [scrollY, setScrollY] = useState(0);
  const [viewMode, setViewMode] = useState<"grid" | "dynamic">("grid");

  // Track window scroll position for dynamic image parallax movement
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter items by category and search query
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const categories: { id: CategoryType; label: string }[] = [
    { id: "all", label: "All Stories" },
    { id: "destination", label: "Destination Weddings" },
    { id: "christian", label: "Christian Weddings" },
    { id: "hindu", label: "Hindu & Tamil" },
    { id: "muslim", label: "Nikah Ceremonies" },
    { id: "pre-wedding", label: "Pre-Wedding & Outdoor" },
  ];

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-zinc-950 text-white relative overflow-hidden scroll-mt-20 md:scroll-mt-24"
    >
      {/* Background Subtle Glass Accents */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-button text-amber-300 text-xs tracking-[0.25em] uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-light text-white tracking-wide">
            Wedding Gallery
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
            Every couple has a unique story to tell. Experience our signature
            candid storytelling as you scroll through our timeless wedding
            portfolios.
          </p>
        </div>

        {/* Filter Bar & View Mode Toggle */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-12 border-b border-white/10 mb-12">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs tracking-[0.18em] uppercase font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-amber-300 text-zinc-950 shadow-lg scale-105"
                    : "glass-button text-zinc-300 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Dynamic Scroll Mode Toggle Indicator */}
          {/*  */}
        </div>

        {/* Gallery Grid - Perfectly Aligned Straight Rows */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-2xl">
            <p className="text-lg text-zinc-400">
              No stories found matching your filter.
            </p>
            <button
              onClick={() => setSelectedCategory("all")}
              className="mt-4 px-6 py-2.5 rounded-full glass-button text-amber-300 text-xs uppercase tracking-wider font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-stretch">
            {filteredItems.map((item, index) => {
              // Calculate dynamic scroll-based shift if dynamic mode enabled, default 0 for perfect row alignment
              const parallaxOffset =
                viewMode === "dynamic"
                  ? Math.sin(scrollY * 0.002 + index * 1.2) * 22
                  : 0;

              return (
                <div
                  key={item.id}
                  style={{
                    transform: `translateY(${parallaxOffset}px)`,
                    transition: "transform 0.25s ease-out",
                  }}
                  className="group relative rounded-2xl overflow-hidden glass-card-dark border border-white/10 shadow-2xl transition-all duration-500 hover:border-amber-300/50 hover:shadow-amber-500/10 cursor-pointer flex flex-col h-full justify-between"
                >
                  {/* Card Image Container */}
                  <div
                    className="relative aspect-[4/3] overflow-hidden bg-zinc-900"
                    onClick={() => onSelectItem(item)}
                  >
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                    {/* Category & Location Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.2em] uppercase glass-button text-amber-200 border-amber-300/30">
                        {item.categoryLabel}
                      </span>

                      {item.hasVideo && (
                        <span
                          className="p-2 rounded-full glass-play-btn text-amber-300"
                          title="Has Film"
                        >
                          <Film className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    {/* Hover Glass Action Buttons */}
                    <div className="absolute inset-0 flex items-center justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      {item.hasVideo && item.videoUrl && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onPlayVideo(item.videoUrl!, item.title);
                          }}
                          className="p-3.5 rounded-full glass-play-btn text-white hover:text-amber-300 cursor-pointer flex items-center space-x-2"
                          title="Play Film"
                        >
                          <Play className="w-4 h-4 fill-current translate-x-0.5" />
                          <span className="text-xs font-bold uppercase tracking-wider pr-1">
                            Film
                          </span>
                        </button>
                      )}

                      <button
                        onClick={() => onSelectItem(item)}
                        className="p-3.5 rounded-full glass-button text-white hover:text-amber-300 cursor-pointer flex items-center space-x-2"
                        title="View Gallery"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider pr-1">
                          Photos ({item.images.length})
                        </span>
                      </button>
                    </div>

                    {/* Image Counter Badge */}
                    <div className="absolute bottom-4 right-4 z-10 px-2.5 py-1 rounded-md glass-card text-[10px] font-mono text-zinc-300">
                      {item.images.length} Photos
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div
                    className="p-6 space-y-3 flex-1 flex flex-col justify-between"
                    onClick={() => onSelectItem(item)}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-xs text-amber-300/80 font-mono uppercase tracking-wider">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{item.location}</span>
                        {item.storyDate && <span>• {item.storyDate}</span>}
                      </div>

                      <h3 className="text-lg font-serif font-normal text-white group-hover:text-amber-300 transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs text-zinc-400 font-light line-clamp-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs text-amber-200/90 font-semibold tracking-widest uppercase border-t border-white/10">
                      <span className="group-hover:translate-x-1 transition-transform inline-flex items-center space-x-1.5">
                        <span>Read Full Story</span>
                        <span>→</span>
                      </span>
                      <Heart className="w-3.5 h-3.5 text-zinc-500 group-hover:text-rose-400 transition-colors" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
