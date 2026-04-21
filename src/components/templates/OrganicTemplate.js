"use client";

import React from "react";
import { 
  Phone, 
  Mail, 
  ArrowRight, 
  Clock, 
  Globe,
  Sparkles
} from "lucide-react";
import { BookingCalendar } from "@/components/widgets/BookingCalendar";
import { SmartForm } from "@/components/widgets/SmartForm";
import { AIChatBot } from "@/components/widgets/AIChatBot";
import { LanguageSwitcher } from "@/components/widgets/LanguageSwitcher";

/**
 * Organic Master Template - ARMORED VERSION
 * Aesthetic: Minimal, Fluid, High-End
 */
export function OrganicTemplate({ config = {}, projectId, activeLang = "el", onLangChange }) {
  // Hardened destructuring with defaults
  const { 
    name = "Organic Luxe", 
    description = "", 
    contact = {}, 
    theme = {}, 
    features = {} 
  } = config;

  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;

  const ui = {
    el: { nav1: "Υπηρεσιες", nav2: "Κρατησεις", nav3: "Επικοινωνια", badge: "ΗΓΕΤΗΣ ΚΛΑΔΟΥ 2026", h1_1: "Η τέχνη της", h1_2: "τελειότητας.", extra: "Ανακαλύψτε έναν κόσμο όπου η υψηλή αισθητική συναντά την κορυφαία εξυπηρέτηση.", booking_btn: "ΚΛΕΙΣΤΕ ΡΑΝΤΕΒΟΥ", call_us: "Καλέστε μας", available: "Διαθέσιμο 24/7", serves: "Εξυπηρετούμε", all_attica: "όλη την Αττική", quote: "Ποιότητα που αντέχει στον χρόνο, με την εγγύηση της", booking_h: "Online Κρατήσεις", booking_p: "Επιλέξτε την υπηρεσία και την ώρα που σας βολεύει. Το σύστημά μας θα σας ενημερώσει αμέσως για την επιβεβαίωση.", contact_h: "Επικοινωνία", contact_p: "Έχετε κάποια απορία ή θέλετε μια ειδική προσφορά; Είμαστε εδώ για εσάς.", copyright: "All rights reserved.", quick: "Σύνδεσμοι", hours: "Ωράριο Λειτουργίας", week: "Δευτέρα - Παρασκευή", weekend: "Σάββατο - Κυριακή", priority: "Προτεραιότητα 24/7", tagline: "Premium Εμπειρίες" },
    en: { nav1: "Services", nav2: "Booking", nav3: "Contact", badge: "INDUSTRY LEADER 2026", h1_1: "The art of", h1_2: "perfection.", extra: "Discover a world where high aesthetics meets top service.", booking_btn: "BOOK APPOINTMENT", call_us: "Call us", available: "Available 24/7", serves: "Serving", all_attica: "all of Attica", quote: "Quality that stands the test of time, with the guarantee of", booking_h: "Online Booking", booking_p: "Choose the service and time that suits you. Our system will immediately notify you of the confirmation.", contact_h: "Contact Us", contact_p: "Do you have any questions or want a special offer? We are here for you.", copyright: "All rights reserved.", quick: "Quick Links", hours: "Working Hours", week: "Monday - Friday", weekend: "Saturday - Sunday", priority: "24/7 Priority", tagline: "Premium Experiences" },
    uk: { nav1: "Послуги", nav2: "Бронювання", nav3: "Контакт", badge: "ЛІДЕР ГАЛУЗІ 2026", h1_1: "Мистецтво", h1_2: "досконалості.", extra: "Відкрийте для себе світ, де висока естетика зустрічається з найкращим сервісом.", booking_btn: "ЗАПИСАТИСЯ", call_us: "Зателефонуйте нам", available: "Доступно 24/7", serves: "Обслуговуємо", all_attica: "всю Аттику", quote: "Якість, перевірена часом, з гарантією від", booking_h: "Онлайн-бронювання", booking_p: "Виберіть послугу та зручний для вас час. Наша система негайно повідомять вас про підтвердження.", contact_h: "Зв'яжіться з нами", contact_p: "У вас є запитання чи хочете отримати спеціальну пропозицію? Ми ті, кого ви шукаєте.", copyright: "Усі права захищені.", quick: "Швидкі посилання", hours: "Графік роботи", week: "Понеділок - П'ятниця", weekend: "Субота - Неділя", priority: "Пріоритет 24/7", tagline: "Преміум досвід" }
  }[activeLang] || ui.el;

  return (
    <div className="organic-template">
      {/* Premium Header */}
      <header className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1C1C1C] rounded-full flex items-center justify-center text-white shadow-lg">
              <Globe className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-tighter leading-none">{getLocalized(name)}</span>
              <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-40 mt-1">{ui.tagline}</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-12 font-black text-[10px] uppercase tracking-[0.3em] opacity-70">
            <a href="#services" className="hover:text-primary transition-colors">{ui.nav1}</a>
            <a href="#booking" className="hover:text-primary transition-colors">{ui.nav2}</a>
            <a href="#contact" className="hover:text-primary transition-colors">{ui.nav3}</a>
          </nav>

          <div className="flex items-center gap-4">
            {features?.showLanguageSwitcher !== false && (
              <LanguageSwitcher 
                languages={config.languages} 
                activeLang={activeLang} 
                onLangChange={onLangChange} 
              />
            )}
            <div className="hidden lg:flex flex-col items-end">
              <p className="text-[9px] font-black opacity-30 uppercase tracking-widest">{ui.available}</p>
              <p className="text-xs font-bold leading-none">{contact?.phone || "CALL US"}</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center hover:bg-black hover:text-white transition-all">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="flex items-center gap-3 bg-[#1C1C1C]/5 w-fit px-4 py-2 rounded-full text-black">
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">{ui.badge}</span>
            </div>
            <h1 className="text-7xl md:text-8xl font-serif tracking-tight leading-[0.9] text-balance">
              {ui.h1_1} <span className="italic block mt-2 opacity-50">{ui.h1_2}</span>
            </h1>
            <p className="max-w-md text-lg font-medium opacity-60 leading-relaxed">
              {getLocalized(description)} {ui.extra}
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
              <a href="#booking" className="w-full sm:w-auto bg-[#1C1C1C] text-white px-10 py-6 rounded-full font-black text-xs uppercase tracking-widest flex items-center justify-center gap-4 shadow-2xl hover:translate-y-[-4px] transition-all">
                {ui.booking_btn}
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="flex flex-col">
                <span className="text-[9px] font-black opacity-30 uppercase tracking-widest">{ui.call_us}</span>
                <span className="text-sm font-bold">{contact?.phone || "CALL"}</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] bg-black/5 rounded-[4rem] relative overflow-hidden group">
               <div className="absolute inset-0 bg-black/5 transition-opacity group-hover:opacity-100" />
               <div className="absolute inset-10 border border-black/5 rounded-[3rem]" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[2.5rem] shadow-2xl border border-black/5 max-w-[280px]">
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center text-black">
                   <Clock className="w-6 h-6" />
                 </div>
                 <p className="text-[10px] font-black uppercase tracking-widest leading-tight opacity-40">{ui.serves}<br />{ui.all_attica}</p>
               </div>
               <p className="text-sm font-bold leading-relaxed italic">"{ui.quote} {getLocalized(name)}."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-32 px-8 bg-black/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 bg-white p-1 md:p-12 rounded-[3.5rem] shadow-sm border border-black/5">
              <div className="p-8 md:p-0 space-y-4 mb-12">
                <h2 className="text-4xl md:text-5xl font-serif tracking-tight">{ui.booking_h}</h2>
                <p className="text-muted-foreground font-medium">{ui.booking_p}</p>
              </div>
              <BookingCalendar />
            </div>
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-black/5">
                <h3 className="text-2xl font-serif mb-8 tracking-tight">{ui.contact_h}</h3>
                <p className="text-xs font-medium opacity-50 mb-10">{ui.contact_p}</p>
                <SmartForm />
              </div>
              <div className="bg-[#1C1C1C] p-12 rounded-[3rem] text-white shadow-2xl space-y-6">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">{ui.hours}</p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-sm font-medium">{ui.week}</span>
                    <span className="text-sm font-bold">08:00 - 20:00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{ui.weekend}</span>
                    <span className="text-sm font-bold text-white/60 font-serif italic text-xs">{ui.priority}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 px-8 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-12 text-[10px] font-black uppercase tracking-widest opacity-40">
           <p>© {new Date().getFullYear()} {getLocalized(name)}. ALL RIGHTS RESERVED.</p>
           <p>ENGINEERED BY MASTERTAP FACTORY</p>
        </div>
      </footer>

      <AIChatBot config={config} projectId={projectId} activeLang={activeLang} />
    </div>
  );
}
