import React, { useState } from 'react';
import { 
  Building2, 
  History, 
  Users, 
  ShieldCheck, 
  Target, 
  Compass, 
  CheckCircle2, 
  Factory, 
  ArrowRight,
  Award
} from 'lucide-react';
import { COMPANY_INFO, CORPORATE_STATS, SUSTAINABILITY_PILLARS } from '../data/companyData';
import { NavigationTab } from '../types';

interface AboutPageProps {
  initialSubTab?: 'story' | 'profile' | 'leadership' | 'values';
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  initialSubTab = 'profile',
  onNavigate,
  onOpenRFQ
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'story' | 'leadership' | 'values'>(initialSubTab);

  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>About Combine Packages</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              BUILT ON EXPERTISE. DRIVEN BY INNOVATION.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Combine Packages is a professional flexible packaging manufacturer delivering high-quality packaging solutions designed for performance, reliability and evolving industry needs.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Sub-Navigation */}
      <div className="sticky top-[65px] z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-6 overflow-x-auto py-4 text-xs font-bold uppercase tracking-wider">
            {[
              { id: 'profile', label: 'Company Overview' },
              { id: 'story', label: 'Manufacturing Heritage' },
              { id: 'values', label: 'Mission & Vision' },
              { id: 'leadership', label: 'People & Operations' }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-1 transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'text-[#081726] border-b-2 border-[#081726]'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Tab 1: Company Profile */}
        {activeTab === 'profile' && (
          <div className="space-y-16 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                    Manufacturing Excellence
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    High-Performance Flexible Packaging Partner
                  </h2>
                </div>

                <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Combine Packages is an established packaging manufacturer based in Lahore, Pakistan. We specialize in the conversion of high-barrier multi-layer films, multi-color rotogravure printing, solvent-free lamination, and automated pouch fabrication.
                  </p>
                  <p>
                    Our integrated facilities support FMCG leaders, pharmaceuticals, agricultural producers, and industrial enterprises with tailored barrier solutions that extend product shelf life and ensure structural reliability during distribution.
                  </p>
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-800 font-medium">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#081726]" />
                    <span>Multi-Color Printing Technology</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#081726]" />
                    <span>Solvent-Less Lamination Systems</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#081726]" />
                    <span>Barrier Pouch & Sachet Conversion</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#081726]" />
                    <span>In-House Quality Laboratory</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80"
                    alt="Combine Packages Conversion Plant"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Corporate Stats */}
            <div className="bg-white p-8 border border-slate-200">
              <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                {CORPORATE_STATS.map((stat, idx) => (
                  <div key={idx} className={`py-4 ${idx !== 0 ? 'md:pl-6' : ''} space-y-1`}>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#081726]">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Heritage */}
        {activeTab === 'story' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="max-w-3xl space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                Heritage & Track Record
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Two Decades of Continuous Growth & Technical Evolution
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                From our inception, Combine Packages has invested in precision converting machinery, skilled technical workforce training, and quality control systems to serve the expanding Pakistani packaging sector.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
              <div className="bg-white p-6 border border-slate-200 space-y-3">
                <div className="text-2xl font-bold font-mono text-[#081726]">Foundational Stage</div>
                <h3 className="text-sm font-bold text-slate-900">Establishment & Extrusion</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Initiated operations with focused film extrusion and slitting capabilities, catering to regional commercial food and consumer converters.
                </p>
              </div>

              <div className="bg-white p-6 border border-slate-200 space-y-3">
                <div className="text-2xl font-bold font-mono text-[#081726]">Expansion Stage</div>
                <h3 className="text-sm font-bold text-slate-900">Printing & Solvent-Less Lamination</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Commissioned high-speed rotogravure printing presses and multi-substrate lamination lines to meet rising demand for printed barrier laminates.
                </p>
              </div>

              <div className="bg-white p-6 border border-slate-200 space-y-3">
                <div className="text-2xl font-bold font-mono text-[#081726]">Modern Era</div>
                <h3 className="text-sm font-bold text-slate-900">Pouch Making & Sustainable Substrates</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Integrated automated stand-up pouch making, cleanroom testing, and recyclable mono-material development for circular packaging.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Mission & Vision */}
        {activeTab === 'values' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 border border-slate-200 space-y-4">
                <div className="p-3 bg-slate-100 text-[#081726] w-fit">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Our Corporate Mission</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To provide dependable, high-integrity flexible packaging solutions that protect our customers&apos; products, enhance shelf appeal, and contribute to industrial progress through technological excellence.
                </p>
              </div>

              <div className="bg-white p-8 border border-slate-200 space-y-4">
                <div className="p-3 bg-slate-100 text-[#081726] w-fit">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Our Strategic Vision</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To be recognized as a premier flexible packaging partner in Pakistan, respected for engineering precision, operational integrity, customer dedication, and sustainable practices.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: People & Operations */}
        {activeTab === 'leadership' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                Human Capital & Management
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Our Skilled Workforce & Operations
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Combine Packages is powered by experienced production supervisors, printing technologists, polymer engineers, and quality specialists dedicated to flawless execution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 border border-slate-200 space-y-3">
                <Users className="w-6 h-6 text-[#081726]" />
                <h3 className="text-base font-bold text-slate-900">Technical Team</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Experienced press operators, chemical technologists, and machine mechanics managing continuous three-shift operations.
                </p>
              </div>

              <div className="bg-white p-6 border border-slate-200 space-y-3">
                <ShieldCheck className="w-6 h-6 text-[#081726]" />
                <h3 className="text-base font-bold text-slate-900">Quality Assurance Staff</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Independent laboratory specialists performing continuous batch checks, seal tests, and barrier parameter validation.
                </p>
              </div>

              <div className="bg-white p-6 border border-slate-200 space-y-3">
                <Factory className="w-6 h-6 text-[#081726]" />
                <h3 className="text-base font-bold text-slate-900">Client Service Desk</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dedicated commercial coordinators ensuring seamless order tracking, inventory buffers, and timely dispatch.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
