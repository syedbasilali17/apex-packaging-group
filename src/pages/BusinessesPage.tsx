import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { BUSINESS_DIVISIONS } from '../data/companyData';
import { NavigationTab } from '../types';

interface BusinessesPageProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const BusinessesPage: React.FC<BusinessesPageProps> = ({ onNavigate, onOpenRFQ }) => {
  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Operating Structure</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              OUR BUSINESS & DIVISIONS
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Combine Packages operates specialized, high-capacity conversion and packaging divisions providing integrated flexible solutions to diverse industrial sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Main Divisions Deep Dive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {BUSINESS_DIVISIONS.map((division, idx) => {
          const isEven = idx % 2 === 1;

          return (
            <div
              key={division.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-t border-slate-200 pt-16"
            >
              {/* Content Column */}
              <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="space-y-2">
                  <span className="text-2xl font-mono font-bold text-slate-400">
                    {division.divisionCode}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight uppercase">
                    {division.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-mono text-[#081726] font-semibold">
                    {division.tagline}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {division.description}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-800 font-bold">
                    Core Capabilities & Offerings:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {division.coreOfferings.map((offering, oIdx) => (
                      <li key={oIdx} className="flex items-start space-x-2">
                        <Check className="w-4 h-4 text-[#081726] flex-shrink-0 mt-0.5" />
                        <span>{offering}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex items-center space-x-6">
                  <button
                    onClick={() => onNavigate('products')}
                    className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b border-[#081726] pb-1 transition-all group cursor-pointer"
                  >
                    <span>EXPLORE PRODUCTS</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={onOpenRFQ}
                    className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    REQUEST A QUOTE →
                  </button>
                </div>
              </div>

              {/* Imagery Column */}
              <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 shadow-md">
                  <img
                    src={division.image}
                    alt={division.name}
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
