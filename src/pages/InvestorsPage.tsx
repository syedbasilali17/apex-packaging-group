import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Calendar, 
  Newspaper, 
  ArrowRight,
  Clock
} from 'lucide-react';
import { COMPANY_INFO, NEWS_STORIES, ANNUAL_REPORTS_ARCHIVE } from '../data/companyData';
import { NavigationTab } from '../types';

interface InvestorsPageProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const InvestorsPage: React.FC<InvestorsPageProps> = ({ onNavigate, onOpenRFQ }) => {
  const [activeTab, setActiveTab] = useState<'news' | 'reports'>('news');

  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Corporate Communications</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              MEDIA & CORPORATE PUBLICATIONS
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Official company announcements, material innovation updates, operational highlights, and corporate governance documentation.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Sub-Navigation */}
      <div className="sticky top-[65px] z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-6 py-4 text-xs font-bold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab('news')}
              className={`pb-1 transition-all cursor-pointer ${
                activeTab === 'news'
                  ? 'text-[#081726] border-b-2 border-[#081726]'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              News & Press Releases
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`pb-1 transition-all cursor-pointer ${
                activeTab === 'reports'
                  ? 'text-[#081726] border-b-2 border-[#081726]'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Publications & Reports Archive
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {activeTab === 'news' ? (
          <div className="space-y-12">
            {/* Featured Story (1 Large) */}
            {NEWS_STORIES[0] && (
              <div className="bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8">
                <div className="lg:col-span-6 aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={NEWS_STORIES[0].image}
                    alt={NEWS_STORIES[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center space-x-3 text-xs font-mono text-slate-500">
                    <span className="text-[#081726] font-bold uppercase bg-slate-100 px-2 py-0.5">
                      {NEWS_STORIES[0].category}
                    </span>
                    <span>{NEWS_STORIES[0].date}</span>
                    <span>• {NEWS_STORIES[0].readTime}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                    {NEWS_STORIES[0].title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {NEWS_STORIES[0].content}
                  </p>
                </div>
              </div>
            )}

            {/* Supporting Stories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {NEWS_STORIES.slice(1).map((story) => (
                <div key={story.id} className="bg-white border border-slate-200 p-6 space-y-4">
                  <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center space-x-3 text-xs font-mono text-slate-500">
                    <span className="text-[#081726] font-bold uppercase bg-slate-100 px-2 py-0.5">
                      {story.category}
                    </span>
                    <span>{story.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{story.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{story.summary}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Publications / Reports Archive */
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Company Publications & Disclosures</h2>
              <p className="text-xs text-slate-600">Download company profile documents and technical whitepapers.</p>
            </div>

            <div className="divide-y divide-slate-200 bg-white border border-slate-200">
              {ANNUAL_REPORTS_ARCHIVE.map((report, idx) => (
                <div key={idx} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-slate-100 text-[#081726] flex-shrink-0">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-slate-900">{report.title}</h3>
                      <div className="text-xs font-mono text-slate-500">
                        {report.category} • {report.year} • {report.fileSize}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => alert(`Downloading ${report.title} (${report.fileSize})`)}
                    className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#081726] hover:text-[#1B3B6F] border border-slate-300 hover:border-[#081726] px-4 py-2 transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
