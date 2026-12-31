import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { COMPANY_INFO, CORPORATE_OFFICES } from '../../data/companyData';
import { NavigationTab } from '../../types';

interface CorporateCTAProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const CorporateCTA: React.FC<CorporateCTAProps> = ({ onNavigate, onOpenRFQ }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    industry: 'Food & Beverage',
    packagingRequirement: 'Flexible Barrier Laminates',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        industry: 'Food & Beverage',
        packagingRequirement: 'Flexible Barrier Laminates',
        message: ''
      });
    }, 4000);
  };

  const primaryOffice = CORPORATE_OFFICES[0];

  return (
    <section className="w-full bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#081726] font-bold">
            <span className="w-6 h-[1.5px] bg-[#081726]"></span>
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            CONTACT COMBINE PACKAGES
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Reach out to our corporate sales desk, technical packaging engineers, and customer service teams to discuss your packaging specifications.
          </p>
        </div>

        {/* 2-Column Corporate Grid: Office Details & Map (Left) + Inquiry Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Head Office, Contact Info, Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#F8F9FA] p-8 border border-slate-200 space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                  Corporate Headquarters
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Head Office & Main Plant
                </h3>
              </div>

              <div className="space-y-3.5 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-[#081726] flex-shrink-0 mt-0.5" />
                  <span>{primaryOffice.address}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-[#081726] flex-shrink-0" />
                  <span className="font-mono">{COMPANY_INFO.phone}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-[#081726] flex-shrink-0" />
                  <span>{COMPANY_INFO.salesEmail}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-[#081726] flex-shrink-0" />
                  <span>{COMPANY_INFO.hours}</span>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="border border-slate-200 overflow-hidden h-[260px] bg-slate-100">
              <iframe
                title="Combine Packages Location Map"
                src={primaryOffice.mapEmbedUrl}
                width="100%"
                height="100%"
                className="w-full h-full border-0"
                loading="lazy"
              ></iframe>
            </div>

            {/* Quick RFQ Option */}
            <div className="p-6 bg-[#081726] text-white flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#B8860B] uppercase font-bold">Fast Quote Portal</div>
                <div className="text-sm font-bold text-slate-100">Looking for a detailed RFQ specification?</div>
              </div>
              <button
                onClick={onOpenRFQ}
                className="bg-white hover:bg-slate-100 text-[#081726] px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex-shrink-0"
              >
                Open RFQ
              </button>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F8F9FA] p-8 sm:p-10 border border-slate-200 space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                Send an Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Please provide your project and packaging requirements. Our commercial team will respond promptly.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Inquiry Dispatched Successfully</span>
                </div>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  Thank you for contacting Combine Packages. Your inquiry has been received and routed to our sales and technical evaluation desk.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-slate-300 bg-white focus:outline-hidden focus:ring-1 focus:ring-[#081726]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Company *</label>
                    <input
                      type="text"
                      required
                      placeholder="Company name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-slate-300 bg-white focus:outline-hidden focus:ring-1 focus:ring-[#081726]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-slate-300 bg-white focus:outline-hidden focus:ring-1 focus:ring-[#081726]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 0000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-slate-300 bg-white focus:outline-hidden focus:ring-1 focus:ring-[#081726]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Industry *</label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-slate-300 bg-white focus:outline-hidden focus:ring-1 focus:ring-[#081726]"
                    >
                      <option>Food & Beverage</option>
                      <option>Pharmaceutical & Healthcare</option>
                      <option>Personal Care & Cosmetics</option>
                      <option>Agriculture & Seeds</option>
                      <option>Consumer Goods & Household</option>
                      <option>Industrial & Chemical</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Packaging Requirement *</label>
                    <select
                      value={formData.packagingRequirement}
                      onChange={(e) => setFormData({ ...formData, packagingRequirement: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-slate-300 bg-white focus:outline-hidden focus:ring-1 focus:ring-[#081726]"
                    >
                      <option>Flexible Barrier Laminates</option>
                      <option>Printed Rollstock</option>
                      <option>Stand-Up Pouches / Zipper Bags</option>
                      <option>Single-Serve Sachets</option>
                      <option>Vacuum / Retort Packaging</option>
                      <option>Custom Packaging Development</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide details about material specifications, volume, pouch dimensions, or technical inquiries..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs border border-slate-300 bg-white focus:outline-hidden focus:ring-1 focus:ring-[#081726]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#081726] hover:bg-[#152E4D] text-white py-3.5 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>SEND INQUIRY</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
