import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BUSINESS_DIVISIONS } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface BusinessUnitsProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const BusinessUnits: React.FC<BusinessUnitsProps> = ({ onNavigate }) => {
  return (
    <section className="w-full bg-white py-24 lg:py-32 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#081726] font-bold">
            <span className="w-6 h-[1.5px] bg-[#081726]"></span>
            <span>Our Business & Divisions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            CORE OPERATING DIVISIONS
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Combine Packages operates specialized manufacturing divisions delivering integrated flexible packaging, multi-color conversion, and custom engineered packaging solutions.
          </p>
        </div>

        {/* Divisions List: Large 50/50 Alternating Layout */}
        <div className="space-y-24 lg:space-y-32">
          {BUSINESS_DIVISIONS.map((division, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <div 
                key={division.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center border-t border-slate-200 pt-16 lg:pt-20"
              >
                {/* Text Content */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="space-y-2">
                    <span className="text-2xl sm:text-3xl font-mono font-bold text-slate-400">
                      {division.divisionCode}
                    </span>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
                      {division.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-[#081726] font-semibold">
                      {division.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                    {division.description}
                  </p>

                  {/* Core Offerings List */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-800">
                      Core Manufacturing Capabilities:
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                      {division.coreOfferings.map((offering, oIdx) => (
                        <li key={oIdx} className="flex items-start space-x-2.5">
                          <Check className="w-4 h-4 text-[#081726] flex-shrink-0 mt-0.5" />
                          <span>{offering}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => onNavigate(division.link === 'capabilities' ? 'capabilities' : 'products')}
                      className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b border-[#081726] pb-1 transition-all group cursor-pointer"
                    >
                      <span>EXPLORE {division.name.toUpperCase()}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Large Imagery */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-slate-100 shadow-md">
                    <img
                      src={division.image}
                      alt={division.name}
                      className="w-full h-full object-cover object-center transform hover:scale-103 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
