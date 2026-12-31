import React from 'react';
import { Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface TopBarProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onNavigate, onOpenRFQ }) => {
  return (
    <div className="hidden lg:block bg-[#081726] text-slate-300 text-xs font-medium border-b border-[#142A45]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
        {/* Left: Brand Identity & Hours */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-white font-mono text-[11px] uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#B8860B]"></span>
            <span className="font-bold">{COMPANY_INFO.name}</span>
            <span className="text-slate-400 font-normal">| Packaging Manufacturer</span>
          </div>

          <div className="h-3 w-px bg-white/20"></div>

          <div className="flex items-center space-x-2 text-slate-300 text-[11px]">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{COMPANY_INFO.hours}</span>
          </div>
        </div>

        {/* Right: Contact & Fast Actions */}
        <div className="flex items-center space-x-6 text-[11px]">
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`}
            className="flex items-center space-x-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#B8860B]" />
            <span className="font-mono">{COMPANY_INFO.phone}</span>
          </a>

          <div className="h-3 w-px bg-white/20"></div>

          <a
            href={`mailto:${COMPANY_INFO.salesEmail}`}
            className="flex items-center space-x-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>{COMPANY_INFO.salesEmail}</span>
          </a>

          <div className="h-3 w-px bg-white/20"></div>

          <button
            onClick={onOpenRFQ}
            className="text-white hover:text-amber-200 font-bold uppercase tracking-wider transition-colors cursor-pointer text-[11px]"
          >
            REQUEST A QUOTE
          </button>
        </div>
      </div>
    </div>
  );
};
