import React, { useState, useEffect } from 'react';
import { 
  Dna, 
  Sparkles, 
  Heart, 
  Activity, 
  Calendar, 
  CreditCard, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle, 
  User, 
  Clock, 
  ShieldCheck, 
  DollarSign, 
  Apple, 
  BookOpen, 
  ChevronRight, 
  Search 
} from 'lucide-react';
import { PrakrutiAnalysis, Appointment, Product } from '../types';
import { PRAKRUTI_QUESTIONS, PRODUCTS } from '../data';

interface PatientDashboardProps {
  onSelectProduct: (product: Product) => void;
  appointments: Appointment[];
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  patientName: string;
}

export default function PatientDashboard({
  onSelectProduct,
  appointments,
  setAppointments,
  patientName
}: PatientDashboardProps) {
  
  // Storage keys or local cache
  const [patientAge, setPatientAge] = useState<number>(28);
  const [patientOccupation, setPatientOccupation] = useState<string>("Software Engineer");
  const [isPregnant, setIsPregnant] = useState<boolean>(false);
  const [address, setAddress] = useState<string>("B-402, Green Glen Layout, Bangalore");
  const [contactNumber, setContactNumber] = useState<string>("+91 98765 43210");

  // Prakruti Test State
  const [testAnswers, setTestAnswers] = useState<Record<number, 'vata' | 'pitta' | 'kapha'>>({});
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [prakrutiAnalysis, setPrakrutiAnalysis] = useState<PrakrutiAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStatusText, setAnalysisStatusText] = useState<string>("");

  // Appointment Booking State
  const [bookingStep, setBookingStep] = useState<'form' | 'payment' | 'completion'>('form');
  const [appointType, setAppointType] = useState<'Online' | 'Offline'>('Online');
  const [appointDate, setAppointDate] = useState<string>("2026-06-16");
  const [appointTime, setAppointTime] = useState<string>("10:00 AM");
  const [chiefComplaint, setChiefComplaint] = useState<string>("Excessive hair loss with dry frizzy scalp, and frequent acid reflux in late afternoons.");

  // Credit Card mock details
  const [cardNumber, setCardNumber] = useState<string>("4321 0987 6543 2109");
  const [cardHolder, setCardHolder] = useState<string>(patientName.toUpperCase());
  const [cardExpiry, setCardExpiry] = useState<string>("09/29");
  const [cardCvv, setCardCvv] = useState<string>("369");
  const [isPaying, setIsPaying] = useState<boolean>(false);
  const [newlyCreatedAppointment, setNewlyCreatedAppointment] = useState<Appointment | null>(null);

  // WhatsApp Alert overlay trigger
  const [showWhatsAppAlert, setShowWhatsAppAlert] = useState<boolean>(false);

  // Load existing Prakruti analysis if previously performed
  useEffect(() => {
    const saved = localStorage.getItem(`prakruti_analysis_${patientName}`);
    if (saved) {
      try {
        setPrakrutiAnalysis(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to restore cached analysis");
      }
    }
  }, [patientName]);

  // Handle Prakruti Option Selection
  const handleSelectOption = (dosha: 'vata' | 'pitta' | 'kapha') => {
    const q = PRAKRUTI_QUESTIONS[currentQuestionIdx];
    setTestAnswers(prev => ({ ...prev, [q.id]: dosha }));
    
    if (currentQuestionIdx < PRAKRUTI_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    }
  };

  // Trigger Gemini API Analysis
  const handlePerformAnalysis = async () => {
    if (Object.keys(testAnswers).length < PRAKRUTI_QUESTIONS.length) {
      alert("Please answer all elemental questions to chart your Prakruti matrix.");
      return;
    }

    setIsAnalyzing(true);
    const steps = [
      "Securing analytical gates...",
      "Weighing constitutional Vata humors...",
      "Evaluating fiery Pitta metabolic fire...",
      "Analyzing stable Kapha skeletal matrices...",
      "Calculating metabolic adjustments for age & occupation...",
      "Connecting with Dr. Devrat Sharma's server...",
      "Preparing botanical recipes..."
    ];

    // Simulated status rotations
    let tIndex = 0;
    setAnalysisStatusText(steps[0]);
    const interval = setInterval(() => {
      tIndex++;
      if (tIndex < steps.length) {
        setAnalysisStatusText(steps[tIndex]);
      }
    }, 1200);

    try {
      const res = await fetch("/api/analyze-prakruti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: testAnswers,
          age: patientAge,
          pregnant: isPregnant,
          occupation: patientOccupation
        })
      });

      const data = await res.json() as PrakrutiAnalysis;
      setPrakrutiAnalysis(data);
      localStorage.setItem(`prakruti_analysis_${patientName}`, JSON.stringify(data));
    } catch (err) {
      console.error("Clinical analyzer errored.", err);
    } finally {
      clearInterval(interval);
      setIsAnalyzing(false);
    }
  };

  const handleResetQuiz = () => {
    setTestAnswers({});
    setCurrentQuestionIdx(0);
    setPrakrutiAnalysis(null);
    localStorage.removeItem(`prakruti_analysis_${patientName}`);
  };

  // Booking & Mock Payment Flow
  const handleConfirmConsultationDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chiefComplaint.trim()) {
      alert("Please enter your current health complaints.");
      return;
    }
    setBookingStep('payment');
  };

  const handlePerformMockPayment = () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      
      const newAppt: Appointment = {
        id: "AYUR-" + Math.floor(100000 + Math.random() * 900000),
        patientName,
        patientAge,
        patientOccupation,
        patientAddress: address,
        chiefComplaint,
        prakruti: prakrutiAnalysis ? prakrutiAnalysis.dominantDosha : "Not Determined Yet",
        pregnant: isPregnant,
        status: "Waiting",
        type: appointType,
        date: appointDate,
        time: appointTime,
        contactNumber,
        notesByPatient: "User requested instant digital analysis."
      };

      const updated = [newAppt, ...appointments];
      setAppointments(updated);
      localStorage.setItem('ayurveez_appointments', JSON.stringify(updated));

      setNewlyCreatedAppointment(newAppt);
      setBookingStep('completion');
      setShowWhatsAppAlert(true);
    }, 2200);
  };

  return (
    <div id="patient-dashboard-view" className="py-12 bg-[#FAF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Title Banner */}
        <div className="bg-[#1E3B2C] text-white rounded-3xl p-8 sm:p-10 mb-12 shadow-md relative overflow-hidden">
          <div className="absolute right-0 bottom-0 top-0 opacity-15 pointer-events-none translate-x-12 translate-y-12">
            <Heart className="h-96 w-96 text-white stroke-[0.5]" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <div className="bg-[#A5C384]/20 border border-[#A5C384]/30 text-[#A5C384] font-mono uppercase text-[10px] tracking-widest px-3 py-1 rounded-md inline-block mb-3">
              Patient Desk (Free Access)
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Namaste, {patientName}!
            </h2>
            <p className="text-sm text-[#DFEDE3] mt-2 leading-relaxed">
              Unlock dietary alignments matching your cellular Prakruti, manage clinical prescriptions, 
              and schedule live traditional consultation checks.
            </p>
          </div>
        </div>

        {/* PROFILE CRAD / SETTINGS */}
        <div className="bg-white rounded-2xl p-6 border border-[#E8E2D2] mb-12">
          <h3 className="font-serif text-lg font-bold text-[#1E3B2C] mb-4 flex items-center space-x-2">
            <User className="h-5 w-5 text-[#2E5A44]" />
            <span>Patient Consultation Profile</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-1">Age</label>
              <input 
                type="number" 
                value={patientAge} 
                onChange={(e) => setPatientAge(Number(e.target.value))}
                className="w-full text-xs font-semibold bg-[#FCFAF2] border border-[#E1D1B5] p-2.5 rounded-lg focus:outline-hidden text-[#1E3B2C]"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-1">Occupation</label>
              <input 
                type="text" 
                value={patientOccupation} 
                onChange={(e) => setPatientOccupation(e.target.value)}
                className="w-full text-xs font-semibold bg-[#FCFAF2] border border-[#E1D1B5] p-2.5 rounded-lg focus:outline-hidden text-[#1E3B2C]"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-1">Contact WhatsApp</label>
              <input 
                type="text" 
                value={contactNumber} 
                onChange={(e) => setContactNumber(e.target.value)}
                className="w-full text-xs font-semibold bg-[#FCFAF2] border border-[#E1D1B5] p-2.5 rounded-lg focus:outline-hidden text-[#1E3B2C]"
              />
            </div>
            <div className="lg:col-span-2 flex items-center mt-5 sm:mt-6 pl-2">
              <input 
                type="checkbox" 
                id="pregnant"
                checked={isPregnant}
                onChange={(e) => setIsPregnant(e.target.checked)}
                className="h-4 w-4 bg-emerald-50 text-emerald-600 border-gray-350 rounded-sm focus:ring-emerald-500 mr-2 cursor-pointer"
              />
              <label htmlFor="pregnant" className="text-xs font-bold text-gray-700 cursor-pointer flex flex-col">
                <span>Are you currently pregnant?</span>
                <span className="text-[10px] font-medium text-amber-600 font-serif italic">Applies specialized mild herbal filters.</span>
              </label>
            </div>
          </div>
        </div>

        {/* TWO COLUMN GRID : 1. Prakruti, 2. Book Consult & History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT SIDE: Prakruti Evaluation Suite (7 cols) */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Prakruti Core Panel */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D2] shadow-xs relative">
              
              <div className="absolute top-6 right-6 text-emerald-800">
                <Dna className="h-8 w-8 opacity-20" />
              </div>

              {!prakrutiAnalysis ? (
                <div>
                  <div className="mb-6">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#9A7D46] uppercase">
                      DIAGNOSTIC QUESTIONNAIRE
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#1E3B2C] mt-1">
                      Determine Your Bio-Prakruti Matrix
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      Our expert dynamic logic estimates your elemental alignment (Sattva-Rajas-Tamas & Doshas) 
                      to customize your recovery advice instantly.
                    </p>
                  </div>

                  {/* Quiz Stepper */}
                  <div className="mb-6 bg-[#FCFAF2] rounded-2xl border border-[#EBE5D6] p-4">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#8C7A5C] mb-3">
                      <span>QUESTION {currentQuestionIdx + 1} OF {PRAKRUTI_QUESTIONS.length}</span>
                      <span>{Math.round(((currentQuestionIdx + 1) / PRAKRUTI_QUESTIONS.length) * 100)}% COMPLETE</span>
                    </div>
                    {/* Progress bar */}
                    <div className="w-full h-1.5 bg-[#EFEBE0] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#2E5A44] transition-all duration-300"
                        style={{ width: `${((currentQuestionIdx + 1) / PRAKRUTI_QUESTIONS.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Active Question Panel */}
                  <div className="space-y-4">
                    <div className="bg-emerald-50/40 border border-emerald-100 p-4 rounded-xl">
                      <span className="text-[10px] font-bold font-mono text-[#2E5A44] uppercase tracking-wider block mb-1">
                        Category: {PRAKRUTI_QUESTIONS[currentQuestionIdx].category}
                      </span>
                      <h4 className="font-serif text-base sm:text-lg font-bold text-[#1E3B2C] leading-snug">
                        {PRAKRUTI_QUESTIONS[currentQuestionIdx].question}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 gap-3 pt-2">
                      {PRAKRUTI_QUESTIONS[currentQuestionIdx].options.map((opt, idx) => {
                        const optionLetter = String.fromCharCode(65 + idx);
                        const isChosen = testAnswers[PRAKRUTI_QUESTIONS[currentQuestionIdx].id] === opt.dosha;
                        
                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectOption(opt.dosha)}
                            className={`p-4 rounded-2xl text-left text-xs sm:text-sm font-medium border transition-all duration-300 flex items-start space-x-3 ${
                              isChosen 
                                ? 'bg-[#EAEFD9] border-[#2E5A44] text-[#1E3B2C] font-semibold'
                                : 'bg-[#FCFAF5] border-[#E8E2D2] hover:bg-[#F3EFE3] text-gray-700'
                            }`}
                          >
                            <span className="bg-[#C5D59A] text-[#1E3B2C] w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 font-bold font-mono">
                              {optionLetter}
                            </span>
                            <span>{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation & backup submission buttons */}
                  <div className="flex justify-between items-center mt-6 pt-6 border-t border-[#F2ECE0]">
                    <button
                      onClick={() => {
                        if (currentQuestionIdx > 0) {
                          setCurrentQuestionIdx(prev => prev - 1);
                        }
                      }}
                      disabled={currentQuestionIdx === 0}
                      className="px-4 py-2 border border-gray-350 text-gray-600 rounded-xl text-xs hover:bg-[#FCFAF5] disabled:opacity-40 font-semibold"
                    >
                      Previous Question
                    </button>

                    {Object.keys(testAnswers).length === PRAKRUTI_QUESTIONS.length && (
                      <button
                        onClick={handlePerformAnalysis}
                        className="bg-[#2E5A44] text-white px-6 py-3 rounded-xl text-xs font-bold hover:bg-[#1E3B2C] transition-shadow shadow-sm animate-pulse"
                      >
                        Calculate Vedic Prakruti Profile ✦
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* SECTION OR COMPILATION COMPLETED: SHOW RESULTS VIEW */
                <div className="space-y-6">
                  
                  {/* Title and reset indicator */}
                  <div className="flex items-center justify-between border-b border-[#F0EAD8] pb-4">
                    <div>
                      <span className="text-[10px] font-mono bg-[#EAEFD9] text-[#2E5A44] px-2 py-1 rounded-full font-bold uppercase tracking-wider">
                        Analysis Complete
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#1E3B2C] mt-1.5">
                        Your Prakruti: <span className="text-[#2E5A44]">{prakrutiAnalysis.dominantDosha}</span>
                      </h3>
                    </div>

                    <button
                      onClick={handleResetQuiz}
                      className="text-xs font-bold text-[#8A795D] hover:text-[#2E5A44] underline"
                    >
                      Redo Diagnostic
                    </button>
                  </div>

                  {/* Dynamic Dosha Progress Grid */}
                  <div className="p-5 bg-[#FCFAF5] border border-[#ECE5CD] rounded-2xl space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-[#8C7B5B]">
                      Dosha Balance Metric
                    </h4>
                    
                    <div className="space-y-3 font-semibold text-xs text-gray-800">
                      {/* VATA BAR */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="flex items-center text-xs text-sky-950 font-bold">
                            <span className="w-2.5 h-2.5 bg-sky-400 rounded-full mr-1.5 inline-block" />
                            Vata (Air & Space element - Movement / Focus)
                          </span>
                          <span className="font-mono">{prakrutiAnalysis.scores.vata}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-sky-400" style={{ width: `${prakrutiAnalysis.scores.vata}%` }} />
                        </div>
                      </div>

                      {/* PITTA BAR */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="flex items-center text-xs text-[#E0533C] font-semibold">
                            <span className="w-2.5 h-2.5 bg-[#E0533C] rounded-full mr-1.5 inline-block" />
                            Pitta (Fire & Water element - Metabolism / Digestion)
                          </span>
                          <span className="font-mono">{prakrutiAnalysis.scores.pitta}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-[#E0533C]" style={{ width: `${prakrutiAnalysis.scores.pitta}%` }} />
                        </div>
                      </div>

                      {/* KAPHA BAR */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="flex items-center text-xs text-emerald-800 font-semibold">
                            <span className="w-2.5 h-2.5 bg-emerald-600 rounded-full mr-1.5 inline-block" />
                            Kapha (Water & Earth element - Structural / Strength)
                          </span>
                          <span className="font-mono">{prakrutiAnalysis.scores.kapha}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-600" style={{ width: `${prakrutiAnalysis.scores.kapha}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Gemini Summary Paragraph */}
                  <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 text-xs sm:text-sm text-[#1E3B2C] leading-relaxed">
                    <p className="font-bold flex items-center text-[10px] uppercase font-mono tracking-wider text-[#2E5A44] mb-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#D4AF37] mr-1.5" />
                      Vaidya Clinical Insight:
                    </p>
                    {prakrutiAnalysis.summary}
                  </div>

                  {/* DIET ADVICE BLOCKS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-50/30 rounded-2xl border border-[#D5E1D0]">
                      <h5 className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#2E5A44] mb-2 flex items-center">
                        <Apple className="h-4 w-4 mr-1.5 text-[#2E5A44]" />
                        Ahara: Foods to Favor
                      </h5>
                      <ul className="space-y-1.5">
                        {prakrutiAnalysis.dietAdvice.favor.map((f, i) => (
                          <li key={i} className="text-xs text-gray-700 flex items-start">
                            <span className="text-emerald-700 font-bold mr-1.5">✓</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-rose-50/20 rounded-2xl border border-rose-200/50">
                      <h5 className="text-[10px] font-bold font-mono uppercase tracking-wider text-rose-700 mb-2 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1.5 text-rose-600" />
                        Apathyas: Foods to Avoid
                      </h5>
                      <ul className="space-y-1.5">
                        {prakrutiAnalysis.dietAdvice.avoid.map((f, i) => (
                          <li key={i} className="text-xs text-gray-700 flex items-start">
                            <span className="text-rose-600 font-bold mr-1.5">✗</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CUSTOM RECIPE SECTION */}
                  <div className="p-5 bg-stone-50 border border-stone-200 rounded-2xl/10">
                    <h5 className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#8A795D] mb-1 flex items-center">
                      <BookOpen className="h-4 w-4 mr-1.5 text-[#8A795D]" />
                      Siddha Pathya: Healing Recipe
                    </h5>
                    <p className="text-xs text-[#2E3C32] italic leading-relaxed pt-1 font-serif">
                      "{prakrutiAnalysis.dietAdvice.customRecipe}"
                    </p>
                  </div>

                  {/* LIFESTYLE ACTION CARDS */}
                  <div className="p-4 bg-[#FCFAF5] rounded-xl border border-amber-250/20">
                    <h5 className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#9E7D46] mb-3">
                      Daily Ritucharya (Lifestyle Regimen)
                    </h5>
                    <div className="space-y-2 text-xs text-gray-700">
                      {prakrutiAnalysis.lifestyleAdvice.map((la, i) => (
                        <div key={i} className="flex items-start">
                          <div className="bg-[#BBA272]/30 text-[#6D552F] w-5 h-5 rounded-full inline-flex items-center justify-center font-bold font-mono mr-2 shrink-0">
                            {i + 1}
                          </div>
                          <span>{la}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RECOMMENDED AYURVEEZ PRODUCTS */}
                  <div className="pt-4 border-t border-[#E8E2D2]">
                    <h5 className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#2E5A44] mb-3">
                      Physician-Selected Herbal Combos Suitabilities
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PRODUCTS.filter(p => 
                        prakrutiAnalysis.recommendedCombos.some(rc => 
                          rc.toLowerCase().includes(p.title.split(' ')[0].toLowerCase()) || 
                          rc.toLowerCase().includes(p.id.split('-')[0].toLowerCase()) ||
                          prakrutiAnalysis.dominantDosha.includes('Pitta') && p.id === 'hair-fall-combo' ||
                          prakrutiAnalysis.dominantDosha.includes('Vata') && p.id === 'medhya-rasayana-combo' ||
                          prakrutiAnalysis.dominantDosha.includes('Kapha') && p.id === 'healthy-liver-combo'
                        )
                      ).map(prod => (
                        <div 
                          key={prod.id}
                          className="bg-white border border-[#E1D1B5] rounded-xl p-3 flex justify-between items-center cursor-pointer hover:border-[#2E5A44] transition-all"
                          onClick={() => onSelectProduct(prod)}
                        >
                          <div className="flex items-center space-x-2">
                            <img referrerPolicy="no-referrer" src={prod.image} alt={prod.title} className="w-10 h-10 object-cover rounded-lg" />
                            <div>
                              <h6 className="text-[11px] font-semibold text-[#1E3B2C] leading-tight select-none">
                                {prod.title}
                              </h6>
                              <span className="text-[10px] text-gray-500 font-bold font-mono">₹{prod.price}</span>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-stone-400" />
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* LOADING MODAL */}
              {isAnalyzing && (
                <div id="prakruti-loading" className="absolute inset-0 bg-[#FCFAF0]/95 backdrop-blur-xs flex flex-col items-center justify-center p-8 text-center rounded-3xl z-30 transition-all">
                  <div className="relative mb-6">
                    <div className="h-16 w-16 border-4 border-dashed border-[#2E5A44] rounded-full animate-spin"></div>
                    <LeafPulseIcon />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-[#1E3B2C] animate-pulse">
                    Evaluating Ayurvedic Humors
                  </h4>
                  <p className="text-xs text-gray-600 mt-2 max-w-xs block min-h-[40px]">
                    {analysisStatusText}
                  </p>
                  <div className="mt-8 text-[10px] font-mono text-amber-600 block">
                    Vata · Pitta · Kapha · Ojas Calculations
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* RIGHT SIDE (5 cols): Consultation booking & Prescription desk */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* BOOKING MODULE AND PROCESS */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D2] shadow-xs">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9A7D46] uppercase">
                CLINIC SERVICES
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1E3B2C] mb-4">
                Schedule Vaidya Consult
              </h3>

              {bookingStep === 'form' && (
                <form onSubmit={handleConfirmConsultationDetails} className="space-y-4">
                  
                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-1">
                      Consultation Channel
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAppointType('Online')}
                        className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                          appointType === 'Online'
                            ? 'bg-[#EAEFD9] border-[#2E5A44] text-[#1E3B2C]'
                            : 'border-[#E1D1B5] text-gray-600 hover:bg-[#FCFAF5]'
                        }`}
                      >
                        Online/Video
                      </button>
                      <button
                        type="button"
                        onClick={() => setAppointType('Offline')}
                        className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                          appointType === 'Offline'
                            ? 'bg-[#EAEFD9] border-[#2E5A44] text-[#1E3B2C]'
                            : 'border-[#E1D1B5] text-gray-600 hover:bg-[#FCFAF5]'
                        }`}
                      >
                        Offline (Clinic Visit)
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-1">
                        Preferred Date
                      </label>
                      <input 
                        type="date"
                        value={appointDate}
                        onChange={(e) => setAppointDate(e.target.value)}
                        className="w-full text-xs font-semibold bg-[#FCFAF2] border border-[#E1D1B5] p-2 rounded-lg text-[#1E3B2C] focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-1">
                        Time Slot
                      </label>
                      <select
                        value={appointTime}
                        onChange={(e) => setAppointTime(e.target.value)}
                        className="w-full text-xs font-semibold bg-[#FCFAF2] border border-[#E1D1B5] p-2 rounded-lg text-[#1E3B2C] focus:outline-hidden"
                      >
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:30 AM">11:30 AM</option>
                        <option value="02:30 PM">02:30 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="06:00 PM">06:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-1">
                      Chief Complaint & Health Goals
                    </label>
                    <textarea
                      rows={3}
                      value={chiefComplaint}
                      onChange={(e) => setChiefComplaint(e.target.value)}
                      placeholder="List digestive irregularities, sleep disruptions, energy dips, skin conditions, hair conditions..."
                      className="w-full text-xs font-medium bg-[#FCFAF2] border border-[#E1D1B5] p-3 rounded-lg text-[#1E3B2C] focus:outline-hidden"
                    />
                  </div>

                  <div className="bg-[#FCFAF2] border border-[#E9E1CD] p-3.5 rounded-xl space-y-1">
                    <div className="flex justify-between text-xs text-gray-600 font-semibold">
                      <span>Vaidya OPD Fee</span>
                      <span>₹500</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-650 font-bold">
                      <span>Diet Prescription Chart</span>
                      <span className="text-emerald-700">FREE</span>
                    </div>
                    <div className="border-t border-[#EAE3CE] pt-1.5 flex justify-between text-sm text-[#1E3B2C] font-extrabold">
                      <span>Total Amount Payable</span>
                      <span>₹500</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#2E5A44] hover:bg-[#1E3B2C] text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center space-x-2"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Proceed to Secured Payment</span>
                  </button>

                </form>
              )}

              {bookingStep === 'payment' && (
                <div className="space-y-4">
                  <div className="p-3 bg-stone-50 border border-stone-200 rounded-lg text-xs leading-relaxed text-gray-600 flex items-start">
                    <CreditCard className="h-5 w-5 mr-2 text-sky-600 shrink-0 mt-0.5" />
                    <span>Secure Gateway. (This is a 100% simulated sandbox payment to complete the doctor booking queue flow!)</span>
                  </div>

                  {/* Visual Credit Card Graphics */}
                  <div className="bg-gradient-to-r from-emerald-800 to-[#102C1F] text-[#FAF8F5] p-5 rounded-2xl shadow-sm text-xs space-y-6">
                    <div className="flex justify-between items-center">
                      <span className="font-serif italic font-bold text-base">Secured VedicPay</span>
                      <ShieldCheck className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div className="font-mono text-base tracking-widest text-[#EAEFD9]">
                      {cardNumber}
                    </div>
                    <div className="flex justify-between font-mono text-[9px] uppercase tracking-wider text-emerald-250">
                      <div>
                        <span>Card Holder</span>
                        <div className="text-xs text-white font-sans font-bold mt-0.5">{cardHolder}</div>
                      </div>
                      <div className="text-right">
                        <span>Expires</span>
                        <div className="text-xs text-white font-bold mt-0.5">{cardExpiry}</div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Inputs */}
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Card Number</label>
                      <input 
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full text-xs font-semibold bg-[#FCFAF2] border border-[#E1D1B5] p-2 rounded-lg text-[#1E3B2C] font-mono"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Expiration</label>
                        <input 
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full text-xs font-semibold bg-[#FCFAF2] border border-[#E1D1B5] p-2 rounded-lg text-[#1E3B2C]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">CVV Security Code</label>
                        <input 
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full text-xs font-semibold bg-[#FCFAF2] border border-[#E1D1B5] p-2 rounded-lg text-[#1E3B2C]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-4">
                    <button
                      onClick={() => setBookingStep('form')}
                      className="w-1/3 py-3 border border-gray-300 text-gray-600 rounded-xl text-xs hover:bg-stone-50 font-semibold"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePerformMockPayment}
                      disabled={isPaying}
                      className="flex-1 py-3 bg-[#D4AF37] hover:bg-[#BBA272] text-[#1E3B2C] rounded-xl text-xs font-extrabold transition-all tracking-wider uppercase flex items-center justify-center space-x-2"
                    >
                      {isPaying ? (
                        <>
                          <div className="h-4 w-4 border-2 border-emerald-950 border-t-transparent animate-spin rounded-full"></div>
                          <span>Authorizing Fee...</span>
                        </>
                      ) : (
                        <>
                          <DollarSign className="h-4 w-4" />
                          <span>Pay ₹500 Securely</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {bookingStep === 'completion' && newlyCreatedAppointment && (
                <div className="text-center py-6 space-y-4">
                  <div className="inline-flex p-3 bg-emerald-100 text-emerald-800 rounded-full">
                    <CheckCircle2 className="h-10 w-10 text-[#2E5A44]" />
                  </div>
                  
                  <h4 className="font-serif text-lg font-bold text-[#1E3B2C]">
                    Appointment Confirmed!
                  </h4>
                  
                  <p className="text-xs text-gray-600 leading-relaxed max-w-sm mx-auto">
                    Your consultation booking has been synchronized into the Clinician system queue. 
                    Your unique reservation reference code is <span className="font-mono font-bold text-[#2E5A44]">{newlyCreatedAppointment.id}</span>.
                  </p>

                  <div className="p-4 bg-emerald-50/50 border border-emerald-100 text-left rounded-xl text-xs space-y-1 max-w-sm mx-auto">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Method:</span>
                      <span className="font-bold">{newlyCreatedAppointment.type} Meet</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Scheduled:</span>
                      <span className="font-bold">{newlyCreatedAppointment.date} at {newlyCreatedAppointment.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Allocated Vaidya:</span>
                      <span className="font-bold">Dr. Devrat Sharma</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingStep('form')}
                    className="mt-4 px-6 py-2.5 bg-[#FAF8F2] hover:bg-[#F3EFE3] text-[#2E5A44] border border-[#2E5A44] rounded-lg text-xs font-bold transition-colors"
                  >
                    Schedule Another Consultation
                  </button>
                </div>
              )}

            </div>

            {/* PATIENT DIGITAL RECORDS HISTORIES */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D2] shadow-xs">
              <h3 className="font-serif text-lg font-bold text-[#1E3B2C] mb-4 flex items-center space-x-2">
                <Activity className="h-5 w-5 text-[#2E5A44]" />
                <span>My Diagnostic Records</span>
              </h3>

              {appointments.filter(a => a.patientName === patientName).length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-xs">
                  No consultation logs or active bookings identified.
                </div>
              ) : (
                <div className="space-y-4">
                  {appointments.filter(a => a.patientName === patientName).map((appt) => (
                    <div 
                      key={appt.id} 
                      className={`border rounded-2xl p-4 transition-all ${
                        appt.status === "Checked" 
                          ? 'bg-[#FCFAF5] border-[#C5D59A]' 
                          : 'bg-white border-dashed border-[#E1D1B5]'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="text-[10px] font-mono text-[#8C7A5C] block">
                            REF: {appt.id}
                          </span>
                          <span className="text-xs font-bold text-[#1E3B2C]">
                            Vaidya consultation with Chief Doctor
                          </span>
                        </div>
                        <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full ${
                          appt.status === "Checked" 
                            ? 'bg-emerald-100 text-[#2E5A44]' 
                            : 'bg-amber-100 text-[#8C7A5C] animate-pulse'
                        }`}>
                          {appt.status}
                        </span>
                      </div>

                      <div className="text-[10px] text-gray-500 font-medium mb-3">
                        {appt.date} · {appt.time} ({appt.type})
                      </div>

                      {/* Chief complaint snippet */}
                      <div className="text-xs text-gray-700 bg-stone-100/50 p-2.5 rounded-lg mb-3">
                        <span className="font-bold">Reported Symptom: </span>
                        {appt.chiefComplaint}
                      </div>

                      {/* Display Clinical outputs once Doctor submits diagnosis */}
                      {appt.status === "Checked" && (
                        <div className="pt-3 border-t border-[#C5D59A]/40 space-y-2">
                          <div className="text-xs text-slate-800">
                            <span className="font-bold text-[#2E5A44] block">Diagnosis:</span>
                            <span className="italic block mt-0.5 text-gray-700 bg-[#EAEFD9]/30 p-2 rounded-md">{appt.diagnosisNotes || "General Agni Imbalance"}</span>
                          </div>

                          {appt.recommendedMedicines && appt.recommendedMedicines.length > 0 && (
                            <div className="text-xs">
                              <span className="font-bold text-gray-800 block">Recommended Botanical Care:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {appt.recommendedMedicines.map((med, idx) => (
                                  <span key={idx} className="bg-[#EAEFD9] text-[#1E3B2C] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#C5D59A]/50">
                                    {med}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {appt.followUpDate && (
                            <div className="text-[10px] font-mono text-emerald-800 flex items-center pt-1.5 font-bold">
                              <Clock className="h-3.5 w-3.5 mr-1" />
                              <span>Recommended Follow-Up Inspection: {appt.followUpDate}</span>
                            </div>
                          )}
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* WHATSAPP NOTIFICATION OVERLAY SIMULATOR */}
      {showWhatsAppAlert && newlyCreatedAppointment && (
        <div id="whatsapp-notif-box" className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-[#DCF8C6]/95 border border-[#128C7E]/20 rounded-3xl p-4 shadow-2xl animate-bounce-subtle flex items-start space-x-3 backdrop-blur-xs">
          <div className="bg-[#128C7E] text-white p-2.5 rounded-2xl flex items-center justify-center shrink-0">
            <MessageSquare className="h-5 w-5 fill-white text-transparent" />
          </div>
          <div className="flex-1 space-y-1 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-black text-[#075E54]">Ayurveez WhatsApp Alert</span>
              <button 
                onClick={() => setShowWhatsAppAlert(false)}
                className="text-stone-500 hover:text-black font-extrabold text-xs"
              >
                ✕
              </button>
            </div>
            
            <p className="text-[#2B3A2C] leading-snug">
              Hello <span className="font-bold">{newlyCreatedAppointment.patientName}</span>! Your {newlyCreatedAppointment.type} Ayurvedic Consultation 
              with Chief Vaidya Devrat Sharma is booked for <span className="font-bold">{newlyCreatedAppointment.date}</span> at <span className="font-bold">{newlyCreatedAppointment.time}</span>. 
              {newlyCreatedAppointment.type === "Online" ? " Live Meeting link: zoom.us/yvt-kvy-300" : " Address: Ayurveez Clinic Sector-C."}
            </p>
            
            <div className="text-[9px] text-[#075E54]/95 font-bold pt-1">
              Opd Fee ₹500 Paid · Prescriptions synched to Patient desk.
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Leaf Pulse simple loading indicator graphic
function LeafPulseIcon() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="bg-[#2E5A44] p-2 rounded-full text-white animate-pulse">
        <Sparkles className="h-5 w-5" />
      </div>
    </div>
  );
}
