import React from 'react';
import { ShieldCheck, CheckCircle2, Award, FileText, ArrowRight } from 'lucide-react';
import { QUALITY_PRINCIPLES } from '../data/companyData';
import { NavigationTab } from '../types';

interface QualityPageProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const QualityPage: React.FC<QualityPageProps> = ({ onNavigate, onOpenRFQ }) => {
  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Standards & Compliance</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              QUALITY ASSURANCE & CERTIFICATIONS
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Continuous analytical testing, in-process optical inspection, and rigorous standard operating procedures ensure that every roll and pouch meets client specifications.
            </p>
          </div>
        </div>
      </section>

      {/* Main Quality Narrative */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {/* Editorial 50/50 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                Laboratory Rigor
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                In-House Analytical & Barrier Testing
              </h2>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Our quality assurance protocols begin with incoming raw polymer qualification and extend through extrusion, rotogravure printing register validation, solvent-free lamination bond testing, and automated pouch seal integrity analysis.
            </p>

            <div className="space-y-4 pt-2">
              {QUALITY_PRINCIPLES.map((principle, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#081726] flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="text-sm font-bold text-slate-900">{principle.title}</div>
                    <div className="text-xs text-slate-600 leading-relaxed">{principle.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-slate-100 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80"
                alt="Quality Assurance Laboratory"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Certifications Section */}
        <div className="bg-white p-8 sm:p-12 border border-slate-200 space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
              Compliance & Accreditations
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              Certifications & Audits
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Combine Packages operates under systematic quality and hygiene control systems.
            </p>
          </div>

          {/* Clean Placeholder without fake codes */}
          <div className="p-6 bg-slate-50 border border-dashed border-slate-300 text-center space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold">
              Formal Certifications & Accreditations
            </div>
            <div className="text-sm font-mono text-slate-600">
              [CLIENT TO PROVIDE CERTIFICATIONS]
            </div>
            <p className="text-xs text-slate-500 max-w-md mx-auto pt-2">
              For copies of third-party audit reports, food-contact compliance declarations, or Certificate of Analysis (CoA) documentation for specific production batches, please contact our quality department.
            </p>
          </div>

          <div className="pt-4 flex justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-[#081726] hover:bg-[#152E4D] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              CONTACT QUALITY DEPARTMENT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
