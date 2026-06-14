import React from 'react';
import { X, Star, ShieldCheck, ShoppingCart, HelpCircle, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onBookNow?: () => void;
  onAddToCart?: (product: Product) => void;
}

export default function ProductDetailModal({ product, onClose, onBookNow, onAddToCart }: ProductDetailModalProps) {
  return (
    <div id="product-detail-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div 
        id={`modal-${product.id}`}
        className="relative w-full max-w-3xl bg-[#FCFAF2] rounded-3xl overflow-hidden border border-[#E8E2D2] shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-gray-500 bg-white/80 hover:bg-white hover:text-black rounded-full transition-colors border border-gray-200"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image Section */}
          <div className="relative h-64 md:h-full bg-stone-100 min-h-[300px]">
            <img 
              referrerPolicy="no-referrer"
              src={product.image} 
              alt={product.title} 
              className="w-full h-full object-cover" 
            />
            <div className="absolute top-4 left-4 flex flex-col gap-1">
              <span className="bg-[#234533] text-[#EAEFD9] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                {product.category}
              </span>
              {product.isOutOfStock && (
                <span className="bg-rose-700 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="p-6 md:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto font-sans">
            <div>
              <div className="flex items-center space-x-1 text-[#D4AF37] mb-2 font-medium">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-[#D4AF37]' : 'text-gray-200'}`} 
                  />
                ))}
                <span className="text-xs font-bold text-gray-600 ml-1">({product.rating})</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-[#1E3B2C] leading-tight mb-1">
                {product.title}
              </h3>

              {product.scientificName && (
                <p className="text-xs italic text-[#8A795D] font-mono mb-3">
                  Botanical: {product.scientificName}
                </p>
              )}

              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl font-bold text-[#2E5A44]">₹{product.price}</span>
                {product.discount && product.discount > 0 ? (
                  <>
                    <span className="text-xs line-through text-gray-400 font-mono">
                      ₹{Math.round(product.price * (1 + product.discount / 100))}
                    </span>
                    <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-sm font-mono">
                      -{product.discount}% OFF
                    </span>
                  </>
                ) : null}
              </div>

              {/* Authenticity Guarantee Callout */}
              <div className="mb-6 bg-[#FAF9F5] border-l-4 border-[#9A7D46] p-4 rounded-r-2xl shadow-xs">
                <div className="flex items-start space-x-2.5">
                  <Sparkles className="h-4.5 w-4.5 text-[#9A7D46] mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-[10px] font-extrabold font-mono uppercase tracking-wider text-[#9A7D46]">
                      FRESH CLINICAL COMPOUNDING
                    </h4>
                    <p className="text-[11px] text-[#2E3C32] font-serif leading-relaxed mt-1">
                      To safeguard absolute chemical effectiveness and medical purity, we do not warehouse raw products. Each batch is legally customized <span className="text-[#2E5A44] font-bold">after your order is confirmed</span>. This ensures maximum bio-availability and zero decay; genuine organic health is well worth the 3-5 days.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs font-medium text-gray-650 mb-6 leading-relaxed">
                {product.longDetail}
              </p>

              {/* Benefits checklist */}
              <div className="mb-6 bg-[#F3EFE3] p-4 rounded-xl border border-[#E4DDD0]">
                <h4 className="text-xs font-bold font-mono tracking-wider uppercase text-[#8A795D] mb-3">
                  Therapeutic Benefits & Actions
                </h4>
                <ul className="space-y-2 text-xs text-[#2E3C32] font-semibold">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-[#2E5A44] font-bold mr-2">✦</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {product.dosage && (
                <div className="mb-6 flex items-start space-x-2 text-xs bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-100">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Suggested Usage: </span>
                    {product.dosage}
                  </div>
                </div>
              )}
            </div>

            {/* CTA action buttons */}
            <div className="flex space-x-3 mt-4 border-t border-[#E8E2D2] pt-6 font-semibold">
              <button 
                id={`btn-purchase-${product.id}`}
                disabled={product.isOutOfStock}
                onClick={() => {
                  if (!product.isOutOfStock && onAddToCart) {
                    onAddToCart(product);
                  }
                }}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl transition-colors shadow-sm text-sm font-bold ${
                  product.isOutOfStock 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-[#2E5A44] text-white hover:bg-[#1E3B2C] cursor-pointer'
                }`}
              >
                <ShoppingCart className="h-4 w-4" />
                <span>{product.isOutOfStock ? 'Temporarily Out of Stock' : 'Add to Cart & Order'}</span>
              </button>
              
              {onBookNow && (
                <button
                  onClick={onBookNow}
                  className="px-4 py-3 bg-[#FCFAF2] text-[#2E5A44] hover:bg-[#F3EFE3] border border-[#2E5A44] rounded-xl text-xs transition-colors cursor-pointer font-bold"
                >
                  Book Consult
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
