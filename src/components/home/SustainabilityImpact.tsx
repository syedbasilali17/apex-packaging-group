import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SUSTAINABILITY_PILLARS } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface SustainabilityImpactProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const SustainabilityImpact: React.FC<SustainabilityImpactProps> = ({ onNavigate }) => {
  return (
    <section className="w-full bg-[#081726] text-white py-24 lg:py-32 border-b border-[#142A45]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span className="w-6 h-[1.5px] bg-[#B8860B]"></span>
              <span>Sustainable Stewardship</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              PACKAGING FOR A BETTER FUTURE
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Advancing responsible manufacturing practices, recyclable mono-material structures, and energy-efficient processing to support circular economy goals.
            </p>
          </div>

          <button
            onClick={() => onNavigate('sustainability')}
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:text-slate-200 border-b border-white pb-1 transition-all group cursor-pointer flex-shrink-0"
          >
            <span>LEARN ABOUT SUSTAINABILITY</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 3 Pillars: PEOPLE, PLANET, PROGRESS (Editorial 3-column layout with generous whitespace) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {SUSTAINABILITY_PILLARS.map((pillar, idx) => (
            <div 
              key={pillar.pillar}
              className={`space-y-6 ${idx !== 0 ? 'pt-8 md:pt-0 md:pl-10 lg:pl-12' : ''}`}
            >
              <div className="space-y-2">
                <div className="text-2xl sm:text-3xl font-mono font-bold text-[#B8860B]">
                  {pillar.pillar}
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {pillar.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {pillar.description}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <div className="text-xs font-mono uppercase text-slate-400 font-bold">Key Priorities:</div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {pillar.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-[#B8860B] flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Image Banner */}
        <div className="aspect-[21/9] overflow-hidden bg-slate-800">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=80"
            alt="Combine Packages Environmental Stewardship"
            className="w-full h-full object-cover object-center filter brightness-[0.7]"
          />
        </div>
      </div>
    </section>
  );
};
