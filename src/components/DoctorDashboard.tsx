import React, { useState } from 'react';
import { 
  Users, 
  Stethoscope, 
  Search, 
  BookmarkCheck, 
  User, 
  Clock, 
  FileText, 
  Plus, 
  Calendar, 
  AlertCircle, 
  Heart, 
  Award,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { Appointment } from '../types';

interface DoctorDashboardProps {
  appointments: Appointment[];
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
}

export default function DoctorDashboard({ appointments, setAppointments }: DoctorDashboardProps) {
  // Navigation tabs of Doctor Portal
  const [activeQueueTab, setActiveQueueTab] = useState<'Waiting' | 'Checked'>('Waiting');
  
  // Selection index
  const [selectedApptId, setSelectedApptId] = useState<string | null>(null);
  
  // Form inputs for Diagnosing Patient
  const [diagnosisNotes, setDiagnosisNotes] = useState<string>("Bile pacifying Pitta depletion diagnosed. Mild hair follicular blockages with heightened systemic core heat. Recommended dietary lifestyle alignment.");
  const [selectedMeds, setSelectedMeds] = useState<string[]>(["Keshya Hair Fall Control Combo", "Tejasvini Glowing Skin Health Trio"]);
  const [followUpDate, setFollowUpDate] = useState<string>("2026-06-30");

  const availableMedsOptions = [
    "Keshya Hair Fall Control Combo",
    "Yakrut-Sanjivani Healthy Liver Combo",
    "Ojas-Urja Super Immunity Pack",
    "Tejasvini Glowing Skin Health Trio",
    "Medhya Rasayana Brain Booster",
    "Madhunashini Sugar & Metabolism",
    "Triphala Digestive Powder",
    "Organic Ghee",
    "Ashwagandha capsules"
  ];

  // Filtering list based on Queue tab
  const filteredAppts = appointments.filter(a => a.status === activeQueueTab);

  // Set selected appointment default once filteredAppts is populated
  React.useEffect(() => {
    if (filteredAppts.length > 0) {
      // Find the first matching one
      if (!selectedApptId || !appointments.find(a => a.id === selectedApptId && a.status === activeQueueTab)) {
        setSelectedApptId(filteredAppts[0].id);
      }
    } else {
      setSelectedApptId(null);
    }
  }, [activeQueueTab, appointments]);

  const activeAppt = appointments.find(a => a.id === selectedApptId);

  // Handle Prescription Submit
  const handleSubmitDiagnosis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApptId) return;

    if (!diagnosisNotes.trim()) {
      alert("Please specify clinical diagnosis notes.");
      return;
    }

    const updated = appointments.map(appt => {
      if (appt.id === selectedApptId) {
        return {
          ...appt,
          status: 'Checked' as const,
          diagnosisNotes,
          recommendedMedicines: selectedMeds,
          followUpDate,
          checkedAt: new Date().toLocaleDateString()
        };
      }
      return appt;
    });

    setAppointments(updated);
    localStorage.setItem('ayurveez_appointments', JSON.stringify(updated));
    alert("Clinical Diagnosis uploaded to patient dashboard securely!");
    
    // Switch to Checked tab to see archives or clear form
    setSelectedApptId(null);
    setActiveQueueTab('Checked');
    
    // Reset form inputs
    setDiagnosisNotes("Bile pacifying Pitta depletion diagnosed. Mild hair follicular blockages with heightened systemic core heat. Recommended dietary lifestyle alignment.");
    setSelectedMeds(["Keshya Hair Fall Control Combo"]);
    setFollowUpDate("2026-06-30");
  };

  const toggleMedSelection = (med: string) => {
    if (selectedMeds.includes(med)) {
      setSelectedMeds(prev => prev.filter(m => m !== med));
    } else {
      setSelectedMeds(prev => [...prev, med]);
    }
  };

  return (
    <div id="doctor-dashboard-view" className="py-12 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Doctor Header */}
        <div className="border-b border-[#EAE3CE] pb-6 mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-xs font-bold font-mono tracking-widest text-[#9A7D46] uppercase">
              Vaidyashala Desk Panel
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#1E3B2C] mt-1.5 flex items-center space-x-2">
              <Stethoscope className="h-8 w-8 text-[#2E5A44] mr-2" />
              <span>Practitioner Clinical Lounge</span>
            </h2>
          </div>

          <div className="flex items-center space-x-3 text-xs bg-white border border-[#E9E1CC] p-3 rounded-2xl max-w-sm">
            <Award className="h-8 w-8 text-[#9A7D46]" />
            <div>
              <span className="font-bold block text-slate-800">Chief Doctor Devrat Sharma</span>
              <span className="text-[10px] text-gray-500 font-mono block">Lineage standard registrar: BAMS, MD</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* COLUMN 1 (5 cols): Patients list & Status Queue switcher */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Status tab switches */}
            <div className="bg-white border border-[#E8E2D2] rounded-2xl p-1.5 flex space-x-1.5 shadow-xs">
              <button
                id="doc-tab-waiting"
                onClick={() => setActiveQueueTab('Waiting')}
                className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all ${
                  activeQueueTab === 'Waiting'
                    ? 'bg-[#2E5A44] text-white'
                    : 'text-gray-600 hover:bg-[#FCFAF5]'
                }`}
              >
                Waiting Queue ({appointments.filter(a => a.status === 'Waiting').length})
              </button>
              
              <button
                id="doc-tab-checked"
                onClick={() => setActiveQueueTab('Checked')}
                className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all ${
                  activeQueueTab === 'Checked'
                    ? 'bg-[#2E5A44] text-white'
                    : 'text-gray-600 hover:bg-[#FCFAF5]'
                }`}
              >
                Checked Room ({appointments.filter(a => a.status === 'Checked').length})
              </button>
            </div>

            {/* List area */}
            <div className="bg-white border border-[#E8E2D2] rounded-3xl p-6 space-y-4">
              <h3 className="text-xs font-bold font-mono text-[#8C7B5B] uppercase tracking-wider mb-2">
                Patient Consultations Booked
              </h3>

              {filteredAppts.length === 0 ? (
                <div className="text-center py-12 text-xs text-gray-500 space-y-2">
                  <p>No patients identified in the {activeQueueTab.toLowerCase()} list.</p>
                  <p className="text-[10px] italic">Go back to Patient dashboard, make booking or diagnostic quiz to populate records!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
                  {filteredAppts.map((appt) => {
                    const isSelected = selectedApptId === appt.id;
                    return (
                      <div
                        key={appt.id}
                        id={`appt-card-${appt.id}`}
                        onClick={() => setSelectedApptId(appt.id)}
                        className={`p-4 rounded-2xl border cursor-pointer text-left transition-all ${
                          isSelected 
                            ? 'bg-[#EAEFD9] border-[#2E5A44] shadow-xs'
                            : 'bg-[#FCFAF5] border-[#E8E2D2] hover:bg-[#F3EFE3]'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-mono text-[#8A795D] block">REF: {appt.id}</span>
                            <h4 className="text-sm font-bold text-[#1E3B2C] leading-snug">{appt.patientName} ({appt.patientAge} yrs)</h4>
                          </div>
                          
                          <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full ${
                            appt.status === "Checked" ? 'bg-emerald-100 text-[#2E5A44]' : 'bg-amber-100 text-[#8C7A5C]'
                          }`}>
                            {appt.status}
                          </span>
                        </div>

                        <div className="text-[11px] text-gray-600 font-medium mt-1">
                          Symptom: <span className="italic">"{appt.chiefComplaint.substring(0, 50)}..."</span>
                        </div>

                        <div className="flex justify-between items-center text-[10px] text-gray-500 font-semibold pt-3 border-t border-[#EDE7D6] mt-3">
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {appt.time}
                          </span>
                          <span className="bg-[#BBA272]/20 text-[#6D552F] px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider uppercase">
                            {appt.prakruti}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

          {/* COLUMN 2 (7 cols): Patient Detail & Diagnostic prescriptive suite */}
          <div className="lg:col-span-7">
            
            {activeAppt ? (
              <div id="patient-inspect-sheet" className="bg-white border border-[#E8E2D2] rounded-3xl p-6 sm:p-8 space-y-6">
                
                {/* Visual patient banner */}
                <div className="border-b border-[#F0EAD6] pb-4 flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-[#2E5A44] bg-[#EAEFD9] px-2 py-0.5 rounded-full uppercase">
                      ACTIVE PATIENT DETAILS
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#1E3B2C] mt-2 mb-1">
                      {activeAppt.patientName}
                    </h3>
                    <p className="text-xs text-gray-500 font-mono">
                      Ref Code ID: {activeAppt.id} · Channel: {activeAppt.type} Online Meet
                    </p>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-[#8C7A5C] uppercase block font-bold">Prakruti Bio</span>
                    <span className="bg-[#D4AF37] text-white font-bold text-xs px-3 py-1 rounded-full uppercase block mt-1">
                      {activeAppt.prakruti}
                    </span>
                  </div>
                </div>

                {/* Patient properties matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="bg-[#FCFAF5] p-3 rounded-xl border border-stone-150">
                    <span className="text-[10px] font-mono text-gray-500 block uppercase">Age & Gender</span>
                    <span className="font-bold text-[#1E3B2C]">{activeAppt.patientAge} Years {activeAppt.pregnant ? "(Pregnant)" : "/ Adult"}</span>
                  </div>
                  <div className="bg-[#FCFAF5] p-3 rounded-xl border border-stone-150">
                    <span className="text-[10px] font-mono text-gray-500 block uppercase">Occupation</span>
                    <span className="font-bold text-[#1E3B2C]">{activeAppt.patientOccupation}</span>
                  </div>
                  <div className="bg-[#FCFAF5] p-3 rounded-xl border border-stone-150">
                    <span className="text-[10px] font-mono text-gray-500 block uppercase">WhatsApp Contact</span>
                    <span className="font-bold text-[#1E3B2C] font-mono">{activeAppt.contactNumber}</span>
                  </div>
                </div>

                <div className="bg-stone-50 p-4 rounded-2xl text-xs sm:text-sm text-gray-800 leading-relaxed border border-stone-200">
                  <span className="text-[10px] font-mono font-bold text-gray-500 block uppercase mb-1">
                    Chief Complaints reported by Patient:
                  </span>
                  "{activeAppt.chiefComplaint}"
                </div>

                {activeAppt.status === 'Waiting' ? (
                  /* WRITE FORM PRE-SCRIPTER FOR WAITING GROUP */
                  <form onSubmit={handleSubmitDiagnosis} className="space-y-6 pt-4 border-t border-[#F2ECE0]">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-[#1E3B2C] mb-3 flex items-center">
                        <FileText className="h-5 w-5 text-[#2E5A44] mr-2" />
                        <span>Formulate Ayurvedic Regimen</span>
                      </h4>
                      <p className="text-xs text-stone-500 mb-3 block">
                        Prescribe exact herbal combinations, and write down dietary lifestyle changes of Siddha pathya. 
                        This instantly triggers synchronization back to the patient's dashboard record list.
                      </p>
                    </div>

                    {/* Regimen text notes */}
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-2">
                        Clinical Diagnosis & Vaidya Instructions
                      </label>
                      <textarea
                        rows={4}
                        value={diagnosisNotes}
                        onChange={(e) => setDiagnosisNotes(e.target.value)}
                        className="w-full text-xs font-semibold bg-[#FCFAF5] border border-[#E1D1B5] p-3.5 rounded-xl text-[#1E3B2C] focus:outline-hidden"
                        placeholder="e.g., Pitta-Vata depletion manifested. Pacify metabolic fires by favoring rose-water extracts and Amalaki foods..."
                      />
                    </div>

                    {/* Multi checklist medications */}
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-2">
                        Click Recommended Supplemental Combos
                      </label>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {availableMedsOptions.map((med, idx) => {
                          const isSelected = selectedMeds.includes(med);
                          return (
                            <button
                              type="button"
                              key={idx}
                              onClick={() => toggleMedSelection(med)}
                              className={`p-2.5 rounded-lg border text-left text-xs font-semibold transition-all flex items-center space-x-2 ${
                                isSelected 
                                  ? 'bg-[#EAEFD9] border-[#2E5A44] text-[#1E3B2C]'
                                  : 'bg-white border-stone-200 text-stone-700 hover:bg-[#FCFAF5]'
                              }`}
                            >
                              <span className={`w-3 h-3 rounded-xs inline-block shrink-0 ${isSelected ? 'bg-[#2E5A44]' : 'border border-stone-300'}`} />
                              <span>{med}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Follow-up date select */}
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-gray-500 uppercase mb-2">
                        Next Scheduled Inspection Date
                      </label>
                      <input 
                        type="date"
                        value={followUpDate}
                        onChange={(e) => setFollowUpDate(e.target.value)}
                        className="w-full sm:w-1/2 text-xs font-semibold bg-[#FCFAF5] border border-[#E1D1B5] p-2.5 rounded-lg text-[#1E3B2C] focus:outline-hidden"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#2E5A44] hover:bg-[#1E3B2C] text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center space-x-2 uppercase"
                    >
                      <BookmarkCheck className="h-4.5 w-4.5" />
                      <span>Submit Diagnosis & complete checkup</span>
                    </button>

                  </form>
                ) : (
                  /* REPORT ARCHIVE ARCHIVE READ ONLY ONCE ALREADY CHECKED */
                  <div className="pt-6 border-t border-[#F1ECE2] space-y-4">
                    <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 space-y-2">
                      <div className="flex items-center space-x-1.5 text-emerald-800 font-bold text-xs uppercase font-mono tracking-wider">
                        <CheckCircle className="h-4 w-4" />
                        <span>Prescription uploaded successfully</span>
                      </div>
                      
                      <div className="text-xs text-gray-700 leading-relaxed font-semibold">
                        <span className="font-bold text-[#1E3B2C]">Vaidya diagnosis: </span>
                        "{activeAppt.diagnosisNotes}"
                      </div>
                    </div>

                    {activeAppt.recommendedMedicines && activeAppt.recommendedMedicines.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase text-gray-500 font-bold block">Allocated remedies</span>
                        <div className="flex flex-wrap gap-1.5">
                          {activeAppt.recommendedMedicines.map((m, i) => (
                            <span key={i} className="bg-[#EAEFD9] text-[#1E3B2C] font-bold text-xs px-2.5 py-1 rounded-full border border-[#C5D59A]/50">
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAppt.followUpDate && (
                      <div className="text-xs font-mono text-stone-500 font-medium">
                        Follow-Up review due: <span className="font-bold text-stone-800">{activeAppt.followUpDate}</span>
                      </div>
                    )}
                  </div>
                )}

              </div>
            ) : (
              /* NO ACTIVE APPT SELECTED FALLBACK */
              <div className="bg-stone-50 border border-dashed border-[#E1D8BE] text-stone-500 h-[500px] rounded-3xl flex flex-col items-center justify-center p-8 text-center space-y-3">
                <Users className="h-12 w-12 opacity-35" />
                <h4 className="font-serif text-[#1E3B2C] font-bold">Select Active Case</h4>
                <p className="text-xs max-w-xs leading-normal">
                  Click on an active patient card from the booking queue list to review diagnostics, histories, and formulate recommendations.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
