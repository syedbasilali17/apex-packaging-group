import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { NavigationTab } from '../../types';

interface CorporateIntroProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const CorporateIntro: React.FC<CorporateIntroProps> = ({ onNavigate }) => {
  return (
    <section className="w-full bg-white py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#081726] font-bold">
                <span className="w-6 h-[1.5px] bg-[#081726]"></span>
                <span>About Combine Packages</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] font-sans">
                BUILT ON EXPERTISE. DRIVEN BY INNOVATION.
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Combine Packages is a dedicated manufacturing partner providing comprehensive flexible packaging solutions to leading brands across food, beverage, pharmaceutical, agriculture, personal care, and industrial sectors.
              </p>
              <p>
                With advanced conversion technologies, precision rotogravure and flexographic printing, and solvent-free lamination capabilities, we engineer barrier packaging structures that guarantee product integrity, shelf-life extension, and consistent machine runnability.
              </p>
              <p>
                Our operational philosophy integrates rigorous quality management with continuous investment in human capital and sustainable materials research, empowering our customers with dependable supply continuity and packaging excellence.
              </p>
            </div>

            {/* Key Editorial Strengths */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-slate-800">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#081726] flex-shrink-0" />
                <span>Engineered Multi-Layer Barrier Films</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#081726] flex-shrink-0" />
                <span>High-Definition Multi-Color Printing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#081726] flex-shrink-0" />
                <span>Solvent-Free Precision Lamination</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#081726] flex-shrink-0" />
                <span>Stringent In-House Quality Testing</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center space-x-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b-2 border-[#081726] pb-1 transition-all group cursor-pointer"
              >
                <span>LEARN MORE ABOUT US</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Large Manufacturing Image */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-slate-100 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=85"
                  alt="Combine Packages Modern Manufacturing Floor"
                  className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#081726] text-white p-6 hidden sm:block max-w-xs shadow-lg">
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#B8860B] font-bold">Manufacturing Standard</div>
                <div className="text-sm font-bold text-slate-100 pt-1">Precision Conversion & Barrier Packaging</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
