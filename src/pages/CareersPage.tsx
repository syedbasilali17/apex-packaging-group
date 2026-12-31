import React, { useState } from 'react';
import { 
  Users, 
  Send, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { COMPANY_INFO, JOB_OPENINGS } from '../data/companyData';
import { NavigationTab } from '../types';

interface CareersPageProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [applied, setApplied] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
    setTimeout(() => {
      setApplied(false);
      setSelectedJob(null);
      setApplicantName('');
      setApplicantEmail('');
      setApplicantPhone('');
    }, 4000);
  };

  return (
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Talent & Careers</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              BUILD YOUR FUTURE WITH US
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Join Combine Packages to work alongside dedicated packaging technologists, polymer engineers, and manufacturing specialists shaping industrial packaging.
            </p>
          </div>
        </div>
      </section>

      {/* Main Careers Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {/* Culture & Environment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 border border-slate-200 space-y-3">
            <Users className="w-6 h-6 text-[#081726]" />
            <h3 className="text-lg font-bold text-slate-900">Technical Skill Development</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We offer specialized hands-on training on modern rotogravure printing presses, extrusion equipment, and quality laboratory instrumentation.
            </p>
          </div>

          <div className="bg-white p-8 border border-slate-200 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#081726]" />
            <h3 className="text-lg font-bold text-slate-900">Safety & Workplace Standards</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Strict adherence to occupational health, safety gear protocols, cleanroom hygiene, and ergonomic working conditions across all plants.
            </p>
          </div>

          <div className="bg-white p-8 border border-slate-200 space-y-3">
            <Award className="w-6 h-6 text-[#081726]" />
            <h3 className="text-lg font-bold text-slate-900">Equal Opportunity Workplace</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We foster a culture based on merit, dedication, operational discipline, and mutual respect.
            </p>
          </div>
        </div>

        {/* Current Job Openings */}
        <div className="space-y-8">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
              Current Openings
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Opportunities at Combine Packages
            </h2>
          </div>

          <div className="space-y-6">
            {JOB_OPENINGS.map((job) => (
              <div 
                key={job.id}
                className="bg-white border border-slate-200 p-8 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                    <div className="text-xs font-mono text-slate-500 pt-1">
                      {job.department} • {job.location} • {job.type}
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedJob(job.id)}
                    className="bg-[#081726] hover:bg-[#152E4D] text-white px-5 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer self-start md:self-auto"
                  >
                    Apply for Position
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
                  <div>
                    <span className="font-bold text-slate-900">Experience Required:</span> {job.experience}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">Education:</span> {job.education}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase text-slate-800">Key Responsibilities:</div>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {job.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start space-x-2">
                        <span className="text-[#081726] font-bold">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Modal / Form */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white max-w-lg w-full p-8 border border-slate-200 space-y-6 shadow-2xl animate-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <h3 className="text-lg font-bold text-slate-900">Submit Job Application</h3>
                <button 
                  onClick={() => setSelectedJob(null)}
                  className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {applied ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 space-y-2">
                  <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Application Submitted Successfully</span>
                  </div>
                  <p className="text-xs text-emerald-700 leading-relaxed">
                    Thank you. Your profile has been submitted to the Combine Packages HR department for evaluation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Resume / CV Summary</label>
                    <textarea
                      rows={3}
                      placeholder="Briefly state your relevant experience and qualifications..."
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#081726] hover:bg-[#152E4D] text-white py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* General HR Inquiry */}
        <div className="bg-white p-8 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">General HR & Career Inquiries</h3>
            <p className="text-xs text-slate-600">Send your CV directly to our human resources desk at <span className="font-mono font-bold text-[#081726]">{COMPANY_INFO.hrEmail}</span></p>
          </div>
          <a
            href={`mailto:${COMPANY_INFO.hrEmail}`}
            className="border border-[#081726] text-[#081726] hover:bg-slate-50 px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center space-x-2"
          >
            <span>Email HR Desk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
