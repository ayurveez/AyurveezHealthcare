import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Activity, Shield, Droplet, Star, ClipboardList, Sprout, Stethoscope } from 'lucide-react';
import { Product, Doctor, Review } from '../types';
import { DOCTORS, REVIEWS, FEATURES, HERO_IMAGE } from '../data';

interface HomeViewProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onSelectPatientTab: () => void;
  onSelectDoctorTab: () => void;
  cart: Product[];
  onAddToCart: (product: Product) => void;
  onRemoveOneFromCart: (id: string) => void;
  onViewMoreProducts?: () => void;
}

export default function HomeView({
  products = [],
  onSelectProduct,
  onSelectPatientTab,
  onSelectDoctorTab,
  cart = [],
  onAddToCart,
  onRemoveOneFromCart,
  onViewMoreProducts
}: HomeViewProps) {
  const [scrollIndex, setScrollIndex] = useState(0);
  const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);
  const shelfScrollRef = useRef<HTMLDivElement>(null);

  const activeProductsList = products.length > 0 ? products : [];

  // Auto scroll product cards every 3 seconds
  useEffect(() => {
    if (activeProductsList.length === 0) return;
    autoScrollTimer.current = setInterval(() => {
      setScrollIndex((prevIndex) => (prevIndex + 1) % activeProductsList.length);
    }, 3800);

    return () => {
      if (autoScrollTimer.current) {
        clearInterval(autoScrollTimer.current);
      }
    };
  }, [activeProductsList.length]);

  // Auto-scroll the Herbs & Formulations horizontal self scroll container
  useEffect(() => {
    const el = shelfScrollRef.current;
    if (!el) return;

    let direction = 1; // 1 = right, -1 = left
    const scrollAmount = 140; // Pixels to scroll each step

    const interval = setInterval(() => {
      const maxScrollLeft = el.scrollWidth - el.clientWidth;
      if (maxScrollLeft <= 0) return;

      let nextScrollLeft = el.scrollLeft + scrollAmount * direction;
      
      if (nextScrollLeft >= maxScrollLeft) {
        direction = -1;
        nextScrollLeft = maxScrollLeft;
      } else if (nextScrollLeft <= 0) {
        direction = 1;
        nextScrollLeft = 0;
      }

      el.scrollTo({
        left: nextScrollLeft,
        behavior: 'smooth'
      });
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const handlePrevProduct = () => {
    if (activeProductsList.length === 0) return;
    setScrollIndex((prev) => (prev - 1 + activeProductsList.length) % activeProductsList.length);
  };

  const handleNextProduct = () => {
    if (activeProductsList.length === 0) return;
    setScrollIndex((prev) => (prev + 1) % activeProductsList.length);
  };

  return (
    <div id="homepage-container" className="bg-[#FAF8F0]">
      {/* 1. Hero Banner */}
      <section id="hero-section" className="relative h-[650px] flex items-center justify-center overflow-hidden">
        {/* Background Image with botanical moss filter overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            referrerPolicy="no-referrer"
            src={HERO_IMAGE} 
            alt="Ayurveda Herbs" 
            className="w-full h-full object-cover scale-105 animate-pulse-subtle"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#173022]/90 via-[#224430]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-left">
            <div className="inline-flex items-center space-x-2 bg-[#EAEFD9]/20 border border-[#EAEFD9]/30 text-[#EAEFD9] px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Ancient Wisdom Meets Modern Precision</span>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF8F5] leading-tight mb-4">
              Restore Your <span className="text-[#A5C384]">Natural Vitality</span>, Wisely.
            </h1>
            
            <p className="text-base sm:text-lg text-[#E3EDE4] mb-8 leading-relaxed font-sans max-w-xl">
              Discover your custom body bio-type (Prakruti), request live expert Vaidya consultations, 
              and explore clean, targeted herbal combinations designed around you.
            </p>

            {/* Portal Action Buttons on Hero */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                id="hero-btn-patient"
                onClick={onSelectPatientTab}
                className="group flex items-center justify-center space-x-2 bg-[#A5C384] text-[#1E3B2C] hover:bg-[#b2cf90] px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300 shadow-lg shadow-emerald-950/20"
              >
                <span>Login as Patient Portal</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button 
                id="hero-btn-doctor"
                onClick={onSelectDoctorTab}
                className="flex items-center justify-center space-x-2 bg-transparent hover:bg-white/10 text-white border-2 border-white/50 hover:border-white px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300"
              >
                <span>Login as Practitioner Portal</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Auto-scrolling Products Carousel */}
      <section id="scrolling-products" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold font-mono tracking-widest text-[#9A7D46] uppercase block mb-2">
            ORGANIC WELLNESS REGIMENS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3B2C]">
            Featured System-Wide Combos
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Precisely formulated ratios of pure extract capsules, herbal elixirs, and ancient tailams. 
            (Our system matches these to you inside your Patient Dashboard!)
          </p>
        </div>

        {/* Carousel frame */}
        <div className="relative bg-[#F3EFE3] rounded-3xl p-6 sm:p-10 border border-[#E8E2D2] shadow-sm">
          {activeProductsList.length === 0 ? (
            <div className="text-center py-10 font-bold text-xs text-gray-500">
              No active formulations registered yet.
            </div>
          ) : (() => {
            const featured = activeProductsList[scrollIndex] || activeProductsList[0];
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Carousel Column: Focused Product info */}
                <div className="lg:col-span-5 space-y-4 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold tracking-wider text-[#2E5A44] uppercase font-semibold">
                      {featured.category}
                    </span>
                    {featured.isOutOfStock && (
                      <span className="text-[9px] font-bold tracking-wider bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full uppercase font-mono font-bold animate-pulse">
                        Out of Stock
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E3B2C] leading-tight transition-all duration-300">
                    {featured.title}
                  </h3>
                  
                  <p className="text-sm text-gray-700 leading-relaxed min-h-[75px]">
                    {featured.shortDetail}
                  </p>

                  <div className="flex items-center space-x-2 pt-2">
                    <span className="text-2xl font-bold text-[#2E5A44]">₹{featured.price}</span>
                    {featured.discount && featured.discount > 0 ? (
                      <span className="text-xs font-bold text-rose-700 font-mono bg-rose-50 px-2 py-0.5 rounded-sm">
                        -{featured.discount}%
                      </span>
                    ) : null}
                    <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-bold">
                      Highly Verified
                    </span>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button 
                      onClick={() => onSelectProduct(featured)}
                      className="px-6 py-3 bg-[#2E5A44] text-white hover:bg-[#1E3B2C] text-xs font-bold rounded-xl transition-all shadow-sm cursor-pointer"
                    >
                      View Therapeutic Formula
                    </button>
                  </div>

                  {/* Progress circles indicators */}
                  <div className="flex space-x-2 pt-6">
                    {activeProductsList.map((_, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setScrollIndex(idx)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          scrollIndex === idx ? 'w-8 bg-[#2E5A44]' : 'w-2.5 bg-[#D4CBB5]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Right Carousel Column: Hero item card */}
                <div className="lg:col-span-7 relative flex justify-center">
                  <div 
                    className="relative group cursor-pointer overflow-hidden rounded-2xl w-full max-w-xl aspect-4/3 border-4 border-white shadow-xl shadow-stone-800/10 hover:scale-101 transition-all duration-300"
                    onClick={() => onSelectProduct(featured)}
                  >
                    <img 
                      referrerPolicy="no-referrer"
                      src={featured.image} 
                      alt={featured.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-xs font-bold tracking-widest text-emerald-350 bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-xs">
                        ACTIVE FORMULATION
                      </span>
                    </div>
                  </div>

                  {/* Arrow controls */}
                  <button 
                    onClick={handlePrevProduct}
                    className="absolute top-1/2 -left-4 sm:-left-6 -translate-y-1/2 p-2.5 bg-white border border-[#E8E2D2] text-[#2E5A44] rounded-full shadow-lg hover:bg-[#FAF8F0]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={handleNextProduct}
                    className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 p-2.5 bg-white border border-[#E8E2D2] text-[#2E5A44] rounded-full shadow-lg hover:bg-[#FAF8F0]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

              </div>
            );
          })()}
        </div>

        {/* Herbs & Formulations scrolling row */}
        <div id="quick-shelf-section-container" className="mt-12 select-none">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1E3B2C] flex items-center gap-1.5">
              <span>Herbs & Formulations</span>
              <Sparkles className="h-4 w-4 text-[#9A7D46] animate-pulse" />
            </h3>
            <button
              onClick={onViewMoreProducts}
              className="text-[10px] font-mono tracking-widest text-[#2E5A44] hover:text-[#1E3B2C] uppercase font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>View More</span>
              <span>➜</span>
            </button>
          </div>

          <div 
            id="apothecary-shelf-scrollbar" 
            ref={shelfScrollRef}
            className="flex space-x-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {activeProductsList.map((prod) => {
              const qty = cart.filter(item => item.id === prod.id).length;
              return (
                <div 
                  key={prod.id} 
                  className={`snap-start bg-[#FAF8F2] border border-[#E9E4D4] p-5 rounded-2xl w-72 sm:w-80 shrink-0 flex flex-col justify-between hover:border-[#2E5A44]/40 hover:shadow-md transition-all relative text-left ${prod.isOutOfStock ? 'opacity-85' : ''}`}
                >
                  <div className="cursor-pointer animate-fade-in" onClick={() => onSelectProduct(prod)}>
                    <div className="relative h-44 sm:h-48 w-full rounded-xl overflow-hidden mb-3.5 bg-stone-100">
                      <img 
                        referrerPolicy="no-referrer"
                        src={prod.image} 
                        alt={prod.title} 
                        className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        <span className="text-[8px] font-mono font-bold tracking-widest uppercase bg-[#2E5A44] text-white px-2 py-0.5 rounded-sm">
                          {prod.category}
                        </span>
                        {prod.isOutOfStock && (
                          <span className="text-[8px] font-mono font-bold tracking-widest uppercase bg-rose-700 text-white px-2 py-0.5 rounded-sm">
                            OUT OF STOCK
                          </span>
                        )}
                        {prod.discount && prod.discount > 0 ? (
                          <span className="text-[8px] font-mono font-bold tracking-widest uppercase bg-amber-500 text-[#1E3B2C] px-2 py-0.5 rounded-sm">
                            {prod.discount}% OFF
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <h4 className="font-serif text-base font-bold text-[#1E3B2C] line-clamp-1 hover:text-[#2E5A44] transition-colors">
                      {prod.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 line-clamp-2 mt-1 min-h-[34px] leading-normal">
                      {prod.shortDetail}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-extrabold text-[#2E5A44]">₹{prod.price}</span>
                        {prod.discount && prod.discount > 0 ? (
                          <span className="text-[10px] line-through text-gray-400 font-mono">
                            ₹{Math.round(prod.price * (1 + prod.discount / 100))}
                          </span>
                        ) : null}
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-[11px] font-bold text-amber-600">★</span>
                        <span className="text-[10px] font-mono font-bold text-stone-500">{prod.rating || '4.9'}</span>
                      </div>
                    </div>

                    {prod.isOutOfStock ? (
                      <button
                        disabled
                        className="w-full py-2.5 bg-gray-200 text-gray-500 text-xs font-mono font-bold uppercase rounded-xl cursor-not-allowed flex items-center justify-center"
                      >
                        <span>Temporarily Out of Stock</span>
                      </button>
                    ) : qty === 0 ? (
                      <button
                        onClick={() => onAddToCart(prod)}
                        className="w-full py-2.5 bg-[#2E5A44] hover:bg-[#1E3B2C] text-white text-xs font-mono font-bold uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1"
                      >
                        <span>+ Add to Cart</span>
                      </button>
                    ) : (
                      <div className="flex items-center justify-between border-2 border-[#2E5A44] text-[#2E5A44] bg-[#FCFAF2] rounded-xl overflow-hidden h-9">
                        <button 
                          onClick={() => onRemoveOneFromCart(prod.id)}
                          className="w-12 h-full flex items-center justify-center hover:bg-[#2E5A44]/10 transition-colors font-bold text-base cursor-pointer"
                          title="Reduce quantity by 1"
                        >
                          -
                        </button>
                        <span className="font-mono font-extrabold text-sm select-none text-[#1E3B2C]">{qty}</span>
                        <button 
                          onClick={() => onAddToCart(prod)}
                          className="w-12 h-full flex items-center justify-center hover:bg-[#2E5A44]/10 transition-colors font-bold text-base cursor-pointer"
                          title="Increase quantity by 1"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. All Features */}
      <section id="healthcare-features" className="py-20 bg-[#EFEBE0] border-t border-b border-[#E3DCBF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold font-mono tracking-widest text-[#2E5A44] uppercase block mb-2">
              OUR HEALTH ECOSYSTEM
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3B2C]">
              Crafted Ayurvedic Methodology
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {FEATURES.map((feature, i) => (
              <div 
                key={i} 
                className="bg-[#FCFAF2] rounded-2xl p-6 border border-[#E3DCBF] shadow-xs hover:shadow-md hover:translate-y-[-2px] transition-all duration-300"
              >
                <div className="bg-[#EAEFD9] p-3 rounded-xl inline-flex text-[#2E5A44] mb-4">
                  {i === 0 && <ClipboardList className="h-6 w-6" />}
                  {i === 1 && <Sprout className="h-6 w-6" />}
                  {i === 2 && <Stethoscope className="h-6 w-6" />}
                </div>
                <h4 className="font-serif text-lg font-bold text-[#1E3B2C] mb-2">
                  {feature.title}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Review / Testimonial Carousels */}
      <section id="reviews-testimonials" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-3xl font-bold text-[#1E3B2C]">
            Verified Healing Testimonials
          </h2>
          <p className="text-sm text-[#8A795D] font-medium mt-1">
            Real stories from people who successfully reset their digestive and metabolic harmony.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className="bg-[#FCFAF2] rounded-2xl p-6 border border-[#E8E2D2] flex flex-col justify-between shadow-xs relative"
            >
              <div>
                <div className="flex items-center space-x-1 text-[#D4AF37] mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#D4AF37] text-transparent" />
                  ))}
                </div>
                
                <p className="text-xs text-gray-700 italic leading-relaxed mb-6">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#F1EAD7]">
                <div className="text-xs font-bold text-[#1E3B2C]">
                  {review.author}
                </div>
                {review.prakrutiType && (
                  <span className="text-[10px] font-mono tracking-wider font-bold bg-[#EAEFD9] text-[#2E5A44] px-2 py-0.5 rounded-full uppercase">
                    Prakruti: {review.prakrutiType}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Our Doctors & Founder profiles */}
      <section id="doctors-and-founders" className="py-20 bg-[#F4F1E6] border-t border-[#EAE3CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold font-mono tracking-widest text-[#8A795D] uppercase block mb-2">
              TRADITIONAL MEDICAL STANDARDS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3B2C]">
              Expert Ayurvedic Vaidyas
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Our clinic represents verified practitioners equipped with extensive clinical training 
              and traditional lineages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {DOCTORS.map((doc) => (
              <div 
                key={doc.id} 
                className="bg-[#FCFAF2] rounded-3xl overflow-hidden border border-[#E1D8BE] shadow-md flex flex-col hover:shadow-lg transition-shadow duration-300"
              >
                {/* Doctor Portrait */}
                <div className="h-80 relative bg-emerald-950">
                  <img 
                    referrerPolicy="no-referrer"
                    src={doc.image} 
                    alt={doc.name} 
                    className="w-full h-full object-cover grayscale-15 brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A3324] via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-6 text-white">
                    <span className="text-[10px] font-mono uppercase bg-[#8A795D] px-2.5 py-1 rounded-md tracking-widest">
                      {doc.specialty}
                    </span>
                    <h3 className="font-serif text-2xl font-bold mt-1.5">{doc.name}</h3>
                    <p className="text-xs text-[#C2DDB6] font-medium">{doc.degree}</p>
                  </div>
                </div>

                {/* Doctor Bio Details */}
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between text-xs font-bold text-[#8A795D] uppercase border-b border-[#F0EAD6] pb-3">
                    <span>Clinical Experience</span>
                    <span className="text-[#2E5A44] font-mono tracking-wider">{doc.experience}</span>
                  </div>
                  
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {doc.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
