import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NavigationTab } from '../../types';

interface CareersHighlightProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const CareersHighlight: React.FC<CareersHighlightProps> = ({ onNavigate }) => {
  return (
    <section className="w-full bg-[#081726] text-white py-24 lg:py-32 border-b border-[#142A45]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Careers Pitch */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
                <span className="w-6 h-[1.5px] bg-[#B8860B]"></span>
                <span>Careers & Opportunities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                BUILD YOUR FUTURE WITH US
              </h2>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Join a dynamic team of packaging technologists, conversion specialists, and operational leaders committed to manufacturing excellence, safety, and sustainable innovation.
            </p>

            <div className="pt-4">
              <button
                onClick={() => onNavigate('careers')}
                className="bg-white hover:bg-slate-100 text-[#081726] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 inline-flex items-center space-x-3 cursor-pointer shadow-lg"
              >
                <span>VIEW CAREERS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Industrial Image */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden bg-slate-800 border border-white/10 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
                alt="Careers at Combine Packages"
                className="w-full h-full object-cover object-center filter brightness-[0.85]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
