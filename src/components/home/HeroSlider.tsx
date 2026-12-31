import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { NavigationTab } from '../../types';

interface HeroSliderProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate, onOpenRFQ }) => {
  return (
    <section className="relative w-full bg-[#081726] text-white min-h-[580px] lg:min-h-[660px] flex items-center overflow-hidden">
      {/* Background Industrial Image with Sophisticated Dark Corporate Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2000&q=85"
          alt="Combine Packages Manufacturing Facility"
          className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081726]/95 via-[#081726]/75 to-transparent"></div>
        <div className="absolute inset-0 bg-radial at-center from-transparent to-[#081726]/60"></div>
      </div>

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 w-full">
        <div className="max-w-3xl space-y-8">
          {/* Subtle Corporate Overline */}
          <div className="inline-flex items-center space-x-3">
            <span className="w-8 h-[2px] bg-[#B8860B]"></span>
            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-slate-300 font-mono">
              Combine Packages • Packaging Manufacturer
            </span>
          </div>

          {/* Main Corporate Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] uppercase font-sans">
            INNOVATIVE PACKAGING SOLUTIONS FOR MODERN INDUSTRIES
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed font-normal max-w-2xl">
            Combine Packages is a professional flexible packaging manufacturer delivering high-quality packaging solutions designed for performance, reliability and evolving industry needs.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={() => onNavigate('businesses')}
              className="bg-white hover:bg-slate-100 text-[#081726] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center space-x-3 cursor-pointer shadow-lg hover:shadow-xl"
            >
              <span>EXPLORE OUR BUSINESS</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenRFQ}
              className="bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-white px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>REQUEST A QUOTE</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </button>
          </div>

          {/* Understated Highlights Strip */}
          <div className="pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-slate-300">
            <div>
              <div className="font-mono text-white font-bold text-sm tracking-wide">FLEXIBLE PACKAGING</div>
              <div className="text-slate-400 text-[11px] pt-0.5">High-barrier films & laminates</div>
            </div>
            <div>
              <div className="font-mono text-white font-bold text-sm tracking-wide">PRINTING & CONVERSION</div>
              <div className="text-slate-400 text-[11px] pt-0.5">Multi-color precision presses</div>
            </div>
            <div className="hidden sm:block">
              <div className="font-mono text-white font-bold text-sm tracking-wide">POUCHES & SACHETS</div>
              <div className="text-slate-400 text-[11px] pt-0.5">Tailored barrier formats</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
