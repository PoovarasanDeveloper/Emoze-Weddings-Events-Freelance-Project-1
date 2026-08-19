import React, { useState, useEffect } from "react";
import { Menu, Sparkles } from "lucide-react";

interface HeaderProps {
  onOpenSidebar: () => void;
  onOpenSearch?: () => void;
  onOpenEnquiry: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSidebar,
  onOpenEnquiry,
  activeSection,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-header py-2.5 sm:py-3 shadow-2xl backdrop-blur-md"
          : "bg-gradient-to-b from-black/90 via-black/60 to-transparent py-3 sm:py-4"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* =========================================================================
            1. LEFT CORNER (Solid, No Glass Effect, Flex-Shrink-0)
            - Mobile: Clean Solid Drawer Menu Button
            - Desktop / Laptop / Tablet: "EMOZE Weddings & Events" Branding
           ========================================================================= */}
        <div className="flex items-center justify-start flex-shrink-0 min-w-[120px] sm:min-w-[180px] lg:min-w-[220px]">
          {/* Mobile Menu Button */}
          <button
            onClick={onOpenSidebar}
            className="md:hidden flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-4 h-4 text-amber-300" />
            <span className="text-[11px] font-semibold tracking-wider uppercase font-mono">
              MENU
            </span>
          </button>

          {/* Desktop & Tablet: EMOZE Branding (Left Corner) */}
          <button
            onClick={() => onNavigate("home")}
            className="hidden md:flex flex-col items-start text-left group cursor-pointer"
          >
            <span className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold tracking-[0.2em] text-white group-hover:text-amber-400 transition-colors uppercase leading-none">
              EMOZE
            </span>
            <span className="text-[8px] sm:text-[9px] lg:text-[10px] tracking-[0.3em] uppercase font-mono text-amber-300 font-semibold mt-1">
              Weddings & Events
            </span>
          </button>
        </div>

        {/* =========================================================================
            2. MIDDLE / CENTER (Solid, Clean Typography, Zero Collision)
            - Mobile: Centered Clean EMOZE Name
            - Tablet & Desktop: Centered Navigation Links with clean solid underline
           ========================================================================= */}
        {/* Mobile Centered Brand */}
        <div className="md:hidden flex-1 flex items-center justify-center text-center">
          <button
            onClick={() => onNavigate("home")}
            className="flex flex-col items-center text-center cursor-pointer"
          >
            <span className="text-lg font-serif font-bold tracking-[0.18em] text-white uppercase leading-none">
              EMOZE
            </span>
            <span className="text-[7.5px] tracking-[0.2em] uppercase font-mono text-amber-300 font-semibold mt-0.5">
              Weddings & Events
            </span>
          </button>
        </div>

        {/* Desktop & Tablet Centered Navigation Bar */}
        <div className="hidden md:flex flex-1 items-center justify-center px-2">
          <nav className="flex items-center space-x-4 lg:space-x-8 text-[11px] lg:text-xs tracking-[0.18em] lg:tracking-[0.22em] uppercase font-medium text-zinc-300 whitespace-nowrap">
            <button
              onClick={() => onNavigate("home")}
              className={`hover:text-amber-400 transition-colors cursor-pointer relative py-1 ${
                activeSection === "home" ? "text-amber-300 font-semibold" : ""
              }`}
            >
              Home
              {activeSection === "home" && (
                <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-amber-300 rounded-full" />
              )}
            </button>

            <button
              onClick={() => onNavigate("gallery")}
              className={`hover:text-amber-400 transition-colors cursor-pointer relative py-1 ${
                activeSection === "gallery"
                  ? "text-amber-300 font-semibold"
                  : ""
              }`}
            >
              Gallery
              {activeSection === "gallery" && (
                <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-amber-300 rounded-full" />
              )}
            </button>

            <button
              onClick={() => onNavigate("films")}
              className={`hover:text-amber-400 transition-colors cursor-pointer relative py-1 ${
                activeSection === "films" ? "text-amber-300 font-semibold" : ""
              }`}
            >
              Films
              {activeSection === "films" && (
                <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-amber-300 rounded-full" />
              )}
            </button>

            <button
              onClick={() => onNavigate("about")}
              className={`hover:text-amber-400 transition-colors cursor-pointer relative py-1 ${
                activeSection === "about" ? "text-amber-300 font-semibold" : ""
              }`}
            >
              About Us
              {activeSection === "about" && (
                <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-amber-300 rounded-full" />
              )}
            </button>

            <button
              onClick={() => onNavigate("contact")}
              className={`hover:text-amber-400 transition-colors cursor-pointer relative py-1 ${
                activeSection === "contact"
                  ? "text-amber-300 font-semibold"
                  : ""
              }`}
            >
              Contact
              {activeSection === "contact" && (
                <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-amber-300 rounded-full" />
              )}
            </button>
          </nav>
        </div>

        {/* =========================================================================
            3. RIGHT CORNER (Solid, No Glass Effect, Flex-Shrink-0)
            - Tell Your Story CTA Button (Solid Premium Gold Accent)
           ========================================================================= */}
        <div className="flex items-center justify-end flex-shrink-0 min-w-[100px] sm:min-w-[160px] lg:min-w-[200px]">
          <button
            onClick={onOpenEnquiry}
            className="flex items-center space-x-2 px-4 py-2 rounded-full glass-button bg-amber-500/20 text-amber-200 border-amber-300/40 text-xs font-semibold tracking-[0.2em] uppercase cursor-pointer hover:bg-amber-300/30"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span className="hidden sm:inline">Tell Your Story</span>
            <span className="sm:hidden text-[10px]">Book</span>
          </button>
        </div>
      </div>
    </header>
  );
};
