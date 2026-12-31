import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight, Layers, Factory, FileText } from 'lucide-react';
import { 
  PRODUCTS_CATALOG, 
  MANUFACTURING_CAPABILITIES, 
  INDUSTRIES_SERVED, 
  BUSINESS_DIVISIONS, 
  NEWS_STORIES,
  ANNUAL_REPORTS_ARCHIVE
} from '../../data/companyData';
import { NavigationTab, ProductItem } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: NavigationTab) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectProduct
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return { products: [], capabilities: [], industries: [], news: [], reports: [] };

    const q = searchTerm.toLowerCase();

    return {
      products: PRODUCTS_CATALOG.filter(
        p => p.title.toLowerCase().includes(q) || 
             p.category.toLowerCase().includes(q) || 
             p.description.toLowerCase().includes(q) ||
             p.technicalSpecs.substrate.toLowerCase().includes(q)
      ),
      capabilities: MANUFACTURING_CAPABILITIES.filter(
        c => c.title.toLowerCase().includes(q) || 
             c.category.toLowerCase().includes(q) || 
             c.description.toLowerCase().includes(q)
      ),
      industries: INDUSTRIES_SERVED.filter(
        i => i.name.toLowerCase().includes(q) || 
             i.description.toLowerCase().includes(q)
      ),
      news: NEWS_STORIES.filter(
        n => n.title.toLowerCase().includes(q) || 
             n.category.toLowerCase().includes(q)
      ),
      reports: ANNUAL_REPORTS_ARCHIVE.filter(
        r => r.title.toLowerCase().includes(q) || 
             r.category.toLowerCase().includes(q)
      )
    };
  }, [searchTerm]);

  if (!isOpen) return null;

  const totalResults = 
    searchResults.products.length + 
    searchResults.capabilities.length + 
    searchResults.industries.length + 
    searchResults.news.length + 
    searchResults.reports.length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24 animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 max-w-3xl w-full overflow-hidden text-slate-800 shadow-2xl">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-slate-200 flex items-center space-x-4">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            placeholder="Search products, substrates, capabilities, industries, or announcements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-sm sm:text-base text-slate-900 focus:outline-hidden bg-transparent"
          />
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-6">
          {searchTerm.trim() === '' ? (
            <div className="text-center py-12 space-y-3">
              <p className="text-xs font-mono uppercase text-slate-400">
                Type keywords like &quot;barrier&quot;, &quot;stand-up pouch&quot;, &quot;retort&quot;, &quot;printing&quot;, or &quot;pharmaceutical&quot;
              </p>
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="text-sm font-bold text-slate-700">No results found for &quot;{searchTerm}&quot;</p>
              <p className="text-xs text-slate-500">Try searching for generic terms such as film, foil, laminate, or pouch.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Products */}
              {searchResults.products.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                    Products ({searchResults.products.length})
                  </div>
                  <div className="space-y-2">
                    {searchResults.products.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          onClose();
                          onSelectProduct(p);
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900">{p.title}</div>
                          <div className="text-[11px] text-slate-500">{p.category} • {p.technicalSpecs.substrate}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Capabilities */}
              {searchResults.capabilities.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                    Capabilities ({searchResults.capabilities.length})
                  </div>
                  <div className="space-y-2">
                    {searchResults.capabilities.map((c) => (
                      <div
                        key={c.id}
                        onClick={() => {
                          onClose();
                          onNavigate('capabilities');
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900">{c.title}</div>
                          <div className="text-[11px] text-slate-500">{c.category} • {c.machinery}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Industries */}
              {searchResults.industries.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                    Industries ({searchResults.industries.length})
                  </div>
                  <div className="space-y-2">
                    {searchResults.industries.map((i) => (
                      <div
                        key={i.id}
                        onClick={() => {
                          onClose();
                          onNavigate('industries');
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900">{i.name}</div>
                          <div className="text-[11px] text-slate-500">{i.tagline}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
