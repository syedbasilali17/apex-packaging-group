import React from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  Linkedin, 
  Globe,
  Award
} from 'lucide-react';
import { COMPANY_INFO, MAJOR_PRODUCT_CATEGORIES, INDUSTRIES_SERVED, BUSINESS_DIVISIONS } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface FooterProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenRFQ }) => {
  return (
    <footer className="w-full bg-[#081726] text-white border-t border-[#142A45]">
      {/* Top Banner Strip */}
      <div className="border-b border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight uppercase">
              Partner with Combine Packages for Industrial Packaging Excellence
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              High-barrier flexible packaging, precision multi-color printing, and custom pouch conversion.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenRFQ}
              className="bg-white hover:bg-slate-100 text-[#081726] px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-md"
            >
              REQUEST A QUOTE
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="border border-white/40 hover:border-white text-white px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              CONTACT SALES
            </button>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Corporate Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 lg:gap-8">
          {/* Col 1: Company Profile */}
          <div className="col-span-2 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white text-[#081726] flex items-center justify-center font-mono font-bold text-sm">
                  CP
                </div>
                <div className="text-base font-extrabold uppercase tracking-tight text-white">
                  COMBINE PACKAGES
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                Combine Packages is a professional flexible packaging manufacturer delivering high-quality packaging solutions designed for performance, reliability and evolving industry needs.
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 font-mono">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#B8860B] flex-shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.headquarters}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#B8860B] flex-shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#B8860B] flex-shrink-0" />
                <span>{COMPANY_INFO.salesEmail}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Business Divisions */}
          <div className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#B8860B] font-bold">
              Business
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {BUSINESS_DIVISIONS.map((div) => (
                <li key={div.id}>
                  <button
                    onClick={() => onNavigate('businesses')}
                    className="hover:text-white transition-colors text-left"
                  >
                    {div.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate('capabilities')}
                  className="hover:text-white transition-colors text-left"
                >
                  Technical Capabilities
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#B8860B] font-bold">
              Products
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {MAJOR_PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate('products')}
                    className="hover:text-white transition-colors text-left"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Industries */}
          <div className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#B8860B] font-bold">
              Industries
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {INDUSTRIES_SERVED.slice(0, 5).map((ind) => (
                <li key={ind.id}>
                  <button
                    onClick={() => onNavigate('industries')}
                    className="hover:text-white transition-colors text-left"
                  >
                    {ind.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Governance & Links */}
          <div className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#B8860B] font-bold">
              Corporate
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quality')} className="hover:text-white transition-colors">
                  Quality Assurance
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('sustainability')} className="hover:text-white transition-colors">
                  Sustainability
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('careers')} className="hover:text-white transition-colors">
                  Careers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('investors-media')} className="hover:text-white transition-colors">
                  Media & News
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="border-t border-white/10 py-6 bg-[#050F1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Combine Packages. All rights reserved.
          </div>

          <div className="flex items-center space-x-6 text-[11px]">
            <span className="hover:text-slate-200 cursor-pointer">Corporate Governance</span>
            <span className="hover:text-slate-200 cursor-pointer">Quality Policy</span>
            <span className="hover:text-slate-200 cursor-pointer">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
