import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { MAJOR_PRODUCT_CATEGORIES } from '../../data/companyData';
import { NavigationTab, ProductItem } from '../../types';

interface SolutionsShowcaseProps {
  onNavigate: (tab: NavigationTab) => void;
  onSelectProduct?: (product: ProductItem) => void;
  onRequestQuote?: (productTitle: string) => void;
}

export const SolutionsShowcase: React.FC<SolutionsShowcaseProps> = ({ onNavigate }) => {
  return (
    <section className="w-full bg-white py-24 lg:py-32 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#081726] font-bold">
              <span className="w-6 h-[1.5px] bg-[#081726]"></span>
              <span>Portfolio & Product Formats</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              OUR PRODUCTS
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Engineered packaging structures manufactured to provide barrier security, mechanical strength, and aesthetic appeal across multiple industrial applications.
            </p>
          </div>

          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b-2 border-[#081726] pb-1 transition-all group cursor-pointer flex-shrink-0"
          >
            <span>VIEW COMPLETE PRODUCT RANGE</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 Major Categories in 2x2 Clean Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {MAJOR_PRODUCT_CATEGORIES.map((cat) => (
            <div 
              key={cat.id}
              className="space-y-6 flex flex-col justify-between group"
            >
              <div className="space-y-6">
                {/* Large Clean Image */}
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700"
                  />
                </div>

                {/* Category Info */}
                <div className="space-y-3">
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight uppercase">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Applications List */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-xs font-mono uppercase text-slate-500 font-bold">
                    Primary Applications:
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                    {cat.applications.map((app, aIdx) => (
                      <div key={aIdx} className="flex items-center space-x-1.5">
                        <Check className="w-3.5 h-3.5 text-[#081726] flex-shrink-0" />
                        <span>{app}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Editorial Explore Link */}
              <div className="pt-4 border-t border-slate-200">
                <button
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] transition-colors cursor-pointer group-hover:translate-x-1 duration-200"
                >
                  <span>{cat.linkText}</span>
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
