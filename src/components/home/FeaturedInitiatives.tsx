import React from 'react';
import { ArrowRight, Sparkles, Cpu, Users, Award } from 'lucide-react';
import { NavigationTab } from '../../types';

interface FeaturedInitiativesProps {
  onNavigate: (tab: NavigationTab) => void;
}

const INITIATIVES = [
  {
    category: "TECHNOLOGICAL INNOVATION",
    title: "High-Speed Automated Robotic Slitting & Inspection",
    description: "Modernizing downstream converting with camera-guided web defect detection and automated robotic reel handling, reducing turn-around times by 35%.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    action: 'capabilities' as NavigationTab
  },
  {
    category: "CIRCULAR POLYMERS",
    title: "Down-Gauging Barrier Films Without Sacrificing Shelf Life",
    description: "Proprietary polymer rheology adjustments achieving up to 20% resin reduction while maintaining strict oxygen and moisture vapor barriers.",
    image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80",
    action: 'sustainability' as NavigationTab
  },
  {
    category: "COMMUNITY ENGAGEMENT",
    title: "Vocational Apprenticeship & Clean Water Initiative",
    description: "Supplying over 25,000 community residents with purified drinking water and providing specialized packaging operator apprenticeships for regional youth.",
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=800&q=80",
    action: 'sustainability' as NavigationTab
  },
  {
    category: "GOVERNANCE & STANDARDS",
    title: "Statutory ESG Disclosures & Transparent Corporate Reporting",
    description: "Full compliance with Pakistan Stock Exchange (PSX) sustainability reporting guidelines and international Global Reporting Initiative (GRI) standards.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    action: 'investors-media' as NavigationTab
  }
];

export const FeaturedInitiatives: React.FC<FeaturedInitiativesProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0B2545] mb-2">
              <span className="w-6 h-0.5 bg-[#0B2545]"></span>
              <span>Corporate Spotlight</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured Corporate Initiatives
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md">
            Editorial highlights illustrating our commitment to industrial innovation, clean manufacturing energy, and societal advancement.
          </p>
        </div>

        {/* 4-Card Annual Report Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIATIVES.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F8F9FA] rounded-xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="h-44 relative overflow-hidden bg-slate-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-[#0B2545] text-amber-300 text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                    {item.category}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0B2545] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => onNavigate(item.action)}
                  className="w-full py-2 bg-white hover:bg-[#0B2545] hover:text-white text-[#0B2545] border border-slate-200 rounded text-xs font-semibold tracking-wide transition-colors flex items-center justify-center space-x-1 cursor-pointer shadow-2xs"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
