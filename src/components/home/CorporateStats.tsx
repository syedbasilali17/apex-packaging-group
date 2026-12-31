import React from 'react';
import { CORPORATE_STATS } from '../../data/companyData';

export const CorporateStats: React.FC = () => {
  return (
    <section className="w-full bg-[#F8F9FA] py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-300">
          {CORPORATE_STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className={`py-6 md:py-4 ${idx !== 0 ? 'md:pl-8' : ''} ${idx !== CORPORATE_STATS.length - 1 ? 'md:pr-8' : ''} space-y-2`}
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-mono text-[#081726] tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 font-sans">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 font-normal leading-normal">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
