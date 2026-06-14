import React, { useState } from 'react';
import { ArrowLeft, Star, ShieldCheck, ShoppingCart, Sparkles, MessageSquare, Plus, Minus, Send } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailPageProps {
  product: Product;
  onGoBack: () => void;
  cart?: Product[];
  onAddToCart: (product: Product) => void;
  onRemoveOneFromCart?: (id: string) => void;
  onBookNow: () => void;
  onSaveRating: (productId: string, rating: number) => void;
}

export default function ProductDetailPage({ 
  product, 
  onGoBack, 
  cart = [],
  onAddToCart, 
  onRemoveOneFromCart,
  onBookNow
}: ProductDetailPageProps) {
  // WhatsApp Query & Feedback Form states
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [queryTopic, setQueryTopic] = useState<string>('Dosage Query & Guidance');
  const [queryMessage, setQueryMessage] = useState<string>('');
  const [errorText, setErrorText] = useState<string>('');

  // Calculate quantity of this specific product in the cart
  const qtyInCart = cart.filter(item => item.id === product.id).length;

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !queryMessage.trim()) {
      setErrorText('Please fill out all form details so our registered Vaidya can assist you.');
      return;
    }
    setErrorText('');

    const formattedMessage = 
`*Ayurveez Healthcare - Product Inquiry & Consultation*
---------------------------------------------
*Product Name:* ${product.title}
*Category:* ${product.category.toUpperCase()}

*Client Profile Detail:*
• Name: ${clientName}
• WhatsApp/Phone: ${clientPhone}
• Subject: ${queryTopic}

*Query Message / Feedback:*
"${queryMessage}"

---------------------------------------------
_Submitted via Ayurveez Healthcare Digital Apothecary_`;

    const encoded = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/918271890090?text=${encoded}`;
    
    // Smooth redirection to WhatsApp chat
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="product-detail-page-container" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in font-sans">
      {/* Navigation Breadcrumb */}
      <button 
        onClick={onGoBack}
        className="mb-8 flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-widest text-[#2E5A44] hover:text-[#1E3B2C] transition-colors cursor-pointer"
        id="back-to-catalog-btn"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Apothecary Catalog</span>
      </button>

      {/* Main Product Layout - No giant background card on PC! Using a responsive grid with side sticky layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Sticky Product Card for easy visibility without heavy scrolling */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white rounded-3xl border border-[#ECE5D4] p-5 shadow-xs flex flex-col items-center relative gap-4">
            
            {/* Category / Stock badges */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
              <span className="bg-emerald-950 text-[#EAEFD9] px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider shadow-xs">
                {product.category}
              </span>
              {product.isOutOfStock ? (
                <span className="bg-rose-700 text-white px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider animate-pulse shadow-xs">
                  Temporarily Out of Stock
                </span>
              ) : product.discount && product.discount > 0 ? (
                <span className="bg-amber-500 text-stone-900 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider shadow-xs font-semibold">
                  -{product.discount}% OFF SPECIAL
                </span>
              ) : null}
            </div>

            {/* Complete Product Image container - using containment so it is NEVER cropped on any device (phone, tablet, PC) */}
            <div className="w-full h-64 sm:h-72 lg:h-80 overflow-hidden rounded-2xl bg-[#FCFAF5] border border-[#ECE5D4] flex items-center justify-center p-4 shadow-3xs mt-6">
              <img 
                referrerPolicy="no-referrer"
                src={product.image} 
                alt={product.title} 
                className="max-h-full max-w-full object-contain rounded-xl hover:scale-103 transition-transform duration-300" 
              />
            </div>

            {/* Left Card Interactive Actions panel incorporating the dynamic quantity selectors */}
            <div className="w-full pt-2 border-t border-[#F2EDE1]">
              <div className="flex items-center justify-between mb-3 text-stone-700">
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-gray-400">Sacred Apothecary</span>
                <span className="text-lg font-black text-[#2E5A44]">₹{product.price}</span>
              </div>

              {product.isOutOfStock ? (
                <button
                  disabled
                  className="w-full py-3 bg-stone-100 text-stone-400 text-xs font-bold uppercase tracking-wider rounded-xl cursor-not-allowed border border-stone-200"
                >
                  Temporarily Out of Stock
                </button>
              ) : qtyInCart === 0 ? (
                <button
                  onClick={() => onAddToCart(product)}
                  className="w-full py-3 bg-[#2E5A44] hover:bg-[#1E3B2C] text-white hover:text-[#C5D59A] text-xs font-mono font-bold uppercase tracking-widest rounded-xl transition-all duration-150 flex items-center justify-center space-x-2 cursor-pointer shadow-xs active:scale-98"
                >
                  <ShoppingCart className="h-4 w-4 text-white" />
                  <span>+ Add to Cart</span>
                </button>
              ) : (
                /* Dynamic Interactive quantity control selector graphics matches home page */
                <div className="flex items-center justify-between border-2 border-[#2E5A44] text-[#2E5A44] bg-[#FCFAF2] rounded-xl overflow-hidden h-11 w-full shadow-3xs">
                  <button 
                    onClick={() => onRemoveOneFromCart && onRemoveOneFromCart(product.id)}
                    className="w-16 h-full flex items-center justify-center hover:bg-[#2E5A44]/10 transition-colors font-bold text-lg cursor-pointer"
                    title="Reduce quantity by 1"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="flex flex-col items-center select-none">
                    <span className="font-mono font-black text-sm text-[#1E3B2C] leading-none">{qtyInCart}</span>
                    <span className="text-[8px] font-bold uppercase tracking-widest text-[#2E5A44]/65 mt-0.5">In Cart</span>
                  </div>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="w-16 h-full flex items-center justify-center hover:bg-[#2E5A44]/10 transition-colors font-bold text-lg cursor-pointer"
                    title="Increase quantity by 1"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Quick Consultation CTA Block */}
          <div className="bg-gradient-to-br from-[#2E5A44] to-[#1E3B2C] text-white rounded-3xl p-5 shadow-xs border border-[#2E5A44]/20 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-black font-mono uppercase tracking-widest text-amber-300">Vaidya Consultations</h4>
              <p className="text-[11px] text-[#C2DDB6] font-serif leading-relaxed mt-1.5">
                Need a specific holistic diagnosis plan? Book a virtual interactive Prakruti & pulse diagnosis consultation.
              </p>
            </div>
            <button
              onClick={onBookNow}
              className="mt-4 w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-900 font-bold font-mono text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer text-center block"
            >
              Book Clinical consult
            </button>
          </div>
        </div>

        {/* Right Column: Descriptions, Formulation Actions, and the Custom Messaging Form */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Header Product description section */}
          <div className="bg-white rounded-3xl border border-[#ECE5D4] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-wrap items-center gap-2 mb-3 text-[#D4AF37]">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4.5 w-4.5 ${i < Math.floor(product.rating) ? 'fill-[#D4AF37] text-transparent' : 'text-gray-200'}`} 
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-500 font-mono ml-1.5">({product.rating.toFixed(1)} / 5)</span>
              
              {/* Added hidden sm:inline-block so "Clinical Compilation Verified" badge is removed on mobile only as requested */}
              <span className="hidden sm:inline-block text-[10px] bg-sky-50 text-sky-850 px-2 py-0.5 rounded-md font-extrabold font-mono ml-3 uppercase tracking-wider">
                Clinical Compilation Verified
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1E3B2C] leading-snug mb-2">
              {product.title}
            </h1>

            {product.scientificName && (
              <p className="text-xs italic text-[#9A7D46] font-mono mb-4">
                Classical designations & Botanicals: <span className="font-bold">{product.scientificName}</span>
              </p>
            )}

            <div className="border-t border-[#F2EDE1] pt-4 mt-4">
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-[#8A795D] mb-2.5">
                Formulation Description & Energetics
              </h3>
              <p className="text-sm text-gray-750 leading-relaxed font-serif max-w-3xl">
                {product.longDetail}
              </p>
            </div>
          </div>

          {/* Authenticity Guarantee Callout */}
          <div className="bg-[#FAF8F0] border-l-4 border-[#2E5A44] p-5 rounded-r-3xl border border-[#ECE5D4] border-l-0 shadow-xs">
            <div className="flex items-start space-x-3">
              <Sparkles className="h-5 w-5 text-[#2E5A44] mt-0.5 shrink-0" />
              <div>
                <h4 className="text-[10px] font-black font-mono uppercase tracking-widest text-[#2E5A44]">
                  Classical Compounding Quality Promise
                </h4>
                <p className="text-xs text-[#2E3C32] font-serif leading-relaxed mt-1.5">
                  To maintain dynamic clinical effectiveness and avoid organic degradation, we do not warehouse raw formulations. Each batch is legally customized <span className="text-[#2E5A44] font-extrabold underline decoration-wavy">after your order is logged</span>. Expect 3 to 5 days for chemical compounding and classical sun-purging.
                </p>
              </div>
            </div>
          </div>

          {/* Actions & Synergies list */}
          <div className="bg-white rounded-3xl border border-[#ECE5D4] p-6 sm:p-8 shadow-xs">
            <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-[#9A7D46] mb-4 border-b border-[#F2EDE1] pb-2">
              Therapeutic Actions & Synergies
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs text-[#2E3C32] font-semibold">
              {product.benefits && product.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-[#2E5A44] font-bold mr-2.5">✦</span>
                  <span className="leading-snug">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {product.dosage && (
            <div className="flex items-start space-x-3 text-xs bg-emerald-50 text-emerald-800 p-5 rounded-3xl border border-emerald-100">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block uppercase tracking-wider font-mono text-[9px] mb-1">Recommended Administration</span>
                <span className="font-medium leading-relaxed">{product.dosage}</span>
              </div>
            </div>
          )}

          {/* Interactive Custom WhatsApp Query / Feedback Form - replaced rating system completely! */}
          <div className="p-6 sm:p-8 bg-amber-50/15 rounded-3xl border-2 border-dashed border-[#D4CBB5] shadow-xs">
            <div className="flex items-center space-x-2.5 mb-2">
              <div className="bg-[#2E5A44]/10 p-2 rounded-xl text-[#2E5A44]">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold font-serif text-[#1E3B2C]">
                Botanical Query & Custom Dosage Request
              </h3>
            </div>
            
            <p className="text-xs text-stone-600 leading-relaxed mb-6">
              Have questions about this formulation? Submit your basic details, query, or customized packaging feedback below. 
              Our system will bundle your query details and open a secure chat directly with our registered Vaidya on WhatsApp.
            </p>

            <form onSubmit={handleQuerySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">Your Full Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Priyanshu Sharma" 
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="px-4 py-2 bg-white rounded-xl border border-[#DCD5C4] text-xs text-[#1E3B2C] focus:outline-hidden focus:border-[#2E5A44]"
                  />
                </div>

                {/* Contact Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">Mobile / WhatsApp Number</label>
                  <input 
                    type="text" 
                    placeholder="e.g. +91 98765 43210" 
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="px-4 py-2 bg-white rounded-xl border border-[#DCD5C4] text-xs text-[#1E3B2C] focus:outline-hidden focus:border-[#2E5A44]"
                  />
                </div>
              </div>

              {/* Topic Select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">Inquiry Subject / Area</label>
                <select 
                  value={queryTopic} 
                  onChange={(e) => setQueryTopic(e.target.value)}
                  className="px-4 py-2.5 bg-white rounded-xl border border-[#DCD5C4] text-xs text-[#1E3B2C] focus:outline-hidden focus:border-[#2E5A44]"
                >
                  <option value="Dosage Query & Advice">Dosage Consultation (How of and when to take)</option>
                  <option value="Request Customized Pack Size">Request Custom Formulation Blend Ratios</option>
                  <option value="Allergy and Contraindications Query">Contraindications & Drug Interactions</option>
                  <option value="Report Improvement Feedback">Share Treatment Progress / Feedback</option>
                  <option value="Other Core Medical Assistance">Other General Health Inquiry</option>
                </select>
              </div>

              {/* Message block */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">Your Inquiry Description / Patient History</label>
                <textarea 
                  rows={3}
                  placeholder="Detail your health concerns, currently experienced symptoms, or custom feedback on this complex formula..." 
                  value={queryMessage}
                  onChange={(e) => setQueryMessage(e.target.value)}
                  className="px-4 py-3 bg-white rounded-xl border border-[#DCD5C4] text-xs text-[#1E3B2C] focus:outline-hidden focus:border-[#2E5A44] resize-none"
                />
              </div>

              {/* Error reporting */}
              {errorText && (
                <p className="text-rose-700 text-[10px] font-mono font-bold">{errorText}</p>
              )}

              {/* Submit triggers WhatsApp redirect */}
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-150 cursor-pointer shadow-md active:scale-98"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Query to WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
