import React, { useState } from 'react';
import { Check, ShieldCheck, ArrowRight, Factory, Cpu, Layers } from 'lucide-react';
import { MANUFACTURING_CAPABILITIES } from '../data/companyData';
import { NavigationTab } from '../types';

interface CapabilitiesPageProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({ onNavigate, onOpenRFQ }) => {
  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Manufacturing & Technology</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              MANUFACTURING CAPABILITIES & INFRASTRUCTURE
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              High-speed conversion, precision multi-color rotogravure printing, solvent-free lamination, micro-slitting, and automated pouch fabrication supported by skilled engineering personnel.
            </p>
          </div>
        </div>
      </section>

      {/* Main Capabilities Deep Dive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {MANUFACTURING_CAPABILITIES.map((cap, idx) => {
          const isEven = idx % 2 === 1;

          return (
            <div
              key={cap.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-t border-slate-200 pt-16 first:border-t-0 first:pt-0"
            >
              {/* Content Column */}
              <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                    Capability 0{idx + 1} • {cap.category}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight uppercase">
                    {cap.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-mono text-slate-500 font-semibold">
                    {cap.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {cap.description}
                </p>

                <div className="space-y-4 pt-2">
                  <div className="p-4 bg-white border border-slate-200 space-y-1">
                    <div className="text-xs font-mono uppercase text-slate-500 font-bold">Primary Machinery / System:</div>
                    <div className="text-sm font-bold text-slate-900">{cap.machinery}</div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase text-slate-800 font-bold">Key Specifications & Quality Controls:</div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                      {cap.keySpecs.map((spec, sIdx) => (
                        <li key={sIdx} className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-[#081726] flex-shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Imagery Column */}
              <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 shadow-md">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quote Banner */}
      <div className="bg-[#081726] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold">Have Specific Machinery or Substrate Requirements?</h3>
            <p className="text-xs sm:text-sm text-slate-300">Consult with our packaging engineers to tailor barrier layers and machine runnability.</p>
          </div>
          <button
            onClick={onOpenRFQ}
            className="bg-white hover:bg-slate-100 text-[#081726] px-8 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            REQUEST A QUOTE
          </button>
        </div>
      </div>
    </div>
  );
};
