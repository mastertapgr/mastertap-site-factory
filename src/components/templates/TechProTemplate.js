"use client";

import React, { useState } from "react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Calendar,
  ChevronRight,
  Quote,
  Menu,
  X,
  MessageSquare,
  MessageCircle,
  Share2,
  FileText,
  AlertCircle,
  UserPlus,
  Mail,
  Zap,
} from "lucide-react";
import { AIChatBot } from "@/components/widgets/AIChatBot";
import { BookingWidget } from "@/components/widgets/BookingWidget";
import { LanguageSwitcher } from "@/components/widgets/LanguageSwitcher";
import { cn } from "@/lib/utils";

// High-Fidelity Inline SVGs for Industrial TechPro
const Icons = {
  Wrench: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  Zap: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  Droplets: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M7 16.3c2.2 0 4-1.8 4-4 0-3.3-4-8-4-8s-4 4.7-4 8c0 2.2 1.8 4 4 4z"/><path d="M17 21.3c1.6 0 3-1.4 3-3 0-2.5-3-6-3-6s-3 3.5-3 6c0 1.6 1.4 3 3 3z"/></svg>,
  Hammer: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="m15 5 4 4"/><path d="M2.15 21.85 9 15l-3-3 6.85-6.85a3 3 0 0 1 4.24 0l2.76 2.76a3 3 0 0 1 0 4.24L13 19l-3-3-6.85 6.85a1 1 0 0 1-1.42 0l-1.42-1.42a1 1 0 0 1 0-1.42z"/><path d="m10 13 3 3"/></svg>,
  Facebook: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
  Instagram: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
  Youtube: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 103.38 103.38 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 103.38 103.38 0 0 1-15 0 2 2 0 0 1-2-2Z"/><path d="m9.75 15.02 5.75-3.02-5.75-3.02v6.04Z"/></svg>,
  Tiktok: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>,
  ShieldCheck: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>,
  AlertTriangle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
};

