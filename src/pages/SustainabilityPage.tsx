import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { SUSTAINABILITY_PILLARS } from '../data/companyData';
import { NavigationTab } from '../types';

interface SustainabilityPageProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const SustainabilityPage: React.FC<SustainabilityPageProps> = ({ onNavigate, onOpenRFQ }) => {
  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Environmental & Social Responsibility</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              PACKAGING FOR A BETTER FUTURE
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Advancing responsible production, recyclable mono-material barrier formulations, energy conservation, and workforce wellbeing.
            </p>
          </div>
        </div>
      </section>

      {/* Main Sustainability Narrative */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {/* Editorial Pillars: PEOPLE, PLANET, PROGRESS */}
        <div className="space-y-16">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
              Strategic Pillars
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Our 3-Pillar Sustainability Framework
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We integrate resource efficiency, material innovation, and human health across our manufacturing processes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {SUSTAINABILITY_PILLARS.map((pillar, idx) => (
              <div 
                key={pillar.pillar}
                className={`space-y-6 ${idx !== 0 ? 'pt-8 md:pt-0 md:pl-10 lg:pl-12' : ''}`}
              >
                <div className="space-y-2">
                  <div className="text-2xl sm:text-3xl font-mono font-bold text-[#081726]">
                    {pillar.pillar}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <div className="text-xs font-mono uppercase text-slate-800 font-bold">Core Initiatives:</div>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {pillar.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#081726] flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Large Editorial Imagery Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white p-8 sm:p-12 border border-slate-200">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                Circular Packaging R&D
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Transitioning to Recyclable Mono-Materials
              </h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Traditional multi-material laminates combining polyester, aluminum, and polyethylene present challenges in mechanical recycling streams. Combine Packages is actively developing and testing mono-PE and high-barrier polyethylene formulations that deliver equivalent oxygen and moisture protection while fitting into circular recycling infrastructure.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenRFQ}
                className="bg-[#081726] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                DISCUSS RECYCLABLE PACKAGING OPTIONS
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-slate-100 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
                alt="Sustainable Packaging Practices"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
