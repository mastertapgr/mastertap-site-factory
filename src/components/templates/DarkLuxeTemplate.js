"use client";

import React from "react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  MessageCircle,
  Calendar,
  ChevronRight,
  Quote
} from "lucide-react";
import { AIChatBot } from "@/components/widgets/AIChatBot";
import { BookingWidget } from "@/components/widgets/BookingWidget";
import { LanguageSwitcher } from "@/components/widgets/LanguageSwitcher";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Luxe Master Template - ARMORED VERSION
 * Aesthetic: Ultra-Minimalist, Dark-Luxury, High-End Boutique
 */
export function DarkLuxeTemplate({ config = {}, projectId, activeLang = "el", onLangChange }) {
  // Hardened destructuring with defaults
  const { 
    name = "Dark Luxe", 
    description = "", 
    contact = {}, 
    theme = {}, 
    features = {}, 
    images = {} 
  } = config;

  const reviews = features?.reviews || [];
  const booking = features?.booking || {};
  const services = booking?.services || [];
  
  // High-end placeholder if none provided
  const heroImage = images?.hero || 'https://images.unsplash.com/photo-1510519133411-c9998f48ff9d?q=80&w=2070&auto=format&fit=crop';
  
  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const [isBookingOpen, setIsBookingOpen] = React.useState(false);
  const [hasNotification, setHasNotification] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  const ui = {
    el: { services: "Υπηρεσιες", reviews: "Αξιολογησεις", contact: "Επικοινωνια", book: "Κρατηση Tωρα", call: "Κληση", gps: "Οδηγιες", welcome: "Καλωσήλθατε στον κόσμο της απόλυτης πολυτέλειας." },
    en: { services: "Collection", reviews: "Praise", contact: "Inquiries", book: "Reserve Now", call: "Call", gps: "Navigate", welcome: "Welcome to a world of uncompromising luxury." },
    uk: { services: "Колекція", reviews: "Відгуκи", contact: "Контакти", book: "Забронювати", call: "Дзвінок", gps: "Навігація", welcome: "Ласкаво просимо у світ безкомпромісної розкоші." }
  }[activeLang] || ui.el;

  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F7] font-sans selection:bg-[#D4AF37]/40">
      {/* Ultra-Minimal Floating Header */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl">
        <div className="bg-black/40 backdrop-blur-2xl border border-white/5 rounded-full px-6 md:px-10 h-16 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg md:text-xl tracking-tighter uppercase font-light">
              {getLocalized(name)}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-[9px] font-black uppercase tracking-[0.4em] opacity-40">
            <a href="#services" className="hover:text-[#D4AF37] hover:opacity-100 transition-all">{ui.services}</a>
            <a href="#reviews" className="hover:text-[#D4AF37] hover:opacity-100 transition-all">{ui.reviews}</a>
            <a href="#contact" className="hover:text-[#D4AF37] hover:opacity-100 transition-all">{ui.contact}</a>
          </nav>

          <div className="flex items-center gap-4">
            {features?.showLanguageSwitcher !== false && (
              <LanguageSwitcher 
                languages={config.languages} 
                activeLang={activeLang} 
                onLangChange={onLangChange} 
              />
            )}
            <button 
              onClick={() => setIsBookingOpen(true)}
              className="bg-[#D4AF37] text-black px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
            >
              {ui.book}
            </button>
          </div>
        </div>
      </header>

      {/* Hero: Elegant Entrance */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            className="w-full h-full object-cover opacity-60" 
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-transparent to-[#080808]" />
          <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-[#080808] to-transparent" />
        </div>

        <div className="container max-w-7xl mx-auto px-6 z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="flex items-center justify-center gap-4 opacity-50">
              <div className="h-[1px] w-12 bg-white/20" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">{getLocalized(features?.tagline) || "Established Excellence"}</span>
              <div className="h-[1px] w-12 bg-white/20" />
            </div>

            <h1 className="text-6xl md:text-9xl font-serif font-extralight tracking-tighter leading-none italic">
               {getLocalized(features?.heroTitle) || getLocalized(name)}
            </h1>

            <p className="max-w-2xl mx-auto text-lg md:text-xl font-light opacity-60 leading-relaxed font-serif italic text-white/80">
              {getLocalized(description)}
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-10">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="group relative px-12 py-6 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-[0.4em] overflow-hidden transition-all"
              >
                <span className="relative z-10">{ui.book}</span>
                <div className="absolute inset-0 bg-[#D4AF37] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
              
              <div className="h-[1px] w-20 bg-white/10 hidden md:block" />
              
              <a href={`tel:${contact?.phone}`} className="text-sm font-medium hover:text-[#D4AF37] transition-all flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {contact?.phone || "CALL"}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end mb-24">
            <div>
              <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.5em] mb-4">The Collection</p>
              <h2 className="text-5xl md:text-7xl font-serif italic tracking-tighter">{getLocalized(features?.servicesHeader) || getLocalized(ui.services)}</h2>
            </div>
            <p className="text-lg font-light opacity-40 leading-relaxed md:text-right max-w-md ml-auto">
              {ui.welcome}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                className="group relative bg-[#121212] border border-white/5 p-12 rounded-[2.5rem] overflow-hidden flex flex-col justify-between"
              >
                <div className="relative z-10 space-y-6">
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center mb-8 group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h3 className="text-3xl font-serif italic">{getLocalized(service.name)}</h3>
                  <p className="text-sm font-light opacity-40 leading-relaxed">{getLocalized(service.description)}</p>
                </div>

                <div className="relative z-10 mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase tracking-widest opacity-30">Price</span>
                    <span className="text-xl font-medium text-[#D4AF37]">{getLocalized(service.price)}</span>
                  </div>
                  <button 
                    onClick={() => setIsBookingOpen(true)}
                    className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-40 bg-[#0A0A0A] px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <Quote className="w-16 h-16 text-[#D4AF37] mx-auto mb-12 opacity-40" />
          <div className="space-y-16">
            {reviews.slice(0, 1).map((rev, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
                <p className="text-3xl md:text-5xl font-serif italic font-extralight leading-tight">
                  "{getLocalized(rev.text)}"
                </p>
                <div className="mt-12 flex flex-col items-center gap-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#D4AF37]">{getLocalized(rev.author)}</span>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20">
          <div className="space-y-8">
            <h3 className="text-2xl font-serif uppercase tracking-tighter">{getLocalized(name)}</h3>
            <p className="text-sm font-light opacity-40 leading-relaxed italic pr-10">
              {getLocalized(description)}
            </p>
          </div>

          <div className="space-y-10 text-center md:text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">Studio Info</h4>
            <div className="space-y-6">
              <div className="flex items-center justify-center md:justify-start gap-4">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-sm font-light opacity-60">{getLocalized(contact?.address) || "STUDIO LOCATION"}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4">
                <Phone className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-sm font-light opacity-60">{contact?.phone || "CALL"}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-center">
             <button 
               onClick={() => setIsBookingOpen(true)}
               className="bg-[#D4AF37] text-black px-12 py-5 rounded-full text-[10px] font-black uppercase tracking-widest hover:opacity-90"
             >
               {ui.book}
             </button>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 opacity-30 text-[9px] font-black uppercase tracking-widest">
           <p>© {new Date().getFullYear()} {getLocalized(name)}. Powered by MasterTap.</p>
           <p>Engineered for Premium Excellence</p>
        </div>
      </footer>

      <AIChatBot config={config} projectId={projectId} activeLang={activeLang} />
      <BookingWidget isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} config={config} projectId={projectId} activeLang={activeLang} />
    </div>
  );
}
