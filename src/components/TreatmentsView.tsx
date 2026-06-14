import React, { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';

interface Treatment {
  id: string;
  name: string;
  slogan: string;
  duration: string;
  price: number;
  image: string;
  description: string;
  benefits: string[];
  indication: string;
}

const TREATMENTS: Treatment[] = [
  {
    id: "shirodhara",
    name: "Shirodhara (Nervous Soothing Elixir)",
    slogan: "Liquid warmth stream poured on forehead to quiet high-firing circuits.",
    duration: "45 Minutes",
    price: 1899,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop",
    description: "An authentic therapy where warm medicated sesame oil, herbal decoctions, or buttermilk is poured in a continuous rhythmic stream onto the forehead (Ajna Chakra). This calms the central nervous system, melts mental exhaustion, regulates erratic sleeping habits, and stabilizes heightened Vata energy.",
    benefits: ["Soothes psychological fatigue & high stress", "Deeply regulates natural melatonin circadian cycles", "Controls premature hair thinning & head-heat", "Brings absolute sensory and emotional quietude"],
    indication: "Indicated for insomnia, chronic anxiety, burnout, migraines, and high-tech occupational fatigue."
  },
  {
    id: "abhyanga",
    name: "Abhyanga (Warm Medicated Massage)",
    slogan: "Rhythmic full-body oil work to flush physical toxins and boost stamina.",
    duration: "60 Minutes",
    price: 1599,
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
    description: "A luxury manual rhythmic full body therapy using custom herbal oils blended corresponding to your specific dominant Dosha. Performed with synchronized strokes following arterial routes, it dilates blockages (rotas), releases cellular acids, tones deep muscles, and soft-conditions skins.",
    benefits: ["Nourishes the body layers (Dhatus) and slows biological aging", "Relieves general body ache, spinal rigidity, and joint stiffness", "Flushes subcutaneous metabolic impurities & skin toxins", "Sharpens systemic blood circulation and muscle flexibility"],
    indication: "Indicated for chronic exhaustion, gym muscle wear, dry skin, and nervous system fatigue."
  },
  {
    id: "panchakarma-detox",
    name: "Classic Panchakarma (Cellular Purifying Suite)",
    slogan: "Deep 5-fold scientific purification to completely eject age-old residues.",
    duration: "Daily sessions over 7 Days",
    price: 14999,
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=600&auto=format&fit=crop",
    description: "The ultimate Ayurvedic deep purification system. Panchakarma consists of Purvakarma (internal and external oil lubrication), Pradhanakarma (five scientific ejecting therapies like Vamana, Virechana, Basti, Nasya, Raktamokshana) and Paschatkarma (strict post-purifying diet reconstitution). Cleanses systemic residues to revert cell functions to native health states.",
    benefits: ["Completely resets gastro-intestinal Agni fire", "Eject deep congenital toxins from blood & bone layers", "Reverses chronic auto-immune inflammatory triggers", "Optimizes internal organs (kidneys, liver, colon) capabilities"],
    indication: "Indicated for chronic joint arthritis, metabolic triggers, heavy digestion malfunctions, and skin psoriasis."
  },
  {
    id: "janu-basti",
    name: "Janu Basti (Knee Joint Nourishment)",
    slogan: "Warm herbal oil reservoir therapy built onto weary, creaking joints.",
    duration: "45 Minutes",
    price: 1200,
    image: "https://images.unsplash.com/photo-1519823551278-64ac928349d2?q=80&w=600&auto=format&fit=crop",
    description: "A specialized therapy for structural knee restoration. A secure leak-proof circular dam is constructed using black-gram paste over the knee joint, which is then loaded with warm medicated oils like Dhanwantharam Tailam or Mahanarayana Tailam. The deep oil soak nurtures osteoclasts and lubricates synovial pouches.",
    benefits: ["Restores depleting joint fluid lubrication", "Soothes osteo-arthritis and knee ligament strains", "Restores local bone flexibility and walking power", "Improves local tissue blood supplies"],
    indication: "Indicated for knee pain, wear-and-tear of bones, stiffness during morning standing, or joint friction sound."
  },
  {
    id: "nasya-therapy",
    name: "Nasya (Nasal Bio-Drip)",
    slogan: "Herbal drop drips via nasal routes to clear optical, cervical, & mind channels.",
    duration: "30 Minutes",
    price: 850,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400&auto=format&fit=crop",
    description: "Nasal administration of medicated drops (such as Anu Tailam or Shadbindu Tailam) preceded by light localized massage and hot steam of face and chest. The nose is considered the direct gateway to the brain and head channels. It purifies respiratory sinuses and cleanses sensory faculties located in the head.",
    benefits: ["Eases chronic sinuses, congestion, and breathing allergies", "Soothes neck muscular stiffness and frozen shoulder tension", "Fights premature graying hair roots and head heaviness", "Improves cognitive clarity, vision resolution, and speech tone"],
    indication: "Indicated for chronic allergic rhinitis, neck stiffness, sinusitis, and stress headaches."
  }
];

export default function TreatmentsView() {
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  
  // Appointment Form States
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('11:00 AM');
  const [formError, setFormError] = useState('');

  const handleBookTreatment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim() || !bookingDate) {
      setFormError('Please fill out all mandatory fields to initiate clinical slot reservation.');
      return;
    }
    setFormError('');
    setBookingSuccess(true);
  };

  return (
    <div id="treatments-view-space" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Intro Header */}
      <div className="border-b border-[#E8E2D2] pb-6 mb-12 text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold font-mono tracking-widest text-[#9A7D46] uppercase block mb-1">
          SANCTUARY WELLNESS CLINIC
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3B2C]">
          Authentic Ayurvedic Shodhana & Samhana Treatments
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-xl mx-auto">
          Experience classical physical procedures performed on-site at our traditional wellness hub using wood-pressed oils and pure hand-ground herbal extracts administered by licensed therapists.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Space: Treatments Grid */}
        <div className="lg:col-span-8 space-y-8">
          {TREATMENTS.map((treat) => (
            <div 
              key={treat.id}
              className={`bg-white rounded-3xl border transition-all overflow-hidden flex flex-col md:flex-row ${
                selectedTreatment?.id === treat.id 
                  ? 'border-[#2E5A44] shadow-md ring-1 ring-[#2E5A44]/10' 
                  : 'border-[#E4DDCE] hover:border-[#2E5A44]/40 hover:shadow-2xs'
              }`}
            >
              {/* Therapy Image */}
              <div className="md:w-1/3 h-52 md:h-auto relative bg-[#1E3B2C]">
                <img referrerPolicy="no-referrer" src={treat.image} alt={treat.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-[#FCFAF2] text-[#2E5A44] font-mono text-[9px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md shadow-2xs">
                  {treat.duration}
                </div>
              </div>

              {/* Therapy Details */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="font-serif text-lg font-bold text-[#1E3B2C] leading-snug">
                      {treat.name}
                    </h3>
                    <span className="text-md font-bold text-[#2E5A44] shrink-0 font-mono bg-[#EAEFD9] px-2.5 py-1 rounded-lg">
                      ₹{treat.price}
                    </span>
                  </div>

                  <p className="text-[11px] font-mono tracking-wide text-[#9A7D46] italic mb-3">
                    “ {treat.slogan} ”
                  </p>

                  <p className="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                    {treat.description}
                  </p>

                  <div className="text-[11px] text-gray-500 bg-[#FCFAF5] p-2.5 rounded-lg border border-[#F2ECE1] mb-4 flex items-start space-x-2">
                    <AlertCircle className="h-4 w-4 text-[#9A7D46] shrink-0 mt-0.5" />
                    <span><strong className="text-gray-700 font-bold">Indication:</strong> {treat.indication}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-[#FCFAF2]">
                  {/* Miniature bullet benefits list */}
                  <div className="text-[10px] text-emerald-800 font-semibold space-y-1">
                    <span className="block">✓ {treat.benefits[0]}</span>
                    <span className="block">✓ {treat.benefits[1]}</span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedTreatment(treat);
                      setBookingSuccess(false);
                      // Scroll to target form smoothly on mobile
                      document.getElementById('treatment-booking-card')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all uppercase ${
                      selectedTreatment?.id === treat.id 
                        ? 'bg-[#2E5A44] text-white shadow-xs' 
                        : 'bg-[#2E5A44]/10 text-[#2E5A44] hover:bg-[#2E5A44] hover:text-white'
                    }`}
                  >
                    {selectedTreatment?.id === treat.id ? 'Active Selection' : 'Select Therapy'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Space: Booking Widget Card */}
        <div id="treatment-booking-card" className="lg:col-span-4 bg-white border border-[#E4DDCE] rounded-3xl p-6 sm:p-8 shadow-2xs sticky top-48">
          
          <div className="border-b border-[#F0EAD6] pb-4 mb-6">
            <h3 className="font-serif text-lg font-bold text-[#1E3B2C] flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-[#9A7D46]" />
              <span>Sadhana Appointment</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-1">
              Select an Ayurvedic procedure relative to your physical condition, then lock down a certified slot.
            </p>
          </div>

          {selectedTreatment ? (
            <div>
              <div className="bg-[#2E5A44]/5 border border-[#2E5A44]/10 rounded-2xl p-4 mb-6">
                <span className="text-[9px] font-bold font-mono tracking-wider text-[#9A7D46] uppercase block">
                  SELECTED MEDICAL THERAPY
                </span>
                <span className="font-serif text-sm font-bold text-[#1E3B2C] block mt-1">
                  {selectedTreatment.name}
                </span>
                <div className="flex items-center justify-between text-xs font-mono font-bold text-[#2E5A44] mt-2">
                  <span>Duration: {selectedTreatment.duration}</span>
                  <span>Fee: ₹{selectedTreatment.price}</span>
                </div>
              </div>

              {bookingSuccess ? (
                <div className="text-center py-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                  <CheckCircle className="h-10 w-10 text-[#2E5A44] mx-auto mb-2" />
                  <h4 className="text-xs font-bold text-[#1E3B2C] font-mono uppercase">Reservation Registered!</h4>
                  <p className="text-[10px] text-gray-600 mt-1">
                    Pranams, <strong className="font-bold">{patientName}</strong>! Your clinical slot for {selectedTreatment.name.split(' ')[0]} on {bookingDate} at {bookingTime} is provisionally secured. Our medical desk will contact you via {patientPhone} for confirmation.
                  </p>
                  <button
                    onClick={() => {
                      setBookingSuccess(false);
                      setPatientName('');
                      setPatientPhone('');
                      setBookingDate('');
                    }}
                    className="mt-4 px-4 py-1.5 bg-[#2E5A44] text-white font-mono text-[10px] rounded-lg hover:bg-[#1E3B2C] transition-colors uppercase font-bold"
                  >
                    Schedule Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookTreatment} className="space-y-4">
                  {formError && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-[10px] font-mono leading-relaxed font-bold">
                      ✕ {formError}
                    </div>
                  )}

                  <div>
                    <label className="block text-[10px] font-bold font-mono uppercase text-[#8A795D] mb-1">
                      Seeker Full Name
                    </label>
                    <input 
                      type="text"
                      placeholder="Snehita Patel"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-lg text-[#1E3B2C] focus:outline-hidden font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold font-mono uppercase text-[#8A795D] mb-1">
                      Contact Phone (+91)
                    </label>
                    <input 
                      type="tel"
                      placeholder="94562 20185"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-lg text-[#1E3B2C] focus:outline-hidden font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold font-mono uppercase text-[#8A795D] mb-1">
                        Select Date
                      </label>
                      <input 
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-lg text-[#1E3B2C] focus:outline-hidden font-mono font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold font-mono uppercase text-[#8A795D] mb-1">
                        Preferred Shift
                      </label>
                      <select 
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-lg text-[#1E3B2C] focus:outline-hidden font-mono font-bold"
                      >
                        <option value="09:00 AM">Morning (09:00 AM)</option>
                        <option value="11:00 AM">Morning (11:00 AM)</option>
                        <option value="02:30 PM">Afternoon (02:30 PM)</option>
                        <option value="04:30 PM">Evening (04:30 PM)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#2E5A44] hover:bg-[#1E3B2C] text-white font-mono text-xs font-bold tracking-widest rounded-xl uppercase transition-colors flex items-center justify-center space-x-2 shadow-xs"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Secure My Treatment Slot</span>
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="text-center py-12 px-4 border border-dashed border-[#DCDBCC] rounded-2xl bg-[#FCFAF5]">
              <Clock className="h-8 w-8 text-[#9A7D46]/40 mx-auto mb-2 animate-pulse-subtle" />
              <p className="text-xs text-gray-500 font-medium">
                No procedural therapy selected. Look through our medical catalog on the left, then click "Select Therapy" to initialize reservation.
              </p>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-[#F0EAD6] space-y-3.5">
            <div className="flex items-start space-x-2 text-[11px] text-gray-600">
              <MapPin className="h-4.5 w-4.5 text-[#2E5A44] shrink-0 mt-0.5" />
              <span>
                <strong className="text-gray-800 font-semibold block">On-Site Wellness Sanctum:</strong>
                Ayurveez Bhavan, Level 2, Sector 4, HSR Layout, Bengaluru - 560102.
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
