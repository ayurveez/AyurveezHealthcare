import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Twitter, Linkedin, Instagram, ArrowRight, Shield } from 'lucide-react';

export default function ContactView() {
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Consultation');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Mandatory inputs required! Please fill Name, Email, and Message.');
      return;
    }
    setErrorMsg('');
    setSuccess(true);
    
    // Construct WhatsApp redirect message and open in a new tab
    const whatsappText = `Hello Ayurveez Healthcare!\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`;
    const whatsappUrl = `https://wa.me/918271890090?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div id="contact-view-space" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Intro Header */}
      <div className="border-b border-[#E8E2D2] pb-6 mb-12 text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold font-mono tracking-widest text-[#9A7D46] uppercase block mb-1">
          REACH OUT TO VAIDYAS
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3B2C]">
          Unify Your Inquiries with Ayurveez
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-md mx-auto">
          Do you seek custom herbal recipes, complex metabolic diagnosis guidance, or general logistical support? Send us a direct message.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
        
        {/* Left Column: Direct info, Socials, Physical HQ */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="bg-white border border-[#E4DDCE] rounded-3xl p-8 shadow-2xs space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#1E3B2C]">Ayurveez Clinical HQ</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              We operate under classical Shastras combining pure forest-rooted resources with specialized modern communication. Visitors are welcome upon certified reservations.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#FCFAF2]">
              {/* Phone item */}
              <div className="flex items-start space-x-3 text-xs">
                <div className="bg-[#2E5A44]/10 p-2 rounded-lg text-[#2E5A44] shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold font-mono uppercase text-[#8A795D] block">Vaidya Helpline</span>
                  <a href="tel:+918271890090" className="font-bold text-[#1E3B2C] hover:underline block mt-0.5">
                    +91-8271890090
                  </a>
                </div>
              </div>

              {/* Email item */}
              <div className="flex items-start space-x-3 text-xs">
                <div className="bg-[#2E5A44]/10 p-2 rounded-lg text-[#2E5A44] shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold font-mono uppercase text-[#8A795D] block">Clinical Email Desk</span>
                  <a href="mailto:ayurveez@gmail.com" className="font-bold text-[#1E3B2C] hover:underline block mt-0.5">
                    ayurveez@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Socials card */}
          <div className="bg-[#FCFAF2] border border-[#E9E4D4] rounded-3xl p-8 space-y-4">
            <h4 className="font-serif text-sm font-bold text-[#1E3B2C]">Connect Directly with our Founder</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Dr. Ravi Shankar Sharma writes extensively on clinical diet therapies, digestive agni restoration, and ancient text interpretations on social platforms:
            </p>

            <div className="flex items-center space-x-3.5 pt-2">
              <a 
                href="https://x.com/drshankar_ravi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-3 rounded-xl text-gray-700 hover:text-[#2E5A44] hover:scale-105 transition-all shadow-2xs border border-[#E9E4D4]"
                title="Follow Dr. Shankar on X"
              >
                <Twitter className="h-4 w-4" />
              </a>

              <a 
                href="https://in.linkedin.com/in/ravi-shankar-sharma-a5242a256" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-3 rounded-xl text-gray-700 hover:text-[#2E5A44] hover:scale-105 transition-all shadow-2xs border border-[#E9E4D4]"
                title="Connect on LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a 
                href="https://instagram.com/drshankar.ravi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-3 rounded-xl text-gray-700 hover:text-[#2E5A44] hover:scale-105 transition-all shadow-2xs border border-[#E9E4D4]"
                title="Follow on Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic submission query form */}
        <div className="lg:col-span-7 bg-white border border-[#E4DDCE] rounded-3xl p-8 shadow-sm">
          <h3 className="font-serif text-xl font-bold text-[#1E3B2C] border-b border-[#ECE5D4] pb-3 mb-6">
            Consultation Inquiry & Message Desk
          </h3>

          {success ? (
            <div className="text-center py-12 px-6 bg-[#2E5A44]/5 border border-[#2E5A44]/10 rounded-2xl">
              <CheckCircle className="h-12 w-12 text-[#2E5A44] mx-auto mb-4 animate-bounce-subtle" />
              <h4 className="font-serif text-lg font-bold text-[#1E3B2C]">Inquiry Dispatched!</h4>
              <p className="text-xs text-gray-600 mt-2 max-w-md mx-auto">
                Thank you, <strong className="font-bold">{name}</strong>. Your query concerning "{subject}" has been delivered directly to Dr. Devrat and Dr. Ananya. We will review your profile details and respond back to <span className="font-semibold text-emerald-800">{email}</span> within 24 clinical hours.
              </p>
              <button
                onClick={() => {
                  setSuccess(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-6 px-5 py-2.5 bg-[#2E5A44] text-white font-mono text-xs rounded-xl hover:bg-[#1E3B2C] transition-colors uppercase font-bold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMsg && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-mono font-bold">
                  ✕ {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold font-mono uppercase text-[#8A795D] mb-1.5">
                    Your Full Name *
                  </label>
                  <input 
                    type="text"
                    placeholder="Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-xl focus:outline-hidden text-[#1E3B2C] font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold font-mono uppercase text-[#8A795D] mb-1.5">
                    Your Email Address *
                  </label>
                  <input 
                    type="email"
                    placeholder="rahul@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-xl focus:outline-hidden text-[#1E3B2C] font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold font-mono uppercase text-[#8A795D] mb-1.5">
                  Subject of Inquiry
                </label>
                <select 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-xl focus:outline-hidden text-[#1E3B2C] font-semibold"
                >
                  <option value="General Consultation">General Medicine & Consultations</option>
                  <option value="Prakruti Assessment Help">Prakruti & Agni Pariksha Queries</option>
                  <option value="Apothecary Batches">Limited batch product quality / orders</option>
                  <option value="BAMS Cooperation">Education & BAMS Academy cooperation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold font-mono uppercase text-[#8A795D] mb-1.5">
                  Specify Your Message details *
                </label>
                <textarea 
                  rows={5}
                  placeholder="Tell us about your physical complaints, lifestyle routines, or questions about custom combos..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-xl focus:outline-hidden text-[#1E3B2C] font-semibold"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#2E5A44] hover:bg-[#1E3B2C] text-white font-mono text-xs font-bold tracking-widest rounded-xl uppercase transition-colors flex items-center justify-center space-x-2 shadow-xs"
                >
                  <span>Dispatch Message</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* Clinician code of conduct assurance */}
          <div className="mt-8 p-4 bg-[#FCFAF2] rounded-2xl border border-[#F0EAD6] flex items-start space-x-3">
            <Shield className="h-5 w-5 text-[#8A795D] shrink-0 mt-0.5" />
            <p className="text-[10px] text-gray-500 leading-relaxed leading-normal">
              <strong className="text-gray-700 font-semibold block">Confidentiality Assured:</strong>
              Ayurveez Healthcare protects all patient diagnostic declarations with strict medical privilege terms. No details are shared with external marketing or analysis agencies.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
