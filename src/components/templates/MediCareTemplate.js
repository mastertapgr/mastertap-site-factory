"use client";

import React from "react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Calendar,
  ChevronRight,
  Quote
} from "lucide-react";
import { AIChatBot } from "@/components/widgets/AIChatBot";
import { BookingWidget } from "@/components/widgets/BookingWidget";
import { LanguageSwitcher } from "@/components/widgets/LanguageSwitcher";

// High-Fidelity Inline SVGs for MediCare (Lucide 1.8.0 Compatibility)
const Icons = {
  Heart: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
  Activity: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  Shield: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  User: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
};

/**
 * MediCare Master Template - ARMORED VERSION
 * Aesthetic: Clinical, Professional, Trust-Focused, High Whitespace
 */
export function MediCareTemplate({ config = {}, projectId, activeLang = "el", onLangChange }) {
  // Localization Helper
  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;

  // Hardened destructing with default fallbacks
  const { 
    name = "MediCare Center", 
    description = "Εξειδικευμένη ιατρική φροντίδα.", 
    contact = {}, 
    theme = {}, 
    features = {}, 
    images = {} 
  } = config;

  const reviews = features?.reviews || [];
  const booking = features?.booking || {};
  const services = booking?.services || [];

  return (
    <div className="min-h-screen bg-white text-[#1E293B] font-sans selection:bg-[#0891B2] selection:text-white">
      
      {/* 1. Clinical Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-[#0891B2] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#0891B2]/20 p-2">
                <Icons.Heart />
             </div>
             <span className="font-black text-xl tracking-tight text-[#0F172A]">{getLocalized(name)}</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-bold opacity-60 hover:opacity-100 hover:text-[#0891B2] transition-all">Υπηρεσίες</a>
            <a href="#about" className="text-sm font-bold opacity-60 hover:opacity-100 hover:text-[#0891B2] transition-all">Το Ιατρείο</a>
            <a href="#contact" className="text-sm font-bold opacity-60 hover:opacity-100 hover:text-[#0891B2] transition-all">Επικοινωνία</a>
          </nav>

          <div className="flex items-center gap-6">
            {features?.showLanguageSwitcher !== false && (
              <LanguageSwitcher 
                languages={config.languages} 
                activeLang={activeLang} 
                onLangChange={onLangChange} 
              />
            )}
            <a 
              href={`tel:${contact?.phone}`} 
              className="hidden sm:flex items-center gap-2 text-sm font-bold text-[#0891B2]"
            >
              <Phone className="w-4 h-4" />
              {contact?.phone || "Καλέστε μας"}
            </a>
            <button 
              onClick={() => document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#0891B2] text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-[#0E7490] transition-all shadow-lg shadow-[#0891B2]/20 active:scale-95"
            >
              Ραντεβού
            </button>
          </div>
        </div>
      </header>

      {/* 2. Trust Hero Section (Static) */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 relative z-10">
               <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm">
                  <div className="w-4 h-4 text-[#0891B2]"><Icons.Shield /></div>
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Πιστοποιημένο Ιατρείο</span>
               </div>
               <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#0F172A] leading-[1.1]">
                 {features?.heroTitle || "Η δική σας υγεία, <br/> προτεραιότητά μας."}
               </h1>
               <p className="text-lg md:text-xl opacity-70 leading-relaxed max-w-xl">
                 {getLocalized(description)}
               </p>
               <div className="flex flex-wrap gap-4 pt-4">
                  <button 
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-[#0891B2] text-white px-10 py-5 rounded-full font-bold shadow-xl shadow-[#0891B2]/20 hover:-translate-y-1 transition-all"
                  >
                    Δείτε τις Υπηρεσίες
                  </button>
                  <div className="flex items-center gap-4 px-6 opacity-60">
                     <div className="flex -space-x-3">
                        {[1,2,3].map(i => (
                          <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                        ))}
                     </div>
                     <span className="text-xs font-bold">500+ Ευχαριστημένοι Ασθενείς</span>
                  </div>
               </div>
            </div>

            <div className="relative">
               <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                  <img 
                    src={images?.hero || "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop"} 
                    alt="Medical Center" 
                    className="w-full h-full object-cover"
                  />
               </div>
               {/* Decorative elements */}
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#0891B2]/10 rounded-full blur-3xl" />
               <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#0891B2]/10 rounded-full blur-3xl" />
            </div>
        </div>
      </section>

      {/* 3. Services Grid */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
           <p className="text-[#0891B2] font-black uppercase tracking-[0.3em] text-[10px]">Specialized Care</p>
           <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">{features?.servicesHeader || "Οι Υπηρεσίες μας"}</h2>
           <div className="w-20 h-1.5 bg-[#0891B2] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:border-[#0891B2] transition-all shadow-sm hover:shadow-xl relative overflow-hidden">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-[#0891B2] mb-8 group-hover:bg-[#0891B2] group-hover:text-white transition-all p-4">
                {idx % 3 === 0 ? <Icons.Activity /> : idx % 3 === 1 ? <Icons.Shield /> : <Icons.User />}
              </div>
              <h3 className="text-xl font-bold mb-4">{getLocalized(service.name)}</h3>
              <p className="text-sm opacity-60 leading-relaxed mb-6">
                {getLocalized(service.description) || "Εξειδικευμένη ιατρική φροντίδα με χρήση τεχνολογίας αιχμής για τα καλύτερα δυνατά αποτελέσματα."}
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                 <span className="text-lg font-bold text-[#0891B2]">{getLocalized(service.price)}</span>
                 <span className="text-xs font-bold opacity-40 uppercase tracking-widest">{getLocalized(service.duration)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. The Clinic / About Section */}
      <section id="about" className="py-24 bg-[#0F172A] text-white rounded-[3rem] mx-6">
         <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
               <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Το ιατρείο μας & <br/> η φιλοσοφία μας</h2>
               <p className="text-lg opacity-60 leading-relaxed">
                 Στο MediCare, πιστεύουμε ότι η ιατρική περίθαλψη πρέπει να είναι προσωπική, ανθρώπινη και βασισμένη στην εμπιστοσύνη. Οι εγκαταστάσεις μας είναι σχεδιασμένες για την άνεσή σας, εξοπλισμένες με την τελευταία λέξη της τεχνολογίας.
               </p>
               <ul className="space-y-4">
                  {[
                    "Εξειδικευμένο Ιατρικό Προσωπικό",
                    "Σύγχρονος Διαγνωστικός Εξοπλισμός",
                    "Αυστηρά Πρωτόκολλα Υγιεινής",
                    "Άμεση Εξυπηρέτηση"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold opacity-80">
                       <CheckCircle2 className="w-5 h-5 text-[#0891B2]" />
                       {item}
                    </li>
                  ))}
               </ul>
            </div>
            <div className="grid grid-cols-2 gap-6">
               <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-800">
                  <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60" />
               </div>
               <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-800 translate-y-12">
                  <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60" />
               </div>
            </div>
         </div>
      </section>

      {/* 5. Booking Section */}
      <section id="booking-section" className="py-24 max-w-7xl mx-auto px-6">
        <div className="bg-slate-50 rounded-[3rem] p-10 md:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0891B2]/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold tracking-tight">Κλείστε το επόμενο <br/> ραντεβού σας online.</h2>
              <p className="opacity-60 max-w-md">
                Επιλέξτε την ημερομηνία και ώρα που σας εξυπηρετεί. Θα λάβετε άμεσα επιβεβαίωση της κράτησής σας.
              </p>
              
              <div className="space-y-4 pt-10">
                 <div className="flex items-center gap-4 p-6 bg-white rounded-3xl border border-slate-200">
                    <Clock className="w-6 h-6 text-[#0891B2]" />
                    <div>
                       <p className="text-[10px] font-black uppercase opacity-40">Ώρες Λειτουργίας</p>
                       <p className="text-sm font-bold">Δευ - Παρ: 09:00 - 21:00</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4 p-6 bg-white rounded-3xl border border-slate-200">
                    <MapPin className="w-6 h-6 text-[#0891B2]" />
                    <div>
                       <p className="text-[10px] font-black uppercase opacity-40">Διεύθυνση</p>
                       <p className="text-sm font-bold">{contact?.address || "Τοποθεσία Ιατρείου"}</p>
                    </div>
                 </div>
              </div>
            </div>
            <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 border border-slate-100">
              <BookingWidget projectId={projectId} services={services} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Patient Reviews */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-16">
            <div className="space-y-4">
              <p className="text-[#0891B2] font-black uppercase tracking-[0.3em] text-[10px]">{features?.testimonialsTitle || "Patient Feedback"}</p>
              <h2 className="text-4xl font-bold tracking-tight">Τι λένε οι ασθενείς μας</h2>
            </div>
            <div className="flex gap-4">
               <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center opacity-40"><Quote className="w-6 h-6" /></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="bg-[#F8FAFC] p-12 rounded-[3rem] space-y-6">
                <div className="flex gap-1 text-[#0891B2]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-lg font-medium leading-relaxed italic opacity-80 italic">"{getLocalized(review.text)}"</p>
                <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
                   <div className="w-12 h-12 bg-[#0891B2] rounded-full flex items-center justify-center text-white font-bold text-xl">{getLocalized(review?.author)?.[0] || "?"}</div>
                   <div>
                      <p className="font-bold">{getLocalized(review.author)}</p>
                      <p className="text-[10px] font-black uppercase opacity-30">Verified Patient</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Footer */}
      <footer id="contact" className="bg-[#F8FAFC] py-20">
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-slate-200 pb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#0891B2] rounded-lg flex items-center justify-center text-white p-1.5">
                    <Icons.Heart />
                </div>
                <span className="font-black text-lg tracking-tight">{getLocalized(name)}</span>
              </div>
              <p className="text-sm opacity-50 leading-relaxed">
                Πιστοποιημένο ιατρικό κέντρο αφιερωμένο στην παροχή υψηλής ποιότητας υπηρεσιών υγείας με επίκεντρο τον ασθενή.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-widest opacity-30">Quick Links</h4>
              <nav className="flex flex-col gap-4 text-sm font-bold opacity-60">
                <a href="#about" className="hover:text-[#0891B2]">Το Ιατρείο</a>
                <a href="#services" className="hover:text-[#0891B2]">Υπηρεσίες</a>
                <a href="#contact" className="hover:text-[#0891B2]">Επικοινωνία</a>
              </nav>
            </div>

            <div className="space-y-6 col-span-1 md:col-span-2">
               <h4 className="text-[10px] font-black uppercase tracking-widest opacity-30">Our Location</h4>
               <div className="aspect-[21/9] rounded-3xl bg-slate-200 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all flex items-center justify-center pointer-events-none">
                     <span className="bg-white px-6 py-3 rounded-full text-xs font-bold shadow-xl">Άνοιγμα στους Χάρτες</span>
                  </div>
                  <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" className="w-full h-full object-cover" />
               </div>
            </div>
         </div>
         <div className="max-w-7xl mx-auto px-6 pt-10 flex flex-col md:row items-center justify-between opacity-30 text-[10px] font-black uppercase tracking-widest leading-loose">
            <p>© {new Date().getFullYear()} {getLocalized(name)}. International Medical Standards Certified.</p>
            <p>Made with MasterTap Factory Engine</p>
         </div>
      </footer>

      <AIChatBot config={config} projectId={projectId} />
    </div>
  );
}
