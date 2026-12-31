import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { INDUSTRIES_SERVED } from '../data/companyData';
import { NavigationTab } from '../types';

interface IndustriesPageProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onNavigate, onOpenRFQ }) => {
  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Sectors & Applications</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              INDUSTRIES WE SERVE
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Engineering barrier structures tailored to the preservation demands, hygiene regulations, and retail packaging formats of diverse market sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Main Industries Deep Dive (Large Editorial 50/50 Layouts) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {INDUSTRIES_SERVED.map((industry, idx) => {
          const isEven = idx % 2 === 1;

          return (
            <div
              key={industry.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-t border-slate-200 pt-16 first:border-t-0 first:pt-0"
            >
              {/* Content */}
              <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                    Sector 0{idx + 1}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {industry.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-mono text-slate-600 font-semibold">
                    {industry.tagline}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {industry.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase text-slate-800 font-bold">Key Preservation Needs:</div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {industry.keyRequirements.map((req, rIdx) => (
                        <li key={rIdx} className="flex items-start space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#081726] flex-shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase text-slate-800 font-bold">Solutions Provided:</div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {industry.solutionsProvided.map((sol, sIdx) => (
                        <li key={sIdx} className="flex items-start space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#081726] flex-shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onOpenRFQ}
                    className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b border-[#081726] pb-1 transition-all group cursor-pointer"
                  >
                    <span>REQUEST SPECIFICATIONS FOR THIS SECTOR</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Imagery */}
              <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 shadow-md">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
