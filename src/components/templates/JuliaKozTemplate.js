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
  Camera, 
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
 * JuliaKoz Beauty Studio Master Template - ARMORED VERSION
 * Aesthetic: 10,000€ Luxury Look
 */
export function JuliaKozTemplate({ config = {}, projectId, activeLang = "el", onLangChange }) {
  // Hardened destructuring
  const { 
    name = "Luxe Studio", 
    description = "", 
    contact = {}, 
    theme = {}, 
    features = {}, 
    images = {} 
  } = config;

  const reviews = features?.reviews || [];
  const booking = features?.booking || {};
  const services = booking?.services || [];
  
  const heroImage = images?.hero || 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2070&auto=format&fit=crop';
  const heroPos = images?.heroPosition || { pos: 'center center', scale: 1 };
  const galleryImages = images?.gallery || [
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2034&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=2035&auto=format&fit=crop'
  ];
  const galleryPos = images?.galleryPositions || [null, null, null];

  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const [isBookingOpen, setIsBookingOpen] = React.useState(false);
  const [hasNotification, setHasNotification] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  // Localization Map for UI labels
  const ui = {
    el: { services: "Υπηρεσιες", reviews: "Αξιολογησεις", contact: "Επικοινωνια", book: "Κλειστε Ραντεβου", call: "Καλέστε μας", city: "Αθήνα", gps: "Λήψη Οδηγιών (GPS)", wisdom: "Expert Insights", open: "Ανοιχτά καθημερινά μέχρι τις 21:00", materials: "Χρησιμοποιούμε μόνο τα κορυφαία υλικά της αγοράς για να εξασφαλίσουμε το αποτέλεσμα που σας αξίζει.", location_desc: "Το studio μας βρίσκεται στην καρδιά της πόλης, ένας χώρος σχεδιασμένος για να σας προσφέρει την απόλυτη χαλάρωση." },
    en: { services: "Services", reviews: "Reviews", contact: "Contact", book: "Book Now", call: "Call Us", city: "London", gps: "Get Directions (GPS)", wisdom: "Expert Insights", open: "Open daily until 21:00", materials: "We use only the finest materials on the market to ensure the results you deserve.", location_desc: "Our studio is located in the heart of the city, a space designed to offer you ultimate relaxation." },
    uk: { services: "Послуги", reviews: "Відгуки", contact: "Контакти", book: "Забρονювати", call: "Зателефонуйте нам", city: "Київ", gps: "Маршрут (GPS)", wisdom: "Експертні поради", open: "Відчинено щодня до 21:00", materials: "Ми χρησιμοποιємо лише найкращі матеріали на ринку, щоб забезпечити результат, на який ви заслуговуєте.", location_desc: "Наша студія розташована в самому серці міста, простір, створений для дарувати вам повне розслаблення." }
  }[activeLang] || ui.el;

  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1C1C] font-sans selection:bg-[#C5A059]/30">
      {/* Premium Header/Nav */}
      <header className="fixed top-0 w-full z-40 bg-white/40 backdrop-blur-2xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 flex-shrink-0 mr-12">
            <span className="font-serif text-xl md:text-2xl tracking-tighter font-extralight italic whitespace-nowrap">
              {getLocalized(name)}
            </span>
            <div className="w-1 h-1 rounded-full bg-[#C5A059] flex-shrink-0" />
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] opacity-50 flex-shrink-0">
            <a href="#services" className="hover:text-[#C5A059] transition-colors">{ui.services}</a>
            <a href="#reviews" className="hover:text-[#C5A059] transition-colors">{ui.reviews}</a>
            <a href="#contact" className="hover:text-[#C5A059] transition-colors">{ui.contact}</a>
          </div>

          <div className="flex items-center gap-6">
            {/* Social Media - The "Secret" Touch */}
            <div className="hidden md:flex items-center gap-4 mr-6 flex-shrink-0">
               {contact.socials?.instagram && (
                 <a href={contact.socials.instagram} target="_blank" rel="noopener noreferrer" className="opacity-30 hover:opacity-100 hover:text-[#C5A059] transition-all">
                   <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm10 2c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zM12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z"/></svg>
                 </a>
               )}
               {contact.socials?.facebook && (
                 <a href={contact.socials.facebook} target="_blank" rel="noopener noreferrer" className="opacity-30 hover:opacity-100 hover:text-[#C5A059] transition-all">
                   <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03.7-2 2-2h1.5V1.5c-.73-.12-1.47-.18-2.22-.18-2.5 0-4.28 1.5-4.28 4.68v2.5H8.5v4H11V22.5h3V13.5z"/></svg>
                 </a>
               )}
               {contact.socials?.tiktok && (
                 <a href={contact.socials.tiktok} target="_blank" rel="noopener noreferrer" className="opacity-30 hover:opacity-100 hover:text-[#C5A059] transition-all">
                   <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13 3.44-.3 6.88-.45 10.32-.06 1.58-.67 3.17-1.75 4.33-1.08 1.16-2.6 1.83-4.18 2.03-1.58.21-3.26-.04-4.66-.81-1.4-.77-2.58-2.01-3.19-3.47-.61-1.46-.73-3.12-.35-4.64.38-1.52 1.34-2.92 2.65-3.83 1.31-.91 2.94-1.32 4.54-1.25.03 1.31.03 2.61.03 3.91-1.12-.13-2.31.1-3.27.7-.96.6-1.55 1.65-1.63 2.78-.08 1.13.4 2.22 1.25 2.97.85.75 2.03 1.05 3.16.82 1.13-.23 2.12-.91 2.71-1.93.59-1.02.73-2.22.69-3.39-.15-3.44-.3-6.88-.45-10.32-1.36.99-3.03 1.41-4.71 1.33v-4c1.12.01 2.21-.21 3.16-.86.95-.65 1.63-1.59 1.99-2.67.36-1.08.41-2.25.41-3.38z"/></svg>
                 </a>
               )}
               {contact.socials?.youtube && (
                 <a href={contact.socials.youtube} target="_blank" rel="noopener noreferrer" className="opacity-30 hover:opacity-100 hover:text-[#C5A059] transition-all">
                   <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M21.543 6.498C22 8.248 22 12 22 12s0 3.751-.457 5.502c-.254.91-.982 1.639-1.893 1.893C17.899 19.851 12 19.851 12 19.851s-5.899 0-7.65-.456c-.911-.254-1.639-.983-1.893-1.893C2 15.751 2 12 2 12s0-3.752.457-5.502c.254-.91.982-1.639 1.893-1.893C6.101 4.149 12 4.149 12 4.149s5.899 0 7.65.457c.911.254 1.639.983 1.893 1.892zM9.591 15.563l5.705-3.563-5.705-3.563v7.126z"/></svg>
                 </a>
               )}
            </div>

            {features?.showLanguageSwitcher !== false && (
              <LanguageSwitcher 
                languages={config.languages} 
                activeLang={activeLang} 
                onLangChange={onLangChange} 
              />
            )}
            <button 
              onClick={() => setIsBookingOpen(true)}
              className="hidden md:flex items-center gap-2 bg-[#1C1C1C] text-white px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#C5A059] transition-all"
            >
              <Calendar className="w-4 h-4" />
              {ui.book}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8 z-10"
          >
            <div className="flex items-center gap-3 bg-white/50 backdrop-blur-md w-fit px-4 py-2 rounded-full border border-black/5">
              <Star className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" />
              <span className="text-[10px] font-black uppercase tracking-widest">{getLocalized(features?.tagline) || "Verified Excellence"}</span>
            </div>
            
            <h1 
              className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.85]"
              dangerouslySetInnerHTML={{ __html: getLocalized(features?.heroTitle) || getLocalized(name) }}
            />
            
            <p className="max-w-md text-lg font-light leading-relaxed opacity-70">
              {getLocalized(description)}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="w-full sm:w-auto bg-[#C5A059] text-white px-10 py-6 rounded-full font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-4 shadow-2xl shadow-[#C5A059]/30 hover:-translate-y-1 transition-all"
              >
                {ui.book}
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex flex-col items-center sm:items-start">
                <span className="text-[9px] font-black opacity-30 uppercase tracking-widest leading-none mb-1">{ui.call}</span>
                <span className="text-base font-medium">{contact?.phone || "CALL"}</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl relative group">
              <img 
                src={heroImage} 
                alt="Studio" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                style={{ objectPosition: heroPos.pos || 'center center', transform: `scale(${heroPos.scale || 1})`, transformOrigin: heroPos.pos || 'center center' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-8 -right-8 bg-white p-8 rounded-[3rem] shadow-2xl border border-black/5 max-w-[200px] hidden md:block"
            >
              <CheckCircle2 className="w-10 h-10 text-[#C5A059] mb-4" />
              <p className="text-xs font-bold leading-relaxed">Verified Professional<br/>{getLocalized(contact?.address)?.split(',')[1]?.trim() || ui.city}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-[#C5A059]">
                <Sparkles className="w-5 h-5" />
                <span className="text-xs font-black uppercase tracking-[0.3em]">{getLocalized(booking?.serviceName) || ui.services}</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-serif tracking-tight">{getLocalized(features?.servicesHeader) || getLocalized(ui.services)}</h2>
            </div>
            <p className="max-w-sm text-sm font-light opacity-50 text-right">{ui.materials}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.slice(0, 4).map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-[#FAF9F6] p-10 rounded-[3rem] border border-black/5 space-y-8 flex flex-col justify-between group h-full"
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-[#C5A059] group-hover:text-white transition-colors">
                    {i === 0 || i === 3 ? <Sparkles className="w-6 h-6" /> : <Quote className="w-6 h-6" />}
                  </div>
                  <h3 className="text-2xl font-serif tracking-tight">{getLocalized(service.name)}</h3>
                  <p className="text-sm font-light opacity-60 leading-relaxed">{getLocalized(service.description)}</p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-black/5">
                  <span className="text-lg font-medium">{getLocalized(service.price)}</span>
                  <button className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Highlights - Extra Magic */}
      {images.gallery?.length > 0 && (
        <section className="py-20 px-6 overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto flex gap-6 overflow-x-auto pb-10 scrollbar-hide">
            {images.gallery.map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "min-w-[300px] md:min-w-[450px] aspect-square rounded-[3rem] overflow-hidden shadow-xl",
                  idx % 2 === 1 && "grayscale opacity-30 mt-10 md:mt-20"
                )}
              >
                <img src={img} className="w-full h-full object-cover" alt={`Highlight ${idx + 1}`} />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      <section id="reviews" className="py-32 px-6 bg-[#1C1C1C] text-white rounded-[4rem] mx-4 my-10 relative overflow-hidden">
        <div className="absolute top-20 right-20 text-[20rem] font-serif italic text-white/5 pointer-events-none">"</div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20 space-y-4">
             <div className="flex items-center gap-2 mb-4">
               {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-[#C5A059] text-[#C5A059]" />)}
             </div>
             <h2 className="text-5xl md:text-7xl font-serif tracking-tight italic">{getLocalized(features?.testimonialsTitle) || ui.reviews}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {reviews.map((rev, i) => (
              <div key={i} className="space-y-6">
                <Quote className="w-10 h-10 text-[#C5A059] opacity-50" />
                <p className="text-xl font-light leading-relaxed italic opacity-80 italic">"{getLocalized(rev.text)}"</p>
                <div className="pt-6 border-t border-white/10">
                  <p className="text-sm font-bold uppercase tracking-widest">{rev.author}</p>
                  <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] mt-1">Verified Experience</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "Beauty Tips" Signature Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto bg-white p-12 md:p-24 rounded-[4rem] text-center space-y-10 shadow-sm border border-black/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent opacity-30" />
          <h2 className="text-3xl font-serif italic tracking-tight">{getLocalized(features.tipsSection?.title) || ui.wisdom}</h2>
          <p className="text-2xl font-light italic leading-relaxed opacity-60">
            "{getLocalized(features.tipsSection?.content) || (activeLang === 'el' ? "H ποιότητα κρύβεται στις λεπτομέρειες και στη συνεχή φροντίδα." : activeLang === 'uk' ? "Якість криється в деталях і постійній турботі." : "Quality is hidden in the details and continuous care.")}"
          </p>
          <div className="flex flex-col items-center gap-4">
             <div className="w-16 h-1 bg-[#C5A059]/20" />
             <p className="text-[10px] font-black uppercase tracking-[0.3em]">{ui.wisdom}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-32 px-6 border-t border-black/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-20">
          <div className="space-y-8">
            <h3 className="font-serif text-4xl italic tracking-tighter">{getLocalized(name)}</h3>
            <div className="space-y-4">
               <div className="flex items-center gap-4 opacity-60">
                 <MapPin className="w-5 h-5" />
                 <span className="text-sm font-medium">{getLocalized(contact?.address)}</span>
               </div>
               <div className="flex items-center gap-4 opacity-60">
                 <Phone className="w-5 h-5" />
                 <span className="text-sm font-medium">{contact?.phone || "CALL"}</span>
               </div>
               
               <div className="flex items-center gap-4 pt-4">
                 {contact.socials?.instagram && (
                   <a href={contact.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center opacity-40 hover:opacity-100 hover:bg-black hover:text-white transition-all scale-90">
                     <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm10 2c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zM12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z"/></svg>
                   </a>
                 )}
                 {contact.socials?.facebook && (
                   <a href={contact.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center opacity-40 hover:opacity-100 hover:bg-black hover:text-white transition-all scale-90">
                     <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03.7-2 2-2h1.5V1.5c-.73-.12-1.47-.18-2.22-.18-2.5 0-4.28 1.5-4.28 4.68v2.5H8.5v4H11V22.5h3V13.5z"/></svg>
                   </a>
                 )}
                 {contact.socials?.tiktok && (
                   <a href={contact.socials.tiktok} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center opacity-40 hover:opacity-100 hover:bg-black hover:text-white transition-all scale-90">
                     <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13 3.44-.3 6.88-.45 10.32-.06 1.58-.67 3.17-1.75 4.33-1.08 1.16-2.6 1.83-4.18 2.03-1.58.21-3.26-.04-4.66-.81-1.4-.77-2.58-2.01-3.19-3.47-.61-1.46-.73-3.12-.35-4.64.38-1.52 1.34-2.92 2.65-3.83 1.31-.91 2.94-1.32 4.54-1.25.03 1.31.03 2.61.03 3.91-1.12-.13-2.31.1-3.27.7-.96.6-1.55 1.65-1.63 2.78-.08 1.13.4 2.22 1.25 2.97.85.75 2.03 1.05 3.16.82 1.13-.23 2.12-.91 2.71-1.93.59-1.02.73-2.22.69-3.39-.15-3.44-.3-6.88-.45-10.32-1.36.99-3.03 1.41-4.71 1.33v-4c1.12.01 2.21-.21 3.16-.86.95-.65 1.63-1.59 1.99-2.67.36-1.08.41-2.25.41-3.38z"/></svg>
                   </a>
                 )}
                 {contact.socials?.youtube && (
                   <a href={contact.socials.youtube} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center opacity-40 hover:opacity-100 hover:bg-black hover:text-white transition-all scale-90">
                     <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M21.543 6.498C22 8.248 22 12 22 12s0 3.751-.457 5.502c-.254.91-.982 1.639-1.893 1.893C17.899 19.851 12 19.851 12 19.851s-5.899 0-7.65-.456c-.911-.254-1.639-.983-1.893-1.893C2 15.751 2 12 2 12s0-3.752.457-5.502c.254-.91.982-1.639 1.893-1.893C6.101 4.149 12 4.149 12 4.149s5.899 0 7.65.457c.911.254 1.639.983 1.893 1.892zM9.591 15.563l5.705-3.563-5.705-3.563v7.126z"/></svg>
                   </a>
                 )}
               </div>
            </div>
          </div>
          <div className="bg-black text-white p-12 rounded-[3.5rem] w-full max-w-md">
             <h4 className="text-2xl font-serif tracking-tight italic mb-6">{ui.contact}</h4>
             <p className="text-sm font-light opacity-60 leading-relaxed mb-8">{ui.location_desc}</p>
             <button className="w-full bg-[#C5A059] py-5 rounded-full text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-opacity">
                {ui.gps}
             </button>
          </div>
        </div>
      </footer>

      {/* App-Like Mobile Navigation Bar (The Secret Sauce) */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-[100]">
        <div className="bg-white/90 backdrop-blur-2xl border border-black/5 rounded-full h-20 shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex items-center justify-between px-10">
          
          {/* Chat with Badge */}
          <button 
            onClick={() => { setIsChatOpen(!isChatOpen); setHasNotification(false); }} 
            className={cn("relative flex flex-col items-center gap-1 transition-all", isChatOpen ? "text-[#C5A059] scale-110" : "opacity-40")}
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-[9px] font-black uppercase tracking-widest">{activeLang === 'el' ? 'Chat' : activeLang === 'uk' ? 'Чат' : 'Chat'}</span>
            {hasNotification && !isChatOpen && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse" />
            )}
          </button>
          
          {/* Central Call to Action (Booking) */}
          <button 
            onClick={() => setIsBookingOpen(true)}
            className="w-16 h-16 bg-[#C5A059] rounded-full shadow-lg shadow-[#C5A059]/40 flex items-center justify-center text-white -translate-y-6 border-4 border-[#FAF9F6] active:scale-90 transition-transform"
          >
            <Calendar className="w-7 h-7" />
          </button>

          {/* Direct Call */}
          <button onClick={() => window.location.href = `tel:${contact?.phone}`} className="flex flex-col items-center gap-1 text-[#1C1C1C] opacity-40 active:opacity-100 active:text-[#C5A059] transition-all">
            <Phone className="w-6 h-6" />
            <span className="text-[9px] font-black uppercase tracking-widest">{activeLang === 'el' ? 'Kλήση' : activeLang === 'uk' ? 'Дзвінок' : 'Call'}</span>
          </button>
        </div>
      </div>

      <AIChatBot 
        config={config} 
        projectId={projectId} 
        activeLang={activeLang}
        forceOpen={isChatOpen}
        onOpen={() => setIsChatOpen(true)}
        onClose={() => setIsChatOpen(false)}
        hideFloatingButton={isMobile}
        onNotification={(val) => setHasNotification(val)}
      />

      <BookingWidget 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        config={config}
        projectId={projectId}
        activeLang={activeLang}
      />
    </div>
  );
}
