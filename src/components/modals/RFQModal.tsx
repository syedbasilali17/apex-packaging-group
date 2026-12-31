import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building, Phone, Mail, User } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

interface RFQModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProduct?: string;
}

export const RFQModal: React.FC<RFQModalProps> = ({
  isOpen,
  onClose,
  preselectedProduct = ''
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    jobTitle: '',
    email: '',
    phone: '',
    locationCity: '',
    packagingType: preselectedProduct || 'Flexible Printed Rollstock',
    estimatedVolume: '10,000 - 50,000 kg (Commercial Scale)',
    barrierRequirement: 'Standard Food Grade Barrier',
    printingRequirement: 'Rotogravure (Up to 10 Colors)',
    specifications: '',
    requestSampleKit: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [rfqReference, setRfqReference] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedRef = `CP-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setRfqReference(generatedRef);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 max-w-3xl w-full overflow-hidden text-slate-800 my-auto shadow-2xl">
        {/* Modal Header */}
        <div className="bg-[#081726] text-white px-6 py-5 flex items-center justify-between border-b border-[#142A45]">
          <div className="space-y-0.5">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono uppercase bg-[#B8860B] text-white font-bold px-1.5 py-0.5">
                B2B Commercial Desk
              </span>
              <span className="text-xs text-slate-300">Combine Packages</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              Commercial Request for Quotation (RFQ)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-5">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">RFQ Generated Successfully</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Your formal packaging inquiry has been assigned reference ID:
                </p>
                <div className="inline-block bg-slate-100 text-[#081726] font-mono font-bold text-lg px-4 py-2 border border-slate-300">
                  {rfqReference}
                </div>
              </div>

              <p className="text-xs text-slate-500 max-w-md mx-auto">
                A confirmation has been sent to <span className="font-semibold text-slate-700">{formData.email}</span>. A technical sales engineer will review your barrier requirements and follow up within 24 business hours.
              </p>

              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="bg-[#081726] hover:bg-[#152E4D] text-white px-8 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Close RFQ Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">Step 1: Contact & Company Profile</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Muhammad Tariq"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Company / Brand Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. National Foods Ltd"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Corporate Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="procurement@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Direct Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 1234567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">Step 2: Technical Specifications</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Target Packaging Format *</label>
                    <select
                      value={formData.packagingType}
                      onChange={(e) => setFormData({ ...formData, packagingType: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    >
                      <option>High-Barrier Stand-Up & Doyen Pouches</option>
                      <option>Multi-Layer Printed Rollstock & Laminates</option>
                      <option>Retort & Vacuum Packaging Pouches</option>
                      <option>Single-Serve Portion Sachets & Strips</option>
                      <option>Custom Packaging Development</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Initial Volume *</label>
                    <select
                      value={formData.estimatedVolume}
                      onChange={(e) => setFormData({ ...formData, estimatedVolume: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                    >
                      <option>Pilot / Trial Run (1,000 - 5,000 kg)</option>
                      <option>Commercial Batch (5,000 - 20,000 kg)</option>
                      <option>High-Volume Ongoing (20,000+ kg / month)</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Additional Specifications / Substrate Structure</label>
                  <textarea
                    rows={3}
                    placeholder="Specify target shelf-life, filling temperatures, barrier parameters (OTR/WVTR), or pouch dimensions..."
                    value={formData.specifications}
                    onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 bg-white"
                  ></textarea>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end space-x-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer uppercase tracking-wider"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-[#081726] hover:bg-[#152E4D] text-white px-8 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit RFQ Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
