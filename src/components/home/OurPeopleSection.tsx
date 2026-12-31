import React from 'react';
import { ArrowRight, Users, Award, TrendingUp } from 'lucide-react';
import { NavigationTab } from '../../types';

interface OurPeopleSectionProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const OurPeopleSection: React.FC<OurPeopleSectionProps> = ({ onNavigate }) => {
  return (
    <section className="w-full bg-white py-24 lg:py-32 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#081726] font-bold">
            <span className="w-6 h-[1.5px] bg-[#081726]"></span>
            <span>Human Capital & Culture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            OUR PEOPLE
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Our experienced team of polymer engineers, printing technicians, quality analysts, and operational staff are the foundation of our manufacturing excellence and customer trust.
          </p>
        </div>

        {/* 60/40 Editorial Layout with Corporate Team Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: People & Culture Focus */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-100 text-[#081726] flex-shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">Technical Expertise & Mastery</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Our machine operators and process engineers undergo continuous training on advanced multi-color presses and barrier conversion technologies.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-100 text-[#081726] flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">Culture of Safety & Precision</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    A strong commitment to zero-harm workplace safety, environmental hygiene, and continuous standard operating procedure (SOP) refinement.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-100 text-[#081726] flex-shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">Continuous Growth & Career Development</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    We foster an inclusive industrial environment offering long-term career progression, mentorship, and professional development.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('careers')}
                className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b border-[#081726] pb-1 transition-all group cursor-pointer"
              >
                <span>JOIN OUR TEAM & VIEW CAREERS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Corporate People Imagery */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-slate-100 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85"
                alt="Combine Packages Engineering & Operational Team"
                className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
