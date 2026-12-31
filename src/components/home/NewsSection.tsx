import React from 'react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { NEWS_STORIES } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface NewsSectionProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onNavigate }) => {
  const featuredStory = NEWS_STORIES[0];
  const supportingStories = NEWS_STORIES.slice(1, 3);

  return (
    <section className="w-full bg-[#F8F9FA] py-24 lg:py-32 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-300 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#081726] font-bold">
              <span className="w-6 h-[1.5px] bg-[#081726]"></span>
              <span>Corporate News & Updates</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              NEWS & MEDIA
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Stay informed on our latest operational milestones, sustainable material innovations, and corporate developments.
            </p>
          </div>

          <button
            onClick={() => onNavigate('investors-media')}
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border-b-2 border-[#081726] pb-1 transition-all group cursor-pointer flex-shrink-0"
          >
            <span>VIEW ALL MEDIA & RELEASES</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 1 Large Featured Story + 2 Smaller Supporting Stories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* 1 Large Featured Story (7 Cols) */}
          {featuredStory && (
            <div 
              onClick={() => onNavigate('investors-media')}
              className="lg:col-span-7 bg-white border border-slate-200 overflow-hidden group cursor-pointer hover:border-slate-400 transition-all shadow-xs space-y-6"
            >
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src={featuredStory.image}
                  alt={featuredStory.title}
                  className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700"
                />
              </div>

              <div className="p-8 space-y-4">
                <div className="flex items-center space-x-4 text-xs font-mono text-slate-500">
                  <span className="text-[#081726] font-bold uppercase bg-slate-100 px-2 py-0.5">
                    {featuredStory.category}
                  </span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{featuredStory.date}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{featuredStory.readTime}</span>
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#081726]">
                  {featuredStory.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {featuredStory.summary}
                </p>

                <div className="pt-2">
                  <span className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#081726] group-hover:translate-x-1 transition-transform">
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 2 Smaller Supporting Stories (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold border-b border-slate-200 pb-2">
              Recent Highlights
            </div>

            <div className="space-y-6 divide-y divide-slate-200">
              {supportingStories.map((story) => (
                <div
                  key={story.id}
                  onClick={() => onNavigate('investors-media')}
                  className="pt-6 first:pt-0 space-y-3 group cursor-pointer"
                >
                  <div className="flex items-center space-x-3 text-xs font-mono text-slate-500">
                    <span className="text-[#081726] font-bold uppercase bg-slate-100 px-2 py-0.5">
                      {story.category}
                    </span>
                    <span>{story.date}</span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-[#081726] transition-colors">
                    {story.title}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {story.summary}
                  </p>

                  <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#081726] pt-1">
                    <span>Read More</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
