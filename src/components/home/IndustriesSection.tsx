import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_SERVED } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface IndustriesSectionProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onNavigate }) => {
  return (
    <section className="w-full bg-[#F8F9FA] py-24 lg:py-32 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-300 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#081726] font-bold">
              <span className="w-6 h-[1.5px] bg-[#081726]"></span>
              <span>Market Sectors</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              INDUSTRIES WE SERVE
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Tailoring high-performance barrier films, laminates, and flexible packaging structures to meet the specific preservation, regulatory, and branding demands of diverse sectors.
            </p>
          </div>

          <button
            onClick={() => onNavigate('industries')}
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b-2 border-[#081726] pb-1 transition-all group cursor-pointer flex-shrink-0"
          >
            <span>EXPLORE ALL INDUSTRIES</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Major Sectors: Large Photographic Editorial Grid (3 columns on lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {INDUSTRIES_SERVED.map((industry, idx) => (
            <div 
              key={industry.id}
              onClick={() => onNavigate('industries')}
              className="bg-white border border-slate-200 overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-slate-400 transition-all duration-300 shadow-xs"
            >
              <div className="space-y-6">
                {/* Photographic Header */}
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-[#081726] text-white px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider">
                    0{idx + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 pb-2 space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    {industry.name}
                  </h3>
                  <div className="text-xs font-mono text-[#081726] font-semibold">
                    {industry.tagline}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </div>

              {/* Action Link */}
              <div className="p-6 pt-4 border-t border-slate-100">
                <span className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#081726] group-hover:text-[#1B3B6F]">
                  <span>View Solutions</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
