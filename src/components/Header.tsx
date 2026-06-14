import React, { useState, useEffect } from 'react';
import { Leaf, User, Stethoscope, Heart, LogOut, Menu, X, ChevronDown, ShoppingBag, ArrowRight, Tag, HelpCircle, Flame, Mail, Sparkles, Phone } from 'lucide-react';

interface HeaderProps {
  currentRole: 'patient' | 'doctor' | 'admin' | 'guest';
  onSwitchRole: (role: 'patient' | 'doctor' | 'admin' | 'guest') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  patientName?: string;
  cartCount: number;
  onSelectCategory: (cat: string) => void;
}

export default function Header({
  currentRole,
  onSwitchRole,
  activeTab,
  setActiveTab,
  patientName,
  cartCount,
  onSelectCategory
}: HeaderProps) {
  // Navigation hamburger drawer toggle state
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Products custom subsegment drawer toggle state
  const [drawerProductsOpen, setDrawerProductsOpen] = useState(false);

  // Yellow banner offer alternates state
  const [activeOfferIndex, setActiveOfferIndex] = useState(0);

  // Auto alternation of the offer texts in the yellow bar below header
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveOfferIndex(prev => (prev === 0 ? 1 : 0));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Set selected category and navigate to products tab
  const handleCategoryClick = (categoryKey: string) => {
    onSelectCategory(categoryKey);
    onSwitchRole('guest');
    setActiveTab('products');
    setDrawerProductsOpen(false);
    setDrawerOpen(false);
  };

  return (
    <div id="sticky-header-container-wrapper" className="relative z-50 w-full select-none">
      
      {/* 1. PRIMARY HEADER BOX */}
      <header id="primary-header-content" className="fixed top-0 left-0 right-0 z-50 bg-[#FCFAF2] border-b border-[#E8E2D2] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 relative">
            
            {/* Left Side: Hamburger Trigger */}
            <div className="flex items-center">
              <button
                onClick={() => setDrawerOpen(true)}
                className="p-2.5 bg-[#FCFAF2] hover:bg-[#2E5A44]/10 border border-[#DCDBCC] hover:border-[#2E5A44]/30 rounded-xl text-[#1E3B2C] transition-all flex items-center justify-center shrink-0 cursor-pointer"
                title="Open Navigation Menu"
              >
                <Menu className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Symmetrical Centered Logo & Text Brand Area */}
            <div 
              id="brand-logo" 
              className="absolute left-1/2 -translate-x-1/2 flex items-center space-x-2 cursor-pointer shrink-0 font-serif"
              onClick={() => {
                onSwitchRole('guest');
                setActiveTab('home');
                setDrawerOpen(false);
              }}
            >
              <div className="bg-[#2E5A44] p-1.5 sm:p-2 rounded-lg sm:rounded-xl text-white flex items-center justify-center shrink-0">
                <Leaf className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </div>
              <div className="text-left flex flex-col md:flex-row md:items-center md:gap-x-1.5 leading-tight">
                <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-[#1E3B2C] block md:inline">
                  Ayurveez
                </span>
                <span className="text-[8px] md:text-2xl font-mono md:font-serif tracking-widest md:tracking-tight uppercase md:normal-case md:font-bold text-[#8A795D] md:text-[#1E3B2C] -mt-1 md:mt-0 block md:inline leading-none">
                  Healthcare
                </span>
              </div>
            </div>

            {/* Right Side Action Icons Area - strict sequence, pure icons without text */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              
              {/* Cart Icon trigger */}
              <button
                onClick={() => setActiveTab('checkout')}
                className="relative p-2.5 bg-[#FCFAF2] hover:bg-stone-100 border border-[#DCDBCC] rounded-xl text-gray-700 hover:text-[#2E5A44] transition-all cursor-pointer shadow-3xs"
                title="View Sacred Apothecary Cart"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#2E5A44] text-white text-[8px] font-mono font-bold rounded-full h-4 w-4 flex items-center justify-center animate-bounce-subtle">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Profile / Login Detail trigger (Icon Only, No Text) */}
              <button
                onClick={() => {
                  if (currentRole === 'guest') {
                    setActiveTab('login');
                  } else if (currentRole === 'patient') {
                    setActiveTab('patient-dashboard');
                  } else if (currentRole === 'doctor') {
                    setActiveTab('doctor-dashboard');
                  } else if (currentRole === 'admin') {
                    setActiveTab('admin-dashboard');
                  }
                }}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer shadow-3xs flex items-center justify-center ${
                  currentRole !== 'guest' 
                    ? 'bg-[#EAEFD9] border-[#C5D59A] text-[#1E3B2C] hover:bg-[#2D5A43] hover:text-white' 
                    : 'bg-[#FCFAF2] border-[#DCDBCC] hover:bg-[#2E5A44]/10 text-[#2E5A44]'
                }`}
                title={currentRole !== 'guest' ? `View Registered Dashboard` : 'Login / Register account'}
              >
                <User className="h-4.5 w-4.5" />
              </button>

              {/* Dynamic Logout switch if logged in */}
              {currentRole !== 'guest' && (
                <button
                  onClick={() => {
                    onSwitchRole('guest');
                    setActiveTab('home');
                  }}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
                  title="Logout from Account"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              )}

            </div>
          </div>
        </div>
      </header>

      {/* 2. BELOW HEADER - YELLOW ALTERNATING BANNER OFFER BAR */}
      <div 
        id="yellow-offer-banner" 
        className="mt-16 h-10 bg-[#FAD949] text-[#1E3B2C] border-b border-[#EBC624] flex items-center justify-center font-semibold text-xs relative select-none"
      >
        {activeOfferIndex === 0 ? (
          <div className="flex items-center space-x-1.5 transition-all duration-500 animate-fade-in font-mono text-[10px] sm:text-xs uppercase tracking-wider font-bold">
            <Tag className="h-3.5 w-3.5 text-amber-900 shrink-0" />
            <span>Use Coupon Code <strong className="bg-[#1E3B2C] text-white px-1.5 py-0.5 rounded text-[10px]">FIRSTBUY</strong> for 15% Discount</span>
          </div>
        ) : (
          <div className="flex items-center space-x-1.5 transition-all duration-500 animate-fade-in font-mono text-[10px] sm:text-xs uppercase tracking-wider font-bold">
            <Sparkles className="h-3.5 w-3.5 text-[#2E5A44] shrink-0" />
            <span>Get Extra discounts on online payments</span>
          </div>
        )}
      </div>

      {/* 3. HAMBURGER SIDE DRAWER MENU (RESPONSIVE VIEWPORT COMS) */}
      {drawerOpen && (
        <div id="navigation-sidebar-drawer" className="fixed inset-0 z-50 overflow-hidden font-sans">
          {/* Backdrop screen */}
          <div 
            className="absolute inset-0 bg-[#1E3B2C]/50 backdrop-blur-xs transition-opacity" 
            onClick={() => setDrawerOpen(false)}
          />

          <div className="absolute inset-y-0 left-0 max-w-xs w-full bg-[#FCFAF2] shadow-2xl flex flex-col justify-between border-r border-[#E9E4D4] animate-fade-in pl-6 pr-6 py-6 font-semibold select-none">
            
            {/* Drawer top brand details */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#E8E2D2] pb-4">
                <div className="flex items-center space-x-2">
                  <Leaf className="h-5 w-5 text-[#2E5A44]" />
                  <span className="font-serif text-lg font-bold text-[#1E3B2C]">Ayurveez HQ</span>
                </div>
                <button 
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 bg-neutral-100 hover:bg-neutral-200 text-gray-500 hover:text-gray-800 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Core Links with Accordion on Products */}
              <div className="space-y-4 font-serif text-base text-[#1E3B2C]">
                
                {currentRole === 'admin' && (
                  <button
                    onClick={() => { setActiveTab('admin-dashboard'); setDrawerOpen(false); }}
                    className="w-full text-left py-2.5 px-3.5 bg-[#EAEFD9] border border-[#C5D59A] text-[#1E3B2C] hover:bg-[#2E5A43] hover:text-white rounded-xl transition-all flex items-center justify-between group font-sans font-bold text-xs uppercase tracking-wider"
                  >
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-[#2E5A44] group-hover:text-amber-300" />
                      Vaidya Admin Desk
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#2E5A44] group-hover:text-white" />
                  </button>
                )}

                {/* Home Link */}
                <button
                  onClick={() => { onSwitchRole('guest'); setActiveTab('home'); setDrawerOpen(false); }}
                  className="w-full text-left py-2 hover:text-[#2E5A44] transition-colors flex items-center justify-between group"
                >
                  <span>Home</span>
                  <ArrowRight className="h-3 w-3 text-transparent group-hover:text-[#2E5A44] transition-colors" />
                </button>

                {/* Nested products Accordion dropdown directly below Home as requested */}
                <div className="space-y-2">
                  <button
                    onClick={() => setDrawerProductsOpen(prev => !prev)}
                    className="w-full text-left py-2 hover:text-[#2E5A44] transition-colors flex items-center justify-between group"
                  >
                    <span className="flex items-center">
                      Products
                      <ChevronDown className={`h-4 w-4 ml-1.5 transition-transform ${drawerProductsOpen ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  
                  {drawerProductsOpen && (
                    <div className="pl-4 border-l-2 border-[#2E5A44]/30 space-y-2 py-1 text-xs font-sans font-semibold text-gray-700">
                      <button onClick={() => handleCategoryClick('all')} className="block w-full text-left py-1 hover:text-[#2E5A44] transition-colors">All Products</button>
                      <button onClick={() => handleCategoryClick('medicine')} className="block w-full text-left py-1 hover:text-[#2E5A44] transition-colors">Medicines</button>
                      <button onClick={() => handleCategoryClick('cosmetics')} className="block w-full text-left py-1 hover:text-[#2E5A44] transition-colors">Skin & Hair Care</button>
                      <button onClick={() => handleCategoryClick('immunity')} className="block w-full text-left py-1 hover:text-[#2E5A44] transition-colors">Weight & Immunity</button>
                      <button onClick={() => handleCategoryClick('wellness')} className="block w-full text-left py-1 hover:text-[#2E5A44] transition-colors">Daily Health</button>
                    </div>
                  )}
                </div>

                {/* Remaining Links */}
                <button
                  onClick={() => { onSwitchRole('guest'); setActiveTab('treatments'); setDrawerOpen(false); }}
                  className="w-full text-left py-2 hover:text-[#2E5A44] transition-colors flex items-center justify-between group"
                >
                  <span>Treatments</span>
                  <ArrowRight className="h-3 w-3 text-transparent group-hover:text-[#2E5A44] transition-colors" />
                </button>

                <button
                  onClick={() => { onSwitchRole('guest'); setActiveTab('prakruti-info'); setDrawerOpen(false); }}
                  className="w-full text-left py-2 hover:text-[#2E5A44] transition-colors flex items-center justify-between group"
                >
                  <span>Prakruti & Agni Pariksha</span>
                  <ArrowRight className="h-3 w-3 text-transparent group-hover:text-[#2E5A44] transition-colors" />
                </button>

                <button
                  onClick={() => { onSwitchRole('guest'); setActiveTab('contact'); setDrawerOpen(false); }}
                  className="w-full text-left py-2 hover:text-[#2E5A44] transition-colors flex items-center justify-between group"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-3 w-3 text-transparent group-hover:text-[#2E5A44] transition-colors" />
                </button>

              </div>

              {/* Direct Login status inside drawer */}
              <div className="pt-4 border-t border-[#E8E2D2]">
                <span className="text-[9px] font-bold font-mono tracking-widest uppercase text-gray-400 block mb-3">
                  Account Status Detail
                </span>

                {currentRole === 'guest' ? (
                  <button
                    onClick={() => {
                      setActiveTab('login');
                      setDrawerOpen(false);
                    }}
                    className="w-full py-2.5 bg-[#2E5A44] text-white rounded-lg text-xs font-mono font-bold tracking-widest uppercase text-center block hover:bg-[#1E3B2C] transition-colors"
                  >
                    Login / Register
                  </button>
                ) : (
                  <div className="bg-[#EAEFD9] border border-[#C5D59A] px-3 py-2 rounded-xl text-[11px] text-[#1E3B2C] space-y-1.5">
                    <span className="block font-bold">
                      Active: {currentRole === 'patient' ? patientName : currentRole === 'admin' ? 'Admin Vaidya' : 'Dr. Devrat'}
                    </span>
                    <button 
                      onClick={() => {
                        onSwitchRole('guest');
                        setActiveTab('home');
                        setDrawerOpen(false);
                      }}
                      className="text-[10px] text-red-600 font-bold font-mono uppercase block hover:underline"
                    >
                      Disconnect account ✕
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Drawer bottom info */}
            <div className="text-[10px] text-gray-500 font-mono space-y-1">
              <span>Ayurveez Healthcare Support:</span>
              <a href="tel:+918271890090" className="block text-gray-800 font-bold hover:underline">+91-8271890090</a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
