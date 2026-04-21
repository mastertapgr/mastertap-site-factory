"use client";

import React from "react";
import { 
  Phone, 
  ArrowRight, 
  MapPin, 
  Clock, 
  CheckCircle2,
  CalendarDays
} from "lucide-react";
import { BookingCalendar } from "@/components/widgets/BookingCalendar";
import { SmartForm } from "@/components/widgets/SmartForm";
import { AIChatBot } from "@/components/widgets/AIChatBot";
import { LanguageSwitcher } from "@/components/widgets/LanguageSwitcher";

// High-Fidelity Inline SVGs for Industrial (Lucide 1.8.0 Compatibility)
const Icons = {
  Wrench: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  Zap: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  ShieldCheck: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
};

/**
 * Industrial Master Template - ARMORED VERSION
 * Aesthetic: Bold, Industrial, Service-Minded
 */
export function IndustrialTemplate({ config = {}, projectId, activeLang = "el", onLangChange }) {
  // Hardened destructuring with defaults
  const { 
    name = "Industrial Pro", 
    description = "", 
    contact = {}, 
    theme = {}, 
    features = {} 
  } = config;
  
  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;

  const ui = {
    el: { service: "Υπηρεσιες", privacy: "Προστασια", contact: "Επικοινωνια", emerg: "ΓΡΑΜΜΗ ΕΚΤΑΚΤΗΣ ΑΝΑΓΚΗΣ", copyright: "© 2026 Cody & Sons Inspired - MasterTap Site Factory", quote: "ΛΑΒΕΤΕ ΠΡΟΣΦΟΡΑ", trust: "ΕΓΓΥΗΣΕΙΣ ΕΜΠΙΣΤΟΣΥΝΗΣ", online: "ONLINE ΚΡΑΤΗΣΗ", choose: "Επιλέξτε την υπηρεσία και την ώρα που σας βολεύει", solve_1: "ΠΟΙΟ ΠΡΟΒΛΗΜΑ ΜΠΟΡΟΥΜΕ ΝΑ", solve_2: "ΛΥΣΟΥΜΕ ΓΙΑ ΕΣΑΣ", solve_3: "ΣΗΜΕΡΑ;", schedule: "ΚΛΕΙΣΤΕ ΕΠΙΣΚΕΥΗ ΤΩΡΑ", license: "Πιστοποιημένοι & Ασφαλισμένοι", work: "Εγγυημένη Εργασία", expert: "Expert Υδραυλικά • Θέρμανση • Κλιματισμός", trusted: "Εμπιστοσύνη για Γενιές", serving: "Περιοχή Εξυπηρέτησης", areas: "Αττική & Προάστια", call: "Καλέστε Τώρα", book: "Κράτηση Online", emergency: "24/7 ΥΠΗΡΕΣΙΑ ΕΚΤΑΚΤΗΣ ΑΝΑΓΚΗΣ ΔΙΑΘΕΣΙΜΗ ΣΕ ΟΛΕΣ ΤΙΣ ΠΕΡΙΟΧΕΣ" },
    en: { service: "Services", privacy: "Privacy", contact: "Contact", emerg: "EMERGENCY LINE", copyright: "© 2026 Cody & Sons Inspired - MasterTap Site Factory", quote: "GET A QUOTE", trust: "TRUST GUARANTEES", online: "ONLINE BOOKING", choose: "Select your service and preferred time", solve_1: "WHAT PROBLEM CAN WE", solve_2: "SOLVE FOR YOU", solve_3: "TODAY?", schedule: "SCHEDULE REPAIR NOW", license: "Licensed & Insured", work: "Guaranteed Work", expert: "Expert Plumbing • Heating • Air Conditioning", trusted: "Trusted for Generations", serving: "Serving Area", areas: "Athens & Suburbs", call: "Call Now", book: "Book Online", emergency: "24/7 EMERGENCY SERVICE AVAILABLE IN ALL AREAS" },
    uk: { service: "Послуги", privacy: "Конфіденційність", contact: "Контакт", emerg: "ЛІНІЯ ЕКСТРЕНОЇ ДОПОМОГИ", copyright: "© 2026 Cody & Sons Inspired - MasterTap Site Factory", quote: "ОТРИМАТИ ЦІНУ", trust: "ГАРАНТІЇ ДОВІРИ", online: "ОНЛАЙН-БРОНЮВАННЯ", choose: "Виберіть послугу та зручний час", solve_1: "ЯКУ ПРОБЛЕМУ МИ МОЖЕМО", solve_2: "ВИРІШИТИ ДЛЯ ВΑΣ", solve_3: "СЬОГОДНІ?", schedule: "ЗАПИСАТИСЯ НА РΕΜΟΗΤ ЗАРАЗ", license: "Ліцензовано та застраховано", work: "Гарантована робота", expert: "Експертна сантехніка • Опалення • Кондиціонування", trusted: "Довіра поколінь", serving: "Зона обслуговування", areas: "Афіни та передмістя", call: "Зателефонуйте зараз", book: "Бронювати онлайн", emergency: "ЦІЛОДОΒΑ ΕΚΣΤΡΕΗΗΑ СΛΥЖΒΑ ДΟΣΤΥΠΗΑ Υ ΒСΙΧ ΡΑЙΟΗΑΧ" }
  }[activeLang] || ui.el;

  const header = theme?.header || {
    urgencyBar: { show: true, text: ui.emergency },
    location: { show: true, text: ui.areas },
    phone: { show: true, label: ui.call },
    bookingBtn: { show: true, text: ui.book }
  };

  return (
    <div className="industrial-template font-sans selection:bg-yellow-400 selection:text-black">
      
      {/* 1. Urgency Bar (Cody Style) - Hideable */}
      {header.urgencyBar?.show && (
        <div className="bg-red-600 text-white py-2 px-4 md:px-8 text-center sticky top-0 z-50 shadow-lg">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
            <div className="w-3 h-3 md:w-4 md:h-4 text-yellow-300 animate-pulse"><Icons.Zap /></div>
            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em]">{ui.emergency}</span>
          </div>
        </div>
      )}

      {/* 2. Centered Branding Header - Mobile First */}
      <header className={`bg-white border-b-2 border-slate-100 shadow-sm z-40 ${header.urgencyBar?.show ? '' : 'sticky top-0'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:h-28 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
          
          {/* Location - Hideable & Mobile Hidden */}
          {header.location?.show && (
            <div className="hidden lg:flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-xl border-2 border-slate-100">
                <MapPin className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">{ui.serving}</p>
                <p className="text-sm font-bold mt-1">{ui.areas}</p>
              </div>
            </div>
          )}

          {/* Logo Center */}
          <div className="flex flex-col items-center">
            <h1 className="text-xl md:text-3xl font-black tracking-tighter text-slate-900 flex items-center gap-2">
              <span className="text-red-600 w-5 h-5 md:w-8 md:h-8"><Icons.Wrench /></span>
              {getLocalized(name).toUpperCase()}
            </h1>
            <p className="text-[7px] md:text-[8px] font-black text-slate-400 uppercase tracking-[0.4em] mt-1">{ui.trusted}</p>
          </div>

          {/* Actions - Mobile Optimized */}
          <div className="flex items-center gap-4 md:gap-8 w-full md:w-auto justify-center md:justify-end">
            <LanguageSwitcher 
              languages={config.languages} 
              activeLang={activeLang} 
              onLangChange={onLangChange} 
            />
            
            {header.phone?.show && (
              <a href={`tel:${contact?.phone}`} className="flex-1 md:flex-none flex items-center justify-center gap-3 border-2 border-slate-100 md:border-0 p-3 md:p-0 rounded-xl">
                <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center md:hidden shadow-lg">
                  <Phone className="w-5 h-5 fill-current" />
                </div>
                <div className="flex flex-col items-start md:items-end">
                  <p className="hidden md:flex text-[10px] font-black text-red-600 uppercase tracking-widest leading-none items-center gap-2">
                    <Phone className="w-3 h-3 fill-current" />
                  </p>
                  <p className="text-sm md:text-xl font-black text-slate-900 md:mt-1">{contact?.phone || "CALL"}</p>
                </div>
              </a>
            )}
            
            {header.bookingBtn?.show && (
              <a href="#booking" className="bg-yellow-400 hover:bg-black hover:text-white text-black px-4 md:px-6 py-3 md:py-4 rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest shadow-lg shadow-yellow-400/20 transition-all active:scale-95 flex items-center gap-2">
                <CalendarDays className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden xs:block">{ui.book}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* 3. Industrial Hero Section */}
      <section className="relative pt-20 pb-40 px-8 overflow-hidden bg-slate-900 text-white">
        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <p className="text-yellow-400 font-black text-xs uppercase tracking-[0.4em] mb-6">{ui.expert}</p>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] text-balance mb-12">
            {ui.solve_1} <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500 italic">{ui.solve_2}</span> {ui.solve_3}
          </h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
             <button className="bg-red-600 text-white px-12 py-6 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-red-600/30 hover:scale-105 transition-all">
               {ui.schedule}
             </button>
             <button className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-black transition-all p-3">
                  <Icons.ShieldCheck />
                </div>
                <div className="text-left">
                  <p className="text-[9px] font-black opacity-40 uppercase tracking-widest">{ui.license}</p>
                  <p className="text-sm font-bold uppercase tracking-tight">{ui.work}</p>
                </div>
             </button>
          </div>
        </div>

        {/* Floating Icons (Cody Style Badges) */}
        <div className="max-w-7xl mx-auto mt-24 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 relative z-20 translate-y-20">
           {(features?.booking?.services || []).slice(0, 5).map((s, idx) => (
             <CategoryBadge 
               key={idx}
               icon={idx % 2 === 0 ? <Icons.Wrench /> : <Icons.Zap />} 
               label={getLocalized(s.name)} 
               color={idx === 0 ? "bg-red-600" : "bg-slate-800"} 
             />
           ))}
        </div>
      </section>

      {/* 4. Unified Widget Area (Sharp Design) */}
      <section id="booking" className="py-40 px-8 bg-white border-b-8 border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-7 bg-slate-50 p-8 md:p-12 rounded-[2rem] border-2 border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="mb-12 border-l-8 border-red-600 pl-8">
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 uppercase">{ui.online}</h2>
                <p className="text-slate-500 font-bold mt-2 uppercase text-xs tracking-widest">{ui.choose}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border-2 border-slate-200">
                <BookingCalendar />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="bg-slate-900 text-white p-12 rounded-[2rem] shadow-2xl">
                <h3 className="text-2xl font-black mb-8 tracking-tighter uppercase border-b border-white/10 pb-4">{ui.trust}</h3>
                <div className="space-y-8">
                   <TrustItem activeLang={activeLang} title={{ el: "Εκτιμούμε τον Χρόνο σας", en: "We Value Your Time", uk: "Ми цінуємо ваш час" }} desc={{ el: "Εγγυημένη άφιξη στην ώρα μας.", en: "On-time service or we pay you.", uk: "Своєчасне обслуговування або ми платимо вам." }} />
                   <TrustItem activeLang={activeLang} title={{ el: "Εκτιμούμε την Ασφάλειά σας", en: "We Value Your Safety", uk: "Ми цінуємо вашу безпеку" }} desc={{ el: "Πιστοποιημένοι τεχνικοί.", en: "Background checked & verified technicians.", uk: "Перевірені та сертифіковані техніки." }} />
                   <TrustItem activeLang={activeLang} title={{ el: "Εκτιμούμε το Σπίτι σας", en: "We Value Your Home", uk: "Ми цінуємо ваш дім" }} desc={{ el: "Καθαρή εργασία χωρίς ακαταστασία.", en: "Clean-work guarantee (No mess left behind).", uk: "Гарантія чистоти (ніякого безладу)." }} />
                </div>
              </div>

              <div className="bg-yellow-400 p-12 rounded-[2rem] text-black">
                <h3 className="text-xl font-black mb-6 uppercase tracking-widest">{ui.quote}</h3>
                <SmartForm />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
           <div className="text-center md:text-left">
              <h4 className="text-xl font-black tracking-tighter uppercase">{getLocalized(name)}</h4>
              <p className="text-[9px] font-bold opacity-30 mt-2 tracking-widest uppercase italic">{ui.copyright}</p>
           </div>
           
           <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.3em] opacity-60">
             <a href="#" className="hover:text-yellow-400 transition-colors">{ui.service}</a>
             <a href="#" className="hover:text-yellow-400 transition-colors">{ui.privacy}</a>
             <a href="#" className="hover:text-yellow-400 transition-colors">{ui.contact}</a>
           </div>

           <div className="flex items-center gap-10">
              <div className="text-right">
                <p className="text-[9px] font-black text-yellow-400">{ui.emerg}</p>
                <p className="text-lg font-black leading-none">{contact?.phone || "SOS"}</p>
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center p-3">
                 <Icons.Wrench />
              </div>
           </div>
        </div>
      </footer>

      <AIChatBot config={config} projectId={projectId} activeLang={activeLang} />
    </div>
  );
}

function CategoryBadge({ icon, label, color }) {
  return (
    <div className={`${color} p-8 rounded-[2rem] flex flex-col items-center justify-center gap-4 hover:translate-y-[-10px] transition-all cursor-pointer shadow-2xl`}>
       <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center p-3">
         {icon}
       </div>
       <span className="font-black text-[10px] uppercase tracking-[0.2em]">{label}</span>
    </div>
  );
}

function TrustItem({ title, desc, activeLang }) {
  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;
  return (
    <div className="flex gap-4">
       <div className="mt-1">
         <CheckCircle2 className="w-5 h-5 text-yellow-400" />
       </div>
       <div>
         <p className="font-black uppercase text-xs tracking-widest">{getLocalized(title)}</p>
         <p className="text-[10px] font-bold opacity-40 mt-1 uppercase leading-relaxed">{getLocalized(desc)}</p>
       </div>
    </div>
  );
}
