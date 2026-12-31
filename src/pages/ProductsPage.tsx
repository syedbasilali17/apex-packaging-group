import React, { useState } from 'react';
import { Search, ArrowRight, Check, FileText } from 'lucide-react';
import { MAJOR_PRODUCT_CATEGORIES, PRODUCTS_CATALOG } from '../data/companyData';
import { NavigationTab, ProductItem } from '../types';

interface ProductsPageProps {
  onNavigate: (tab: NavigationTab) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenRFQ: (productTitle?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenRFQ
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Flexible Packaging', 'Laminated Packaging', 'Pouches & Sachets', 'Films / Rolls'];

  const filteredProducts = PRODUCTS_CATALOG.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.technicalSpecs.substrate.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Packaging Portfolio</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              OUR PRODUCTS
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              High-performance flexible packaging films, multi-layer barrier laminates, stand-up pouches, and custom rollstock engineered for reliable machine runnability and maximum barrier protection.
            </p>
          </div>
        </div>
      </section>

      {/* Major Category Showcase (Editorial Overview) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <div className="space-y-12">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
              Core Categories
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Major Product Divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {MAJOR_PRODUCT_CATEGORIES.map((cat) => (
              <div 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.title)}
                className="bg-white border border-slate-200 p-6 space-y-4 cursor-pointer hover:border-slate-400 transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-900 uppercase">{cat.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{cat.description}</p>
                <span className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#081726]">
                  <span>Filter Products</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search and Filter Strip */}
      <div className="sticky top-[65px] z-30 bg-white border-b border-slate-200 shadow-xs py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex space-x-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#081726] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search specifications, substrates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs border border-slate-300 bg-white focus:outline-hidden focus:ring-1 focus:ring-[#081726]"
            />
          </div>
        </div>
      </div>

      {/* Product Catalog (Large Editorial Cards) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-slate-200 p-8 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                    {product.category} • {product.subCategory}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {product.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Substrate & Barrier Specs */}
                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-700">
                  <div className="flex items-center justify-between py-1 border-b border-slate-100">
                    <span className="font-bold text-slate-900 font-mono uppercase">Typical Substrate:</span>
                    <span className="font-mono">{product.technicalSpecs.substrate}</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-slate-100">
                    <span className="font-bold text-slate-900 font-mono uppercase">Thickness:</span>
                    <span className="font-mono">{product.technicalSpecs.thicknessRange}</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-slate-100">
                    <span className="font-bold text-slate-900 font-mono uppercase">Print Tech:</span>
                    <span>{product.technicalSpecs.printingTechnology}</span>
                  </div>
                </div>

                {/* Applications */}
                <div className="space-y-1.5">
                  <div className="text-xs font-mono uppercase text-slate-500 font-bold">Applications:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.technicalSpecs.applications.map((app, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-700 text-[11px] px-2 py-0.5">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <button
                  onClick={() => onSelectProduct(product)}
                  className="text-xs font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] flex items-center space-x-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Technical Specs</span>
                </button>

                <button
                  onClick={() => onOpenRFQ(product.title)}
                  className="bg-[#081726] hover:bg-[#152E4D] text-white px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Request Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