export function TechProTemplate({ config = {}, projectId, activeLang = "el", onLangChange }) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(false);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  // Localization Helper
  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;

  const { 
    name = "Industrial Pro", 
    description = "Επαγγελματικές τεχνικές υπηρεσίες.", 
    contact = {}, 
    theme = {}, 
    features = {}, 
    images = {} 
  } = config;

  const heroPos = images?.heroPosition || { pos: 'center center', scale: 1 };
  const aboutImage = images?.gallery?.[0] || "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop";
  const aboutPos = images?.galleryPositions?.[0] || { pos: 'center center', scale: 1 };

  const reviews = features?.reviews || [];
  const services = features?.booking?.services || [];
  const primaryColor = theme?.colors?.primary || "#F97316";
  const secondaryColor = theme?.colors?.secondary || "#0F172A";

  const SocialLinks = ({ className, iconSize = 12 }) => {
    const socials = contact?.socials || {};
    const platforms = [
      { id: 'instagram', icon: Icons.Instagram, url: socials.instagram },
      { id: 'facebook', icon: Icons.Facebook, url: socials.facebook },
      { id: 'tiktok', icon: Icons.Tiktok, url: socials.tiktok },
      { id: 'youtube', icon: Icons.Youtube, url: socials.youtube }
    ].filter(p => p.url && p.url !== '#');

    if (platforms.length === 0) return null;

    return (
      <div className={cn("flex items-center gap-1.5", className)}>
        {platforms.map(p => (
          <a key={p.id} href={p.url} className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[var(--color-primary)] transition-all">
            <p.icon size={iconSize} />
          </a>
        ))}
      </div>
    );
  };

  const ui = {
    el: { menu: "Μενού", services: "Υπηρεσίες", callLabel: "Άμεση Κλήση", emergency: "24/7 Υπηρεσία Έκτακτης Ανάγκης", certified: "Πιστοποιημένοι" },
    uk: { menu: "Меню", services: "Послуги", callLabel: "Дзвінок", emergency: "24/7 Екстрена служба", certified: "Сертифіковані" }
  }[activeLang] || { menu: "Menu", services: "Services", callLabel: "Call", emergency: "24/7 Emergency", certified: "Certified" };

  return (
    <div className="min-h-screen bg-[var(--color-secondary)] text-white font-sans selection:bg-[var(--color-primary)] selection:text-white" style={{ '--color-primary': primaryColor, '--color-secondary': secondaryColor }}>
      
      {/* 1. Emergency Bar */}
      <div className="bg-[var(--color-primary)] text-white py-3 px-6 text-center">
         <div className="flex items-center justify-center gap-8 animate-pulse text-[10px] font-black uppercase tracking-widest">
            <div className="w-4 h-4"><Icons.AlertTriangle /></div>
            <span>{ui.emergency}</span>
         </div>
      </div>

      {/* 2. Header */}
      <header className="sticky top-0 z-[60] bg-[var(--color-secondary)]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-[var(--color-primary)] p-2.5 md:p-3">
                <Icons.Wrench />
             </div>
             <div className="flex flex-col">
               <span className="font-black text-xl md:text-2xl tracking-tighter uppercase leading-none">{getLocalized(name)}</span>
               <span className="text-[9px] font-black text-[var(--color-primary)] uppercase tracking-[0.4em] mt-1">Industrial Services</span>
             </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            <a href="#services" className="text-[10px] font-black uppercase tracking-widest opacity-60 hover:opacity-100 transition-all">Υπηρεσίες</a>
            <a href="#about" className="text-[10px] font-black uppercase tracking-widest opacity-60 hover:opacity-100 transition-all">Ποιοι Είμαστε</a>
            <a href="#areas" className="text-[10px] font-black uppercase tracking-widest opacity-60 hover:opacity-100 transition-all">Περιοχές</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <LanguageSwitcher languages={config.languages} activeLang={activeLang} onLangChange={onLangChange} />
            </div>
            <div className="lg:hidden flex items-center">
               <SocialLinks iconSize={18} className="gap-3" />
            </div>
          </div>
        </div>
      </header>

      {/* 3. Hero Section */}
      <section className="relative min-h-[80vh] flex items-center py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-secondary)]">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--color-primary)]/5 opacity-50 blur-[120px] rounded-full translate-x-1/2" />
            <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '40px 40px'}} />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10 items-center">
            <div className="lg:col-span-7 text-center lg:text-left space-y-10">
               <div className="inline-flex items-center gap-4 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 px-6 py-3 rounded-2xl">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-primary)]">
                    {getLocalized(features?.tagline) || "24/7 ΕΞΥΠΗΡΕΤΗΣΗ"}
                  </span>
               </div>
               
               <h1 className="text-[3.5rem] md:text-8xl font-black tracking-tighter uppercase leading-[0.85]">
                  {(getLocalized(features?.heroTitle) || "ΛΥΣΕΙΣ ΓΙΑ|ΚΑΘΕ ΤΕΧΝΙΚΟ|ΠΡΟΒΛΗΜΑ.").split('|').map((part, i, arr) => (
                    <span key={i} className={i === arr.length - 1 ? "text-[var(--color-primary)] block" : "block"} dangerouslySetInnerHTML={{ __html: part }} />
                  ))}
               </h1>
               
               <p className="text-lg md:text-xl opacity-50 font-medium uppercase tracking-tight max-w-2xl mx-auto lg:mx-0">
                 {getLocalized(description)}
               </p>

               <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                  <a href={`tel:${contact?.phone}`} className="bg-[var(--color-primary)] text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-4 shadow-xl hover:-translate-y-1 transition-all">
                    <Phone className="w-5 h-5 fill-current" /> {ui.callLabel}
                  </a>
               </div>
            </div>

            <div className="lg:col-span-5 relative group">
               <div className="aspect-[4/5] bg-slate-900 rounded-[3rem] overflow-hidden border border-white/10 relative shadow-2xl skew-x-[-2deg]">
                  <img src={images?.hero} className="w-full h-full object-cover grayscale opacity-60" style={{ objectPosition: heroPos.pos, transform: `scale(${heroPos.scale || 1})` }} />
               </div>
               {/* Stat Badges - HIDDEN ON MOBILE */}
               <div className="hidden md:block absolute -left-10 top-20 bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl space-y-2 z-20 shadow-2xl rotate-[-5deg]">
                  <p className="text-3xl font-black text-[var(--color-primary)]">15+</p>
                  <p className="text-[9px] font-black uppercase tracking-widest opacity-40">Εμπειρία</p>
               </div>
               <div className="hidden md:block absolute -right-6 bottom-20 bg-[var(--color-primary)] p-8 rounded-3xl space-y-2 z-20 shadow-2xl rotate-[5deg]">
                  <div className="w-8 h-8 text-white mb-2"><Icons.ShieldCheck /></div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-white">Εγγύηση</p>
               </div>
            </div>
        </div>
      </section>

      {/* 4. Services */}
      <section id="services" className="py-24 md:py-32 bg-white text-[var(--color-secondary)] rounded-[3rem] md:rounded-[4rem] mx-4 md:mx-6 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6">
           <div className="mb-16 md:mb-24 space-y-4">
              <span className="text-[var(--color-primary)] font-black uppercase tracking-[0.4em] text-[10px]">What we solve</span>
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase leading-none">
                ΥΠΗΡΕΣΙΕΣ <span className="text-[var(--color-primary)]">HIGH-END</span>
              </h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {services.map((service, idx) => (
                <div key={idx} className="bg-[#F8FAFC] border border-slate-100 p-8 md:p-12 rounded-[2.5rem] hover:bg-[var(--color-secondary)] hover:text-white transition-all duration-500">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[var(--color-primary)] mb-8 shadow-xl p-4">
                    {idx % 3 === 0 ? <Icons.Wrench /> : idx % 3 === 1 ? <Icons.Zap /> : <Icons.Droplets />}
                  </div>
                  <h3 className="text-2xl font-black tracking-tight mb-4 uppercase">{getLocalized(service.name)}</h3>
                  <p className="text-xs font-bold opacity-40 leading-relaxed mb-8">{getLocalized(service.description)}</p>
                  <a href={`tel:${contact?.phone}`} className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                    ΚΛΗΣΗ <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
             ))}
           </div>
        </div>
      </section>

      {/* 5. About */}
      <section id="about" className="py-24 md:py-32 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
         <div className="relative">
            <div className="aspect-square bg-white/5 border border-white/10 rounded-[4rem] p-4">
               <div className="w-full h-full rounded-[3.5rem] overflow-hidden">
                  <img src={aboutImage} className="w-full h-full object-cover grayscale opacity-40" style={{ objectPosition: aboutPos.pos }} />
               </div>
            </div>
         </div>
         <div className="space-y-12">
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase leading-none">Η ΕΜΠΕΙΡΙΑ <br/> ΜΑΣ ΣΤΟ ΧΩΡΟ</h2>
            <p className="text-xl opacity-40 leading-relaxed font-medium">Συνδυάζουμε την εμπειρία δεκαετιών με τις πιο σύγχρονες τεχνικές αποκατάστασης. Στόχος μας η ασφάλεια και η ηρεμία σας.</p>
            <div className="grid grid-cols-2 gap-10">
               {[{t:"Πιστοποίηση", d:"Safe Standard"}, {t:"Εγγύηση", d:"Work Policy"}].map((item, i) => (
                 <div key={i} className="space-y-3">
                    <h4 className="font-black text-xs uppercase tracking-widest text-[var(--color-primary)]">{item.t}</h4>
                    <p className="text-[11px] font-bold opacity-30 uppercase">{item.d}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* 6. Areas CTA */}
      <section id="areas" className="py-24 md:py-40 bg-[var(--color-primary)] text-white rounded-[3rem] md:rounded-[4rem] mx-4 md:mx-6 relative overflow-hidden text-center shadow-2xl">
         <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-12">
            <h2 className="text-4xl md:text-8xl font-black tracking-tighter uppercase leading-none">ΕΞΥΠΗΡΕΤΗΣΗ <br/> ΣΕ ΟΛΗ ΤΗΝ <br/> ΑΤΤΙΚΗ.</h2>
            <a href={`tel:${contact?.phone}`} className="inline-flex bg-[var(--color-secondary)] text-white px-12 py-8 rounded-3xl font-black text-xl uppercase tracking-widest gap-6 shadow-2xl">
              <Phone className="w-8 h-8 fill-current" /> {contact?.phone}
            </a>
         </div>
      </section>

      {/* 7. Reviews */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.slice(0, 3).map((r, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-[3rem] space-y-8">
                 <div className="flex gap-1 text-[var(--color-primary)]">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                 </div>
                 <p className="text-lg font-bold opacity-60 italic leading-relaxed">"{getLocalized(r.text)}"</p>
                 <p className="font-black text-[10px] uppercase tracking-widest">{getLocalized(r.author)}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center space-y-10">
         <div className="font-black text-xl tracking-tighter uppercase opacity-30">{getLocalized(name)} INDUSTRIAL</div>
         <div className="text-[9px] font-black uppercase tracking-widest opacity-30 flex flex-wrap justify-center gap-10">
            <span>© {new Date().getFullYear()} ENGINEERED BY MASTERTAP FACTORY</span>
         </div>
      </footer>

      {/* Industrial Mobile Dock - REFINED POSITION v2 */}
      {features?.showMobileDock !== false && (
        <div 
          key="dock-final-v2"
          className="lg:hidden fixed bottom-6 left-6 right-6 flex justify-center items-center"
          style={{ zIndex: "9999" }}
        >
          <div 
            className="bg-[#0F172A]/95 backdrop-blur-2xl border border-white/10 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative w-full overflow-visible"
            style={{ height: "64px" }}
          >
             <div className="grid grid-cols-3 h-full items-center px-10 relative">
                {/* Chat (Left) */}
                <div className="flex justify-start">
                   <button 
                     onClick={() => { setIsChatOpen(!isChatOpen); setHasNotification(false); }} 
                     className={cn("relative flex flex-col items-center justify-center transition-all", isChatOpen ? "text-[var(--color-primary)]" : "opacity-40")}
                   >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-[7px] font-black uppercase tracking-widest mt-1">Chat</span>
                      {hasNotification && !isChatOpen && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--color-primary)] rounded-full border-2 border-[#0F172A] animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
                      )}
                   </button>
                </div>

                {/* Call (Center) */}
                <div className="flex justify-center">
                   <a 
                     href={`tel:${contact?.phone}`}
                     className="w-14 h-14 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center text-white border-4 border-[#0F172A] shadow-xl animate-industrial-pulse"
                     style={{ position: "absolute", top: "-24px" }}
                   >
                     <Phone className="w-6 h-6 fill-current" />
                   </a>
                </div>

                {/* 3rd Action (Right) */}
                <div className="flex justify-end">
                   {(() => {
                      const action = features?.mobileThirdAction || { type: 'none' };
                      const actionMap = {
                        viber: { icon: MessageSquare, label: 'Viber', href: `viber://chat?number=${action.value}` },
                        whatsapp: { icon: Zap, label: 'WhatsApp', href: `https://wa.me/${action.value}` },
                        telegram: { icon: MessageCircle, label: 'Telegram', href: `https://t.me/${action.value}` },
                        email: { icon: Mail, label: 'Email', href: `mailto:${action.value}` },
                        quote: { icon: FileText, label: 'Προσφορά', href: '#contact' },
                        emergency: { icon: AlertCircle, label: 'Emergency', href: `tel:${action.value || contact?.phone}` },
                        vcard: { icon: UserPlus, label: 'Contact', href: `tel:${contact?.phone}` }, 
                        none: null
                      };
                      const item = actionMap[action.type];
                      if (!item) return <div className="w-8" />;
                      const IconComp = item.icon;
                      return (
                        <a href={item.href} className="flex flex-col items-center justify-center text-white opacity-40 transition-all">
                          <IconComp className="w-5 h-5" />
                          <span className="text-[7px] font-black uppercase tracking-widest mt-1">{item.label}</span>
                        </a>
                      );
                   })()}
                </div>
             </div>
          </div>
        </div>
      )}

      <AIChatBot 
        config={config} 
        projectId={projectId} 
        activeLang={activeLang}
        forceOpen={isChatOpen}
        onOpen={() => setIsChatOpen(true)}
        onClose={() => setIsChatOpen(false)}
        hideFloatingButton={isMobile}
        onNotification={(val) => setHasNotification(val)}
        proactive={false}
      />

      <BookingWidget config={config} projectId={projectId} activeLang={activeLang} />

      <style jsx global>{`
        @keyframes custom-pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.4); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(249, 115, 22, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(249, 115, 22, 0); }
        }
        .animate-industrial-pulse { animation: custom-pulse 2s infinite; }
      `}</style>

    </div>
  );
}
