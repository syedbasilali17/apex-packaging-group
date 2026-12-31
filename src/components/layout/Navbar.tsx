import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Search, 
  ChevronDown, 
  Building2, 
  Layers, 
  Factory, 
  ShieldCheck, 
  Globe, 
  FileText, 
  Users, 
  PhoneCall, 
  ArrowRight
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface NavbarProps {
  currentTab: NavigationTab;
  onNavigate: (tab: NavigationTab) => void;
  onOpenSearch: () => void;
  onOpenRFQ: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onNavigate,
  onOpenSearch,
  onOpenRFQ
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [businessDropdownOpen, setBusinessDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; tab: NavigationTab }[] = [
    { label: 'HOME', tab: 'home' },
    { label: 'ABOUT US', tab: 'about' },
    { label: 'BUSINESS', tab: 'businesses' },
    { label: 'PRODUCTS', tab: 'products' },
    { label: 'INDUSTRIES', tab: 'industries' },
    { label: 'CAPABILITIES', tab: 'capabilities' },
    { label: 'SUSTAINABILITY', tab: 'sustainability' },
    { label: 'QUALITY', tab: 'quality' },
    { label: 'CAREERS', tab: 'careers' },
    { label: 'MEDIA', tab: 'investors-media' },
    { label: 'CONTACT', tab: 'contact' },
  ];

  const handleNavClick = (tab: NavigationTab) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
    setAboutDropdownOpen(false);
    setBusinessDropdownOpen(false);
  };

  return (
    <header 
      className={`sticky top-0 z-40 w-full transition-all duration-200 bg-white ${
        isScrolled ? 'shadow-sm border-b border-slate-200 py-3' : 'border-b border-slate-200 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Corporate Brand Identity */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            {/* Geometric Corporate Logo Emblem */}
            <div className="w-9 h-9 bg-[#081726] flex items-center justify-center text-white font-bold font-mono text-base tracking-tighter">
              CP
            </div>
            
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 font-sans uppercase">
                COMBINE PACKAGES
              </span>
              <span className="text-[9px] font-mono tracking-widest uppercase text-slate-500 font-semibold">
                PACKAGING MANUFACTURER
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-5 text-xs font-bold tracking-wider uppercase text-slate-700">
            {navItems.map((item) => {
              const isActive = currentTab === item.tab || (item.tab === 'about' && currentTab.startsWith('about'));

              return (
                <button
                  key={item.tab}
                  onClick={() => handleNavClick(item.tab)}
                  className={`py-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#081726] border-b-2 border-[#081726]'
                      : 'hover:text-[#081726] hover:border-b-2 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & RFQ Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 hover:text-[#081726] hover:bg-slate-100 transition-colors cursor-pointer"
              title="Search Website & Catalog"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenRFQ}
              className="bg-[#081726] hover:bg-[#152E4D] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs"
            >
              REQUEST A QUOTE
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center space-x-2">
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 hover:text-slate-900"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-800 hover:text-slate-900"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-8 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.tab}
                onClick={() => handleNavClick(item.tab)}
                className={`w-full text-left px-3 py-2.5 text-xs font-bold uppercase tracking-wider ${
                  currentTab === item.tab ? 'bg-slate-100 text-[#081726]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRFQ();
              }}
              className="w-full bg-[#081726] text-white py-3 text-xs font-bold uppercase tracking-wider text-center"
            >
              REQUEST A QUOTE
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
