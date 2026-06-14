import React from 'react';
import { Leaf, Phone, Mail, MapPin, Twitter, Linkedin, Instagram, GraduationCap, ChevronRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="global-ayurveez-footer" className="bg-[#112419] text-[#E2ECE5] border-t-2 border-[#8A795D] pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div id="footer-main-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/10 pb-12 text-left">
          
          {/* Column 1: Brand & Beliefs */}
          <div id="footer-brand-col" className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-[#FCFAF2]/15 p-2 rounded-xl text-[#C5D59A] flex items-center justify-center">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight text-white block animate-fade-in">
                  Ayurveez Healthcare
                </span>
                <span className="text-[9px] font-mono tracking-widest uppercase text-[#A5C384] -mt-1 block">
                  Classical Foundations
                </span>
              </div>
            </div>
            
            <p className="text-xs text-gray-300 leading-relaxed max-w-sm">
              Genuine scripture-based Ayurvedic therapeutic cures, personal herbal combinations, and localized wellness wisdom certified under supreme clinical registry standards.
            </p>

            {/* Social channels icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://x.com/drshankar_ravi" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white/5 hover:bg-[#8A795D] p-2.5 rounded-lg hover:text-white text-gray-300 transition-colors"
                title="Follow on Twitter/X"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a 
                href="https://in.linkedin.com/in/ravi-shankar-sharma-a5242a256" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white/5 hover:bg-[#8A795D] p-2.5 rounded-lg hover:text-white text-gray-300 transition-colors"
                title="Connect on LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="https://instagram.com/drshankar.ravi" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white/5 hover:bg-[#8A795D] p-2.5 rounded-lg hover:text-white text-gray-300 transition-colors"
                title="Follow on Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div id="footer-links-col" className="space-y-4">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-[#C5D59A] border-b border-white/5 pb-2">
              Navigation Space
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-gray-300">
              <li>
                <button 
                  onClick={() => onNavigate('home')} 
                  className="hover:text-white transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <ChevronRight className="h-3 w-3 text-[#8A795D]" />
                  <span>Home Space</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('products')} 
                  className="hover:text-white transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <ChevronRight className="h-3 w-3 text-[#8A795D]" />
                  <span>Apothecary Combos</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('treatments')} 
                  className="hover:text-white transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <ChevronRight className="h-3 w-3 text-[#8A795D]" />
                  <span>Therapies & Treatments</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('prakruti-info')} 
                  className="hover:text-white transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <ChevronRight className="h-3 w-3 text-[#8A795D]" />
                  <span>Prakruti & Agni quiz</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('contact')} 
                  className="hover:text-white transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <ChevronRight className="h-3 w-3 text-[#8A795D]" />
                  <span>Contact Our Team</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div id="footer-contact-col" className="space-y-4">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-[#C5D59A] border-b border-white/5 pb-2">
              Reach Out
            </h4>
            <ul className="space-y-3.5 text-xs text-gray-300 font-medium">
              <li className="flex items-start space-x-2">
                <Phone className="h-4 w-4 text-[#C5D59A] shrink-0 mt-0.5" />
                <a href="tel:+918271890090" className="hover:text-white transition-colors font-bold tracking-wide">
                  +91-8271890090
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="h-4 w-4 text-[#C5D59A] shrink-0 mt-0.5" />
                <a href="mailto:ayurveez@gmail.com" className="hover:text-white transition-colors font-semibold break-all">
                  ayurveez@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Academic Portals */}
          <div id="footer-edu-col" className="space-y-4">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-[#C5D59A] border-b border-white/5 pb-2">
              Academic Hub
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              Premium curated databases dedicated to BAMS practitioners, clinical case studies, and traditional organic farming logs.
            </p>
            <a 
              href="https://www.ayurveezedu.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-3.5 py-2.5 bg-white/5 hover:bg-[#8A795D] text-[10px] text-white font-mono font-bold uppercase rounded-xl transition-colors border border-white/10"
              title="Visit Ayurveez Education Portal"
            >
              <GraduationCap className="h-4 w-4 text-[#C5D59A]" />
              <span>Ayurveez Edu Portal ↗</span>
            </a>
          </div>

        </div>

        {/* Corporate copyright lines */}
        <div id="footer-bottom-bar" className="pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] font-mono text-gray-400 gap-4 text-center md:text-left">
          <span>
            © 2026 Ayurveez Healthcare Private Limited. All rights reserved under BAMS standards.
          </span>
          <div className="flex space-x-4 items-center">
            <span className="hover:text-white transition-colors cursor-pointer select-none">Privacy Codes</span>
            <span>✦</span>
            <span className="hover:text-white transition-colors cursor-pointer select-none">Sutra Standards</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
