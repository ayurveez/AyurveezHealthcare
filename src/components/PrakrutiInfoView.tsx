import React from 'react';
import { HelpCircle, Star, Sparkles, Heart, ShieldCheck, Flame, Cpu, ArrowRight } from 'lucide-react';

interface PrakrutiInfoViewProps {
  onStartQuiz: () => void;
}

export default function PrakrutiInfoView({ onStartQuiz }: PrakrutiInfoViewProps) {
  return (
    <div id="prakruti-info-view-space" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Intro Header */}
      <div className="border-b border-[#E8E2D2] pb-6 mb-12 text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold font-mono tracking-widest text-[#9A7D46] uppercase block mb-1">
          ANCIENT DIAGNOSTIC BLUEPRINT
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3B2C]">
          Unlocking Prakruti & Agni Pariksha
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-xl mx-auto">
          Ayurveda teaches that perfect wellness is not a generic state, but a personalized equilibrium. By calculating your physical humors (Prakruti) and metabolic fire (Agni), you can unlock true healing.
        </p>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch max-w-6xl mx-auto mb-16">
        
        {/* Left Side: Understand Prakruti */}
        <div className="lg:col-span-8 space-y-8 bg-white border border-[#E9E4D4] rounded-3xl p-6 sm:p-10 shadow-2xs">
          
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#1E3B2C] flex items-center space-x-2">
              <Heart className="h-6 w-6 text-[#2E5A44]" />
              <span>1. Your Prakruti (Genetic Bio-Constitution)</span>
            </h3>
            <p className="text-xs text-gray-600 mt-3 leading-relaxed">
              Determined at the moment of conception, your <strong>Prakruti</strong> represents your original thermodynamic map. It regulates your stature, hair growth cycles, skin behavior, digestion rate, and even sub-conscious psychological reactivities. It is composed of a unique proportion of the three energetic forces (Doshas):
            </p>
          </div>

          {/* Doshas description cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Vata Card */}
            <div className="bg-[#FCFAF5] p-5 rounded-2xl border border-[#ECE5D4] space-y-2">
              <div className="text-amber-800 font-mono text-[10px] uppercase font-bold tracking-widest">
                Air & Ether Elements
              </div>
              <h4 className="font-serif text-base font-bold text-[#1E3B2C]">Vata Dosha</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Governs general movement, neural signaling, and breathing frequencies. Manifests as a slender frame, dry skin, lively curiosity, and light sleep patterns.
              </p>
            </div>

            {/* Pitta Card */}
            <div className="bg-[#FCFAF5] p-5 rounded-2xl border border-[#ECE5D4] space-y-2">
              <div className="text-[#9A7D46] font-mono text-[10px] uppercase font-bold tracking-widest">
                Fire & Water Elements
              </div>
              <h4 className="font-serif text-base font-bold text-[#1E3B2C]">Pitta Dosha</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Governs thermal heat, enzyme production, metabolism, and focus. Manifests as a medium build, warm skin, active hunger, and determined goal-focus.
              </p>
            </div>

            {/* Kapha Card */}
            <div className="bg-[#FCFAF5] p-5 rounded-2xl border border-[#ECE5D4] space-y-2">
              <div className="text-emerald-800 font-mono text-[10px] uppercase font-bold tracking-widest">
                Water & Earth Elements
              </div>
              <h4 className="font-serif text-base font-bold text-[#1E3B2C]">Kapha Dosha</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Governs biological density, cellular structure, joint fluids, and stability. Manifests as a large solid frame, thick skin, calm demeanor, and slow digestion.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#FCFAF2]">
            <h3 className="font-serif text-2xl font-bold text-[#1E3B2C] flex items-center space-x-2">
              <Flame className="h-6 w-6 text-amber-500" />
              <span>2. Your Agni (The Intestinal Fire Realm)</span>
            </h3>
            <p className="text-xs text-gray-600 mt-3 leading-relaxed">
              If Prakruti is your map, <strong>Agni</strong> is the engine. It represents the chemical transformational fire of the stomach and tissues. When Agni is weak, undigested toxin sludge (<strong>Ama</strong>) accumulates, settling into tissues and causing diseases. There are four clinical categories of Agni:
            </p>

            {/* Agni categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 font-sans text-xs">
              <div className="p-4 rounded-xl border border-[#F2EDE1]">
                <strong className="text-emerald-800 font-bold block mb-0.5">Samagni (Balanced State)</strong>
                <span className="text-gray-500 text-[11px]">Enzymes secrete at ideal intervals. Digestion is complete, leading to optimal strength, cellular Ojas, and immune shields.</span>
              </div>

              <div className="p-4 rounded-xl border border-[#F2EDE1]">
                <strong className="text-[#9A7D46] font-bold block mb-0.5">Vishamagni (Irregular State)</strong>
                <span className="text-gray-500 text-[11px]">Typical of Vata humors. Digestion surges or disappears erratically. Triggers intestinal gas, painful bloating, and chronic dry bowels.</span>
              </div>

              <div className="p-4 rounded-xl border border-[#F2EDE1]">
                <strong className="text-amber-800 font-bold block mb-0.5">Tikshnagni (Hyper-Sharp State)</strong>
                <span className="text-gray-500 text-[11px]">Typical of Pitta heat. Digestion is incredibly fast. Causes high stomach acids, burning reflux, hot sweat, and intense irritability when hungry.</span>
              </div>

              <div className="p-4 rounded-xl border border-[#F2EDE1]">
                <strong className="text-[#5E685F] font-bold block mb-0.5">Mandagni (Slow Dull State)</strong>
                <span className="text-gray-500 text-[11px]">Typical of Kapha earthiness. Sluggish metabolic cycles. Food remains unabsorbed, resulting in severe physical heaviness, fatigue, and weight accumulations.</span>
              </div>
            </div>

          </div>

        </div>

        {/* Right Side: Quick Diagnostic CTA */}
        <div className="lg:col-span-4 bg-[#234533] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-2xs">
          
          <div className="space-y-6">
            <div className="bg-white/10 p-3.5 rounded-full inline-flex text-[#C5D59A] animate-pulse-subtle">
              <Sparkles className="h-6 w-6" />
            </div>

            <div>
              <span className="text-[10px] font-bold font-mono tracking-widest text-[#C5D59A] uppercase block">
                FREE DIAGNOSTIC ACCESS
              </span>
              <h3 className="font-serif text-2xl font-bold mt-2 leading-tight">
                Calculate Your Personal Prakruti Profile
              </h3>
            </div>

            <p className="text-xs text-gray-200 leading-relaxed">
              Answer 7 comprehensive diagnostic body-mind questions formulated directly from ancient texts like Charaka Samhita. 
            </p>

            <ul className="text-xs space-y-2 text-[#E2EFD2] font-semibold">
              <li className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-[#C5D59A] shrink-0" />
                <span>Custom nutritional dietary advice</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-[#C5D59A] shrink-0" />
                <span>Adjustments for age & occupation</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-[#C5D59A] shrink-0" />
                <span>Targeted system medicine combos</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-[#C5D59A] shrink-0" />
                <span>Gemini system enhanced insights</span>
              </li>
            </ul>
          </div>

          <button
            onClick={onStartQuiz}
            className="mt-10 w-full py-4 bg-[#FCFAF2] text-[#234533] hover:bg-[#C5D59A] hover:text-[#112519] transition-all font-mono text-xs font-bold tracking-wider rounded-xl uppercase flex items-center justify-center space-x-2 shadow-sm"
          >
            <span>Launch Free Test Portal</span>
            <ArrowRight className="h-4 w-4" />
          </button>

        </div>

      </div>

    </div>
  );
}
