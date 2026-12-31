import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  FileText
} from 'lucide-react';
import { COMPANY_INFO, CORPORATE_OFFICES } from '../data/companyData';
import { NavigationTab } from '../types';

interface ContactPageProps {
  onNavigate: (tab: NavigationTab) => void;
  onOpenRFQ: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, onOpenRFQ }) => {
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
    <div className="w-full bg-[#F8F9FA] min-h-screen">
      {/* Editorial Corporate Header */}
      <section className="bg-[#081726] text-white py-16 lg:py-24 relative overflow-hidden border-b border-[#142A45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#B8860B] font-bold">
              <span>Corporate Inquiries</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              CONTACT COMBINE PACKAGES
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Connect with our corporate sales desk, technical packaging engineers, and plant operations team in Lahore, Pakistan.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Head Office & Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 border border-slate-200 space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                  Head Office & Plant
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {COMPANY_INFO.name}
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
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

            {/* Google Map */}
            <div className="border border-slate-200 overflow-hidden h-[300px] bg-slate-100 shadow-xs">
              <iframe
                title="Combine Packages Location Map"
                src={primaryOffice.mapEmbedUrl}
                width="100%"
                height="100%"
                className="w-full h-full border-0"
                loading="lazy"
              ></iframe>
            </div>

            {/* Direct RFQ CTA */}
            <div className="p-6 bg-[#081726] text-white flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#B8860B] uppercase font-bold">RFQ Portal</div>
                <div className="text-sm font-bold text-slate-100">Need specific rollstock or pouch pricing?</div>
              </div>
              <button
                onClick={onOpenRFQ}
                className="bg-white hover:bg-slate-100 text-[#081726] px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex-shrink-0"
              >
                Open RFQ
              </button>
            </div>
          </div>

          {/* Right Column: Corporate Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 border border-slate-200 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Send Corporate Inquiry
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Please complete the form below. Our commercial and engineering teams will review your specifications.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Inquiry Dispatched Successfully</span>
                </div>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  Thank you for reaching out to Combine Packages. Your inquiry has been routed to our sales and technical evaluation desk.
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
                      placeholder="Your full name"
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
                      placeholder="Company / Organization"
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
                    rows={5}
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
    </div>
  );
};
