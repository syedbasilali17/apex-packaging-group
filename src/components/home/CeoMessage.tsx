import React from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface CeoMessageProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const CeoMessage: React.FC<CeoMessageProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 lg:py-24 bg-[#F8F9FA] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left: Large Corporate Executive Portrait (5 cols) */}
          <div className="lg:col-span-5 relative bg-slate-900 h-full min-h-[380px] lg:min-h-[460px]">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
              alt="Chief Executive Officer"
              className="w-full h-full object-cover object-top opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="text-[11px] font-mono text-amber-300 font-bold uppercase tracking-wider">
                Leadership Statement
              </div>
              <div className="text-lg font-bold text-white">
                [CLIENT TO PROVIDE CEO NAME]
              </div>
              <div className="text-xs text-slate-300">
                Chief Executive Officer & Managing Director
              </div>
            </div>
          </div>

          {/* Right: Editorial Leadership Message (7 cols) */}
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                <Quote className="w-4 h-4 text-amber-500" />
                <span>Executive Perspective</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                &ldquo;Building Resilient Industrial Partnerships Through Quality & Sustainability&rdquo;
              </h2>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                &ldquo;For over four decades, our foundational compass has remained unchanged: to empower our clients with packaging solutions that protect food security, ensure pharmaceutical sterility, and enhance global export competitiveness. Packaging is the frontline of modern consumer trust.&rdquo;
              </p>
              <p>
                &ldquo;As global supply chains confront climate urgency and rising raw material volatility, Apex Packaging is accelerating investments in European co-extrusion technologies, rooftop solar energy, and closed-loop solvent recovery. Our mission is to lead Pakistan&apos;s manufacturing sector toward circular, sustainable prosperity.&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-bold text-slate-900 text-sm">
                  [CLIENT TO PROVIDE CEO NAME]
                </div>
                <div className="text-xs text-slate-500">
                  Chief Executive Officer • {COMPANY_INFO.name}
                </div>
              </div>

              <button
                onClick={() => onNavigate('about-leadership')}
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0B2545] hover:text-[#134074] transition-colors uppercase tracking-wider group cursor-pointer"
              >
                <span>View Board of Directors & Governance</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
