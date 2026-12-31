import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { MANUFACTURING_CAPABILITIES } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface CapabilitiesGridProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const CapabilitiesGrid: React.FC<CapabilitiesGridProps> = ({ onNavigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCapability = MANUFACTURING_CAPABILITIES[activeIdx] || MANUFACTURING_CAPABILITIES[0];

  return (
    <section className="w-full bg-[#081726] text-white py-24 lg:py-32 border-b border-[#142A45]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span className="w-6 h-[1.5px] bg-[#B8860B]"></span>
              <span>Advanced Operations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              MANUFACTURING CAPABILITIES & INFRASTRUCTURE
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Combine Packages operates high-speed conversion equipment, rotogravure printing presses, and solvent-free lamination technology supported by skilled technicians and rigorous quality control.
            </p>
          </div>

          <button
            onClick={() => onNavigate('capabilities')}
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:text-slate-200 border-b border-white pb-1 transition-all group cursor-pointer flex-shrink-0"
          >
            <span>VIEW ALL CAPABILITIES</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Interactive Editorial Capability Showcase (60/40 Image & Content) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Navigation Column */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold pb-2">
              Capabilities Directory
            </div>
            <div className="divide-y divide-white/10">
              {MANUFACTURING_CAPABILITIES.map((cap, idx) => (
                <button
                  key={cap.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full py-4 text-left flex items-center justify-between transition-all cursor-pointer ${
                    activeIdx === idx
                      ? 'text-white pl-4 border-l-2 border-[#B8860B] bg-white/5'
                      : 'text-slate-400 hover:text-slate-200 hover:pl-2'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-mono uppercase text-slate-400">0{idx + 1}</div>
                    <div className="text-sm sm:text-base font-bold font-sans">{cap.title}</div>
                  </div>
                  <span className={`text-xs font-mono ${activeIdx === idx ? 'text-[#B8860B]' : 'text-slate-600'}`}>
                    →
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Detail Display */}
          <div className="lg:col-span-8 bg-[#0F2236] p-8 sm:p-12 border border-white/10 space-y-8">
            <div className="aspect-[16/9] overflow-hidden bg-slate-800">
              <img
                src={activeCapability.image}
                alt={activeCapability.title}
                className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-500"
              />
            </div>

            <div className="space-y-6">
              <div className="space-y-2 border-b border-white/10 pb-4">
                <div className="text-xs font-mono uppercase tracking-wider text-[#B8860B]">
                  {activeCapability.subtitle}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {activeCapability.title}
                </h3>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {activeCapability.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase text-slate-400 font-bold">Key Specifications & Controls:</div>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {activeCapability.keySpecs.map((spec, sIdx) => (
                      <li key={sIdx} className="flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#B8860B] flex-shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase text-slate-400 font-bold">Primary Machinery / Technology:</div>
                  <div className="text-sm font-semibold text-white bg-black/20 p-4 border border-white/10">
                    {activeCapability.machinery}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
