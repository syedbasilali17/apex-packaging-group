import React from 'react';
import { X, Check, FileCheck, Layers, ArrowRight } from 'lucide-react';
import { ProductItem } from '../../types';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (productTitle: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onRequestQuote
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 max-w-4xl w-full overflow-hidden text-slate-800 my-auto shadow-2xl">
        {/* Top Header */}
        <div className="bg-[#081726] text-white px-6 py-4 flex items-center justify-between border-b border-[#142A45]">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase bg-[#B8860B] text-white font-bold px-2 py-0.5">
              {product.category} • {product.subCategory}
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {product.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Product Industrial Visual */}
            <div className="space-y-4">
              <div className="aspect-[4/3] overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold">
                  Quality & Compliance
                </div>
                <div className="text-xs text-slate-600">
                  Tested for food safety, seal integrity, barrier properties, and tensile durability.
                </div>
              </div>
            </div>

            {/* Technical Breakdown */}
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900">{product.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Technical Specifications */}
              <div className="space-y-2 border-t border-slate-200 pt-4 text-xs">
                <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                  Technical Specifications
                </div>
                <div className="space-y-1.5 text-slate-700">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="font-bold text-slate-900 font-mono">Substrate:</span>
                    <span className="font-mono">{product.technicalSpecs.substrate}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="font-bold text-slate-900 font-mono">Thickness:</span>
                    <span className="font-mono">{product.technicalSpecs.thicknessRange}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="font-bold text-slate-900 font-mono">Barrier Level:</span>
                    <span>{product.technicalSpecs.barrierLevel}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="font-bold text-slate-900 font-mono">Printing:</span>
                    <span>{product.technicalSpecs.printingTechnology}</span>
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                  Key Performance Features
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {product.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-[#081726] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Applications */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-[#081726] font-bold">
                  Recommended Industry Applications
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.technicalSpecs.applications.map((app, aIdx) => (
                    <span key={aIdx} className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1">
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onRequestQuote(product.title);
            }}
            className="bg-[#081726] hover:bg-[#152E4D] text-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Request Quotation For This Product
          </button>
        </div>
      </div>
    </div>
  );
};
