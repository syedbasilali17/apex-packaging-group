import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { QUALITY_PRINCIPLES } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface QualityAssuranceProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const QualityAssurance: React.FC<QualityAssuranceProps> = ({ onNavigate }) => {
  return (
    <section className="w-full bg-white py-24 lg:py-32 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#081726] font-bold">
            <span className="w-6 h-[1.5px] bg-[#081726]"></span>
            <span>Compliance & Standards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            QUALITY ASSURANCE & CERTIFICATIONS
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Quality is embedded across every phase of our manufacturing lifecycle, from raw polymer inspection and color measurement to hermetic seal validation and batch testing.
          </p>
        </div>

        {/* 60/40 Editorial Layout with Large Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Image */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-slate-100 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=85"
                  alt="Combine Packages Quality Laboratory Testing"
                  className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-700"
                />
              </div>
              <div className="mt-4 p-4 bg-slate-50 border border-slate-200">
                <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-700 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#081726]" />
                  <span>Quality Assurance Standard</span>
                </div>
                <div className="text-xs text-slate-500 pt-1 font-mono">
                  [CLIENT TO PROVIDE CERTIFICATIONS]
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Principles & Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Analytical Testing & Production Controls
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our in-house laboratories verify physical barrier performance, seal strength, and print registration, ensuring zero defects and full compliance with industrial specifications.
              </p>
            </div>

            {/* Principles List */}
            <div className="space-y-4 pt-2">
              {QUALITY_PRINCIPLES.map((principle, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#081726] flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="text-sm font-bold text-slate-900">{principle.title}</div>
                    <div className="text-xs text-slate-600 leading-relaxed">{principle.description}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={() => onNavigate('quality')}
                className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b border-[#081726] pb-1 transition-all group cursor-pointer"
              >
                <span>EXPLORE QUALITY & TESTING PROTOCOLS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
