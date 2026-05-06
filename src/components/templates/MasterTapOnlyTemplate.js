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
  MessageSquare,
  Calendar,
  ClipboardList,
  ChevronRight,
  Quote,
  Heart,
  Scissors,
  Droplet,
  Sun,
  Moon,
  Wrench,
  Mail,
  FileText
} from "lucide-react";
const Facebook = (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const Instagram = (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
const Youtube = (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 69.44 69.44 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 69.44 69.44 0 0 1-15 0 2 2 0 0 1-2-2Z"/><path d="m10 15 5-3-5-3z"/></svg>;
import { AIChatBot } from "@/components/widgets/AIChatBot";
import { BookingWidget } from "@/components/widgets/BookingWidget";
import { LanguageSwitcher } from "@/components/widgets/LanguageSwitcher";
import { motion, AnimatePresence, useInView, animate, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import CookieConsent from "@/components/widgets/CookieConsent";
import LegalModal from "@/components/widgets/LegalModal";
import { getLegalContent } from "@/lib/legal-content";

const TikTok = (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>;

function AnimatedCounter({ from = 0, to = 100 }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10px" });

  React.useEffect(() => {
    if (isInView && ref.current) {
      const target = parseFloat(String(to).replace(',', '.')) || 0;
      const node = ref.current;
      const controls = animate(from, target, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (v) => {
          const val = target % 1 === 0 ? Math.round(v) : v.toFixed(1);
          node.textContent = val.toString().replace('.', ',');
        }
      });
      return () => controls.stop();
    }
  }, [isInView, from, to]);

  return <span ref={ref}>{from.toString().replace('.', ',')}</span>;
}
function LazySection({ children, offset = "200px" }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: offset });
  
  return (
    <div ref={ref}>
      {isInView ? children : <div className="h-20" />}
    </div>
  );
}
function MagneticButton({ children, onClick, className }) {
  const ref = React.useRef(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = React.useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
    setGlowPos({ x: clientX - left, y: clientY - top });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onClick={onClick}
      className={className}
    >
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 100px at ${glowPos.x}px ${glowPos.y}px, rgba(255, 180, 0, 0.2), transparent)`
        }}
      />
      {children}
    </motion.button>
  );
}


/**
 * MasterTap Custom Template - Cinematic Version (Integrated)
 */
export default function MasterTapOnlyTemplate({ config = {}, projectId, activeLang = "el", onLangChange, slug = "home", isPreview = false }) {
  const { 
    name = "MasterTap", 
    description = "", 
    contact = {}, 
    theme = {}, 
    features = {}, 
    images = {},
    pages = {}
  } = config;

  // Smart Section Defaults: Non-home pages are empty as requested
  const defaultSections = {
    home: ['hero', 'services', 'reviews', 'ai-assistant'],
    about: ['about'],
    features: ['services'],
    pricing: ['services'],
    contact: []
  };

  const pageConfig = pages[slug] || {};
  const activeSections = pageConfig.enabled ? (pageConfig.sections || defaultSections[slug] || defaultSections.home) : (defaultSections[slug] || defaultSections.home);

  const reviews = features?.reviews || [];
  const booking = features?.booking || {};
  const services = booking?.services || [];
  const aboutUs = features?.aboutUs || null;
  
  const heroImage = images?.hero || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop';

  const [isBookingOpen, setIsBookingOpen] = React.useState(false);
  const [preSelectedServiceId, setPreSelectedServiceId] = React.useState(null);
  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const [hasNotification, setHasNotification] = React.useState(false);
  const [chatBotMessage, setChatBotMessage] = React.useState(null);
  const [isMobile, setIsMobile] = React.useState(false);
  const [legalModal, setLegalModal] = React.useState({ open: false, type: 'privacy' });

  React.useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleShowcaseQuestion = (text) => {
    setChatBotMessage({ text, timestamp: Date.now() });
    setIsChatOpen(true);
  };

  const uiData = {
    el: { 
      services: "Υπηρεσίες", about: "Σχετικά", reviews: "Αξιολογήσεις", contact: "Επικοινωνία", book: "Κλείστε Ραντεβού", call: "Καλέστε Μας", call_short: "Κλήση", city: "Αθήνα", gps: "Οδηγίες (GPS)", wisdom: "Expert Insights", open: "Ανοιχτά καθημερινά έως τις 21:00", materials: "Χρησιμοποιούμε μόνο τα κορυφαία υλικά της αγοράς για να εξασφαλίσουμε το αποτέλεσμα που σας αξίζει.", location_desc: "Το εργαστήριό μας βρίσκεται στην καρδιά της πόλης, ένας χώρος σχεδιασμένος για να σας προσφέρει την απόλυτη εξυπηρέτηση.",
      hours: "ΩΡΑΡΙΟ ΛΕΙΤΟΥΡΓΙΑΣ",
      closed: "Κλειστά",
      rights: "Με επιφύλαξη παντός δικαιώματος.",
      aboutLabel: "ΣΧΕΤΙΚΑ ΜΕ ΕΜΑΣ",
      quote: "ΠΡΟΣΦΟΡΑ",
      days: { monday: "Δευτέρα", tuesday: "Τρίτη", wednesday: "Τετάρτη", thursday: "Πέμπτη", friday: "Παρασκευή", saturday: "Σάββατο", sunday: "Κυριακή" }
    },
    en: {
      services: "Services", about: "About", reviews: "Reviews", contact: "Contact", book: "Book Now", call: "Call Us", call_short: "Call", city: "Athens", gps: "GPS Directions", wisdom: "Expert Insights", open: "Open daily until 21:00", materials: "We use only the best materials to ensure the quality you deserve.", location_desc: "Our workshop is in the heart of the city, designed for your ultimate service.",
      hours: "WORKING HOURS",
      closed: "Closed",
      rights: "All rights reserved.",
      aboutLabel: "ABOUT US",
      quote: "QUOTE",
      days: { monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday", friday: "Friday", saturday: "Saturday", sunday: "Sunday" }
    },
    uk: {
      services: "Послуги", about: "Про нас", reviews: "Відгуки", contact: "Контакти", book: "Записатись", call: "Подзвонити", call_short: "Дзвінок", city: "Афіни", gps: "Навігація (GPS)", wisdom: "Поради експертів", open: "Працюємо щодня до 21:00", materials: "Ми використовуємо лише найкращі матеріали для вашого результату.", location_desc: "Наша майстерня в центрі міста, створена для вашого комфорту.",
      hours: "ГРАФІК РОБОТИ",
      closed: "Закрито",
      rights: "Усі права захищено.",
      days: { monday: "Понеділок", tuesday: "Вівторок", wednesday: "Середа", thursday: "Чεтвεр", friday: "Π'ятниця", saturday: "Субота", sunday: "Неділя" }
    }
  };

  const ui = uiData[activeLang] || uiData.el;
  const getLocalized = (obj, key = null) => {
    // 1. Prioritize real config value from Admin Panel
    if (obj) {
      if (typeof obj === 'string') return obj;
      const val = obj[activeLang] || obj.el || obj.en;
      if (val) return val;
    }

    // 2. Hardcoded fallbacks for initial setup
    const overrides = {
      dashboardCoreTitle: { el: "Sites & AI Εργαλεία", en: "Sites & AI Tools", uk: "Сайти та AI-інструменти" },
      dashboardCoreSubtitle: { el: "MasterTap Στρατηγική & αποδοση", en: "MasterTap Strategy & Performance", uk: "Стратегія та Ефективність MasterTap" },
      dashboardStatLabel: { el: "ΜΕΣΗ ΑΥΞΗΣΗ", en: "AVERAGE INCREASE", uk: "СЕРЕДΝЄ ЗРОСТАННЯ" },
      dashboardChatbots: { el: "AI CHATBOTS", en: "AI CHATBOTS", uk: "AI ЧАТ-БОТИ" },
      dashboardBooking: { el: "ONLINE BOOKING", en: "ONLINE BOOKING", uk: "ОНЛАЙΝ-БΡΟΝЮΒΑΝΝЯ" },
      dashboardLeadForms: { el: "ΦΟΡΜΕΣ ΕΝΔΙΑΦΕΡΟΝΤΟΣ", en: "LEAD FORMS", uk: "ФОРМИ ЗАЯВОΚ" },
      pricingSectionTitle: { el: "ΕΠΙΛΕΞΤΕ ΤΗΝ ΙΣΧΥ ΣΑΣ", en: "CHOOSE YOUR POWER", uk: "ОБЕРІΤЬ СВОЮ ПОТУЖНІСТЬ" },
      pricingSectionSubtitle: { el: "ΕΠΕΝΔΥΣΗ MASTERTAP", en: "MASTERTAP INVESTMENT", uk: "ІΝΒΕΣΤИЦІЯ MASTERTAP" },
      pricingSectionDescription: { el: "Κάθε site μας διαθέτει την πανίσχυρη MasterTap AI. Εσείς επιλέγετε την ένταση και το επίπεδο διαχείρισης που χρειάζεστε.", en: "Every site we build features powerful MasterTap AI. You choose the intensity and level of management you need.", uk: "Кожен наш сайт оснащений потужним MasterTap AI. Ви обираєте інтенсивність та рівень управління, який вам потрібен." },
      currencySymbol: { el: "€", en: "$", uk: "₴" },
      methodologyTitle: { el: "Η ΜΕΘΟΔΟΣ ΜΑΣ.", en: "OUR METHODOLOGY.", uk: "НАШ ΜΕΤОД." },
      methodologySubtitle: { el: "ΣΤΡΑΤΗΓΙΚΗ MASTERTAP", en: "MASTERTAP STRATEGY", uk: "СТРАТЕГІЯ MASTERTAP" }
    };

    if (key && overrides[key]) {
      return overrides[key][activeLang] || overrides[key].el || "";
    }

    return "";
  };

  const Faucet = (p) => (
    <svg {...p} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12h10" />
      <path d="M7 12V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2-2v5" />
      <path d="M15 12h3a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z" />
      <path d="M9 5V3" />
      <path d="M16 16v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2" />
      <path d="M12 20v2" />
    </svg>
  );

  const serviceIconMap = { Sparkles, Quote, Star, Heart, Scissors, Droplet, Sun, Moon, Wrench, Faucet };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: isMobile ? 0.3 : 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const imageRevealVariant = {
    hidden: { opacity: 0, scale: 0.9, y: 100 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div 
      className="min-h-screen bg-[#000000] text-white font-sans selection:bg-white/10 relative overflow-x-hidden"
      style={{ 
        '--color-primary': theme?.colors?.primary || '#1C1C1C',
        '--color-secondary': theme?.colors?.secondary || '#1C1C1C'
      }}
    >
      {/* Grain Texture Overlay - Optimized (Static or very subtle) */}
      <div className="fixed inset-0 z-[100] pointer-events-none opacity-[0.015] bg-repeat hidden md:block" 
           style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/stardust.png")` }}>
      </div>

      {/* Mesh Gradient Atmospheric Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary/10 blur-[40px] md:blur-[120px] rounded-full will-change-transform"
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0], 
            y: [0, -40, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] bg-[#FF8C00]/5 blur-[40px] md:blur-[100px] rounded-full will-change-transform"
        />
      </div>
      <header className={cn(
        "fixed top-0 w-full z-40 bg-black/80 border-b border-white/5",
        !isMobile && "backdrop-blur-md md:backdrop-blur-2xl"
      )}>
        <div className="max-w-7xl mx-auto px-0 md:px-6 h-[80px] md:h-[125px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Logo & Name */}
            <div className="flex items-center gap-2 md:gap-4 flex-shrink-0 min-w-0 -ml-3 md:ml-0">
              <div className="relative h-[60px] md:h-[95px] w-[150px] md:w-[220px]">
                <Image 
                  src={config?.images?.logo || images?.logo || config?.logo || "/logo.png"} 
                  alt={`${getLocalized(name)} Logo`}
                  fill
                  className="object-contain transition-all duration-500"
                  sizes="(max-width: 768px) 150px, 220px"
                  priority
                />
              </div>
              <span className={cn(
                "font-sans text-sm md:text-2xl tracking-tighter font-black uppercase whitespace-nowrap pr-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-white hidden"
              )}>
                {getLocalized(name)}
              </span>
            </div>
          
          {/* Center: Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em]">
            {Object.entries(pages || {})
              .filter(([_, p]) => p.showInMenu !== false)
              .sort((a, b) => (a[1].order || 0) - (b[1].order || 0))
              .map(([key, p]) => {
                const label = getLocalized(p.label) || key;
                const path = key === 'home' ? '' : (p.slug || key);
                const isActive = slug === key;
                return (
                  <Link 
                    key={key}
                    href={isPreview ? `?project=site-${projectId}&slug=${key}` : `/${activeLang}${path ? `/${path}` : ''}`} 
                    className={cn(
                      "transition-all duration-500 relative group whitespace-nowrap",
                      isActive ? "text-blue-400" : "text-white/90 hover:text-white"
                    )}
                  >
                    <span className={cn(
                      "relative z-10",
                      isActive && "drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]"
                    )}>
                      {label}
                    </span>
                    <motion.div 
                      className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-500 group-hover:w-full"
                      initial={false}
                      animate={{ width: isActive ? "100%" : "0%" }}
                    />
                  </Link>
                );
              })}
          </nav>

          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0 -mr-3 md:mr-0 transform -translate-x-5 md:translate-x-0">
            <div className="flex items-center gap-1 md:gap-4 mr-0.5 md:mr-2 flex-shrink-0">
               {['instagram', 'facebook', 'tiktok', 'youtube'].map(key => {
                 const url = contact?.socials?.[key];
                 if (!url) return null;
                 const icons = { instagram: <Instagram />, facebook: <Facebook />, tiktok: <TikTok />, youtube: <Youtube /> };
                 return (
                   <a 
                    key={key} 
                    href={url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label={`Visit our ${key} profile`} 
                    title={`Follow us on ${key}`}
                    className="opacity-90 hover:opacity-100 hover:text-[var(--color-primary)] transition-all p-3"
                   >
                     {React.cloneElement(icons[key] || <Sparkles />, { className: "w-4 h-4 md:w-6 md:h-6", "aria-hidden": "true" })}
                   </a>
                 );
               })}
            </div>

            {features?.showLanguageSwitcher !== false && config.languages?.length > 1 && (
              <LanguageSwitcher languages={config.languages} activeLang={activeLang} onLangChange={onLangChange} />
            )}
            
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-[80px] md:pt-[125px]">
        {/* Hero Section - Interactive Scroll DNA */}
        {activeSections.includes('hero') && (
          <HeroScrollSection 
            features={features} 
            theme={theme} 
            name={name} 
            description={description} 
            getLocalized={getLocalized} 
            activeLang={activeLang}
            handleShowcaseQuestion={handleShowcaseQuestion}
            heroImage={heroImage}
            contact={contact}
            isMobile={isMobile}
          />
        )}

        {/* Section 2: The Interactive AI Dashboard (Relocated) */}
        <div className="relative z-10 w-full flex items-center justify-center px-0 md:px-6 pt-12 pb-4 md:py-48 border-t border-white/5 bg-gradient-to-b from-[#050505] via-[#070d1f] to-[#050505]">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 relative">
              <motion.div 
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.2, delayChildren: 0.2 }
                  }
                }}
                className="relative perspective-[2000px] pt-0 pb-10 flex justify-center lg:justify-start"
              >
                {/* Main Interactive Dashboard Container */}
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, scale: 0.9, rotateX: 0, rotateY: 0 },
                    show: { 
                      opacity: 1, 
                      scale: 1, 
                      rotateX: 10, 
                      rotateY: -10,
                      transition: { type: "spring", stiffness: 50, damping: 20 } 
                    }
                  }}
                  className="relative z-20 w-full max-w-md scale-[0.65] md:scale-100 origin-center"
                >
                  {/* Floating Loop Wrapper */}
                  <motion.div
                    animate={{ 
                      y: [0, -15, 0],
                      rotateX: [10, 8, 10],
                      rotateY: [-10, -12, -10]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {/* Central Core Card */}
                    <div className={cn(
                      "bg-white/5 rounded-[2rem] border border-white/10 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden",
                      !isMobile && "backdrop-blur-md md:backdrop-blur-3xl"
                    )}>
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" />
                      
                      <div className="relative z-10 space-y-8">
                        <div className="space-y-2">
                          <motion.h2 
                            variants={{
                              hidden: { opacity: 0, x: -20 },
                              show: { opacity: 1, x: 0, transition: { duration: 0.8 } }
                            }}
                            className="text-3xl font-black text-white leading-none tracking-tighter uppercase italic"
                          >
                            {getLocalized(features?.mastertapOnly?.dashboardCoreTitle, "dashboardCoreTitle") || "MASTERTAP \nSITES + AI"}
                          </motion.h2>
                          <motion.div 
                            variants={{
                              hidden: { width: 0 },
                              show: { width: 40, transition: { duration: 1, delay: 0.5 } }
                            }}
                            className="h-1 bg-blue-500" 
                          />
                          <motion.p 
                            variants={{
                              hidden: { opacity: 0 },
                              show: { opacity: 1, transition: { duration: 1, delay: 0.8 } }
                            }}
                            className="text-[10px] font-bold text-white/90 uppercase tracking-widest pt-1"
                          >
                            {getLocalized(features?.mastertapOnly?.dashboardCoreSubtitle, "dashboardCoreSubtitle") || "ΣΤΡΑΤΗΓΙΚΗ & ΑΠΟΔΟΣΗ"}
                          </motion.p>
                        </div>

                        <div className="pt-6 space-y-4">
                          <div className="flex justify-between items-end">
                            <div className="flex flex-col">
                             <span className="text-[10px] font-black text-white uppercase tracking-widest">{getLocalized(features?.mastertapOnly?.dashboardStatLabel, "dashboardStatLabel") || "ΜΕΣΗ ΑΥΞΗΣΗ"}</span>
                               <span className="text-3xl font-black text-blue-400">98%</span>
                            </div>
                            <div className="px-3 py-1.5 bg-blue-500/20 rounded-xl border border-blue-500/30">
                               <span className="text-[9px] font-black text-blue-300 uppercase tracking-widest">OPTIMIZED</span>
                            </div>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: "98%" }}
                              transition={{ duration: 2, delay: 1 }}
                              className="h-full bg-gradient-to-r from-blue-600 to-cyan-400" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Organized Micro-Cards */}
                  
                  {/* AI Chatbots (Top Right) */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, x: 80, y: -80, scale: 0.8 },
                      show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { delay: 0.5 } }
                    }}
                    className="absolute -top-12 -right-8 md:-top-24 md:-right-28 z-30"
                  >
                    <motion.div
                      animate={{ y: [0, 15, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      className={cn(
                        "bg-white/10 rounded-2xl border border-white/20 p-4 md:p-6 shadow-2xl min-w-[160px] md:min-w-[210px]",
                        !isMobile && "backdrop-blur-md md:backdrop-blur-3xl"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/40">
                          <MessageSquare className="w-6 h-6 text-white" aria-hidden="true" />
                        </div>
                        <span className="text-sm font-black text-white uppercase tracking-tighter">{getLocalized(features?.mastertapOnly?.dashboardChatbots, "dashboardChatbots") || "AI CHATBOTS"}</span>
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Online Booking (Bottom Left) */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, x: -80, y: 80, scale: 0.8 },
                      show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { delay: 0.7 } }
                    }}
                    className="absolute -bottom-12 -left-8 md:-bottom-20 md:-left-32 z-30"
                  >
                    <motion.div
                      animate={{ y: [0, -15, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className={cn(
                        "bg-white/10 rounded-2xl border border-white/20 p-4 md:p-6 shadow-2xl min-w-[170px] md:min-w-[220px]",
                        !isMobile && "backdrop-blur-md md:backdrop-blur-3xl"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/40">
                          <Calendar className="w-6 h-6 text-white" aria-hidden="true" />
                        </div>
                        <span className="text-sm font-black text-white uppercase tracking-tighter">{getLocalized(features?.mastertapOnly?.dashboardBooking, "dashboardBooking") || "ONLINE BOOKING"}</span>
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Leads / Forms (Bottom Right) */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, x: 80, y: 80, scale: 0.8 },
                      show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { delay: 0.9 } }
                    }}
                    className="absolute -bottom-16 -right-8 md:-bottom-24 md:-right-32 z-30"
                  >
                    <motion.div
                      animate={{ x: [0, 10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className={cn(
                        "bg-white/10 rounded-2xl border border-white/20 p-4 md:p-6 shadow-2xl min-w-[180px] md:min-w-[230px]",
                        !isMobile && "backdrop-blur-md md:backdrop-blur-3xl"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-green-600 flex items-center justify-center shadow-lg shadow-green-600/40">
                          <ClipboardList className="w-6 h-6 text-white" aria-hidden="true" />
                        </div>
                        <span className="text-sm font-black text-white uppercase tracking-tighter">{getLocalized(features?.mastertapOnly?.dashboardLeadForms, "dashboardLeadForms") || "ΦΟΡΜΕΣ ΕΝΔΙΑΦΕΡΟΝΤΟΣ"}</span>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.2 }
                }
              }}
              className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center lg:items-end text-center lg:text-right space-y-10"
            >
              <motion.h2 
                variants={{
                  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
                  show: { 
                    opacity: 1, 
                    y: 0, 
                    filter: "blur(0px)",
                    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
                  }
                }}
                className={`font-black uppercase tracking-tighter leading-[0.8] text-white ${
                  activeLang === 'uk' 
                    ? "text-5xl md:text-8xl lg:text-[7rem]" 
                    : "text-7xl md:text-9xl"
                }`}
              >
                {getLocalized(features?.mastertapOnly?.dashboardHeading)?.split('|').map((line, i) => (
                  <React.Fragment key={i}>
                    {i === 0 ? (
                      <>{line} <br/></>
                    ) : (
                      <motion.span 
                        key={i}
                        animate={{ 
                          textShadow: [
                            "0 0 20px rgba(59,130,246,0.2)",
                            "0 0 40px rgba(59,130,246,0.5)",
                            "0 0 20px rgba(59,130,246,0.2)"
                          ]
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-200 block"
                      >
                        {line}
                      </motion.span>
                    )}
                  </React.Fragment>
                )) || (
                  <>
                    CONTROL <br/>
                    <motion.span 
                      animate={{ 
                        textShadow: [
                          "0 0 20px rgba(59,130,246,0.2)",
                          "0 0 40px rgba(59,130,246,0.5)",
                          "0 0 20px rgba(59,130,246,0.2)"
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-200"
                    >
                      THE FUTURE
                    </motion.span>
                  </>
                )}
              </motion.h2>
              <motion.p 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } }
                }}
                className="text-xl text-white leading-relaxed font-medium max-w-lg"
              >
                {getLocalized(features?.mastertapOnly?.dashboardDescription) || "Ελέγξτε κάθε πτυχή της επιχείρησής σας με τα προηγμένα εργαλεία τεχνητής νοημοσύνης της MasterTap."}
              </motion.p>
            </motion.div>
          </div>
        </div>
        
        <MethodologyShowcase isMobile={isMobile} getLocalized={getLocalized} features={features} />

        {/* Section 4: Premium Pricing Plans */}
        <LazySection>
          <PricingSection isMobile={isMobile} getLocalized={getLocalized} features={features} activeLang={activeLang} />
        </LazySection>

        {/* Section 5: AI Assistant Showcase */}
        <LazySection>
          <AIAssistantShowcase features={features} activeLang={activeLang} onQuestionClick={handleShowcaseQuestion} ui={ui} isMobile={isMobile} />
        </LazySection>
      </main>

      {/* SaaS Premium Footer */}
      <footer id="contact" className="bg-[#050505] text-white pt-32 pb-12 px-6 border-t border-white/10 relative overflow-hidden">
        {/* Subtle glowing orb in background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Top CTA */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 pb-20 border-b border-white/10 mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter w-full md:w-2/3 leading-tight">
              {activeLang === 'el' ? 'ΕΤΟΙΜΟΙ ΝΑ ΚΥΡΙΑΡΧΗΣΕΤΕ ΣΤΟ ΜΕΛΛΟΝ;' : (activeLang === 'uk' ? 'ГОТОВІ ΚΕΡΥΒΑΤИ МАЙБУТНІМ?' : 'READY TO CONTROL THE FUTURE?')}
            </h2>
            <button 
              onClick={() => handleShowcaseQuestion(activeLang === 'el' ? 'Θέλω να ξεκινήσουμε το project μου' : 'I want to start my project')}
              className="w-full md:w-auto bg-white text-black px-10 py-5 rounded-full font-black text-[10px] md:text-xs uppercase tracking-[0.2em] hover:bg-blue-400 hover:text-white transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              {activeLang === 'el' ? 'ΕΝΑΡΞΗ PROJECT' : (activeLang === 'uk' ? 'ПОЧАТИ ПРОЕКТ' : 'START PROJECT')}
            </button>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-20 text-center md:text-left">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-6 flex flex-col items-center md:items-start">
              <div className="relative h-[100px] md:h-[120px] w-[250px] md:w-[350px]">
                <Image 
                  src={config?.images?.logo || images?.logo || config?.logo || "/logo.png"} 
                  alt={`${getLocalized(name)} Logo`}
                  fill
                  className="object-contain object-center md:object-left scale-150 md:scale-[1.8] origin-center md:origin-left transition-all duration-500"
                  sizes="(max-width: 768px) 250px, 350px"
                />
              </div>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-8">
                {['instagram', 'facebook', 'tiktok', 'youtube'].map((key) => {
                  const url = contact?.socials?.[key];
                  if (!url) return null;
                  const icons = { instagram: <Instagram />, facebook: <Facebook />, tiktok: <TikTok />, youtube: <Youtube /> };
                  return (
                    <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:-translate-y-1 transition-all group text-white">
                      {React.cloneElement(icons[key], { className: "w-5 h-5 opacity-70 group-hover:opacity-100" })}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Links Columns */}
            <div className="md:col-span-2 space-y-6 flex flex-col items-center md:items-start">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                {activeLang === 'el' ? 'ΠΑΚΕΤΑ & ΣΥΝΔΡΟΜΕΣ' : (activeLang === 'uk' ? 'ПЛАНИ ТА ПІДПИСКИ' : 'PLANS & PRICING')}
              </h4>
              <div className="flex flex-col items-center md:items-start gap-4">
                {features?.mastertapOnly?.pricing?.plans?.slice(0, 4).map((plan, i) => (
                  <span key={i} className="text-sm font-medium text-white/70 hover:text-white cursor-pointer transition-colors">
                    {getLocalized(plan.name)}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 space-y-6 flex flex-col items-center md:items-start">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">{ui.aboutLabel}</h4>
              <div className="flex flex-col items-center md:items-start gap-4">
                <span className="text-sm font-medium text-white/70 hover:text-white cursor-pointer transition-colors">{ui.contact}</span>
                {contact?.email && <a href={`mailto:${contact.email}`} className="text-sm font-medium text-white/70 hover:text-blue-400 transition-colors break-all">{contact.email}</a>}
                {contact?.phone && <a href={`tel:${contact.phone}`} className="text-sm font-medium text-white/70 hover:text-blue-400 transition-colors">{contact.phone}</a>}
              </div>
            </div>

            <div className="md:col-span-3 space-y-6 flex flex-col items-center md:items-start">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Legal & Policies</h4>
              <div className="flex flex-col items-center md:items-start gap-4">
                {config.legal?.pages?.filter(p => p.enabled).map(page => (
                  <Link key={page.id} href={`/${activeLang}/${page.slug}`} className="text-sm font-medium text-white/70 hover:text-blue-400 transition-colors">
                    {page.title[activeLang] || page.title.el}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">© {new Date().getFullYear()} {getLocalized(name)}. {ui.rights}</p>
            <a href="https://mastertap.gr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group">
              <div className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Sparkles className="w-3 h-3 text-blue-400 group-hover:text-white" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60 group-hover:text-white transition-colors">MasterTap Architecture</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Action Bar */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-[100]">
        <div className="bg-white border border-black/10 rounded-full h-20 shadow-2xl flex items-center justify-between px-6">
          <button 
            onClick={() => { setIsChatOpen(!isChatOpen); setHasNotification(false); }} 
            aria-label={isChatOpen ? "Close Chat" : "Open Chat"}
            className={cn("flex-1 flex flex-col items-center gap-1 transition-all", isChatOpen ? "text-blue-600 scale-110" : "text-black")}
          >
            <div className="relative">
              <MessageCircle className="w-6 h-6" aria-hidden="true" />
              {hasNotification && !isChatOpen && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white animate-pulse z-10" />
              )}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">Chat</span>
          </button>
          
          <div className="flex-shrink-0 px-4">
            <a href={`tel:${contact?.phone}`} aria-label="Call Now" className="w-16 h-16 bg-[#E31E24] rounded-full shadow-lg flex items-center justify-center text-white -translate-y-6 border-4 border-white transition-transform active:scale-90">
              <Phone className="w-7 h-7 fill-white" aria-hidden="true" />
            </a>
          </div>

          <button 
            onClick={() => handleShowcaseQuestion(
              activeLang === 'uk' 
                ? "Я хочу отримати безкоштовну оцінку" 
                : (activeLang === 'en' ? "I want a free estimate" : "Θέλω μια δωρεάν εκτίμηση")
            )} 
            className="flex-1 flex flex-col items-center gap-1 text-black"
            aria-label="Get Quote"
          >
            <FileText className="w-6 h-6" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">{ui.quote}</span>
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
        config={config} 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        activeLang={activeLang}
        preSelectedServiceId={preSelectedServiceId}
      />
      
      <CookieConsent lang={activeLang} primaryColor={theme?.colors?.primary || '#0066FF'} />
      <LegalModal 
        isOpen={legalModal.open} 
        onClose={() => setLegalModal({ ...legalModal, open: false })} 
        type={legalModal.type}
        content={getLegalContent(legalModal.type, activeLang)}
      />
    </div>
  );
}

function ParticleVortex() {
  const canvasRef = React.useRef(null);
  const particles = React.useRef([]);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const numParticles = isMobile ? 80 : 350;
  const rotationRef = React.useRef({ x: 0, y: 0 });
  const isInView = useInView(canvasRef, { margin: "200px" });

  React.useEffect(() => {
    const pts = [];
    for (let i = 0; i < numParticles; i++) {
      let tx, ty, tz;
      if (i < numParticles * 0.3) {
        // Central Core
        const phi = Math.acos(-1 + (2 * i) / (numParticles * 0.3));
        const theta = Math.sqrt((numParticles * 0.3) * Math.PI) * phi;
        tx = Math.cos(theta) * Math.sin(phi) * 0.5;
        ty = Math.sin(theta) * Math.sin(phi) * 0.5;
        tz = Math.cos(phi) * 0.5;
      } else {
        // Signature Vortex Wings
        const wingIdx = i - (numParticles * 0.3);
        const side = wingIdx < (numParticles * 0.7) / 2 ? 1 : -1;
        const localIdx = wingIdx % ((numParticles * 0.7) / 2);
        const grid = Math.sqrt((numParticles * 0.7) / 2);
        tx = side * (0.6 + (localIdx % grid) / grid * 1.8);
        ty = (Math.floor(localIdx / grid) / grid - 0.5) * 1.5;
        tz = 0;
      }

      pts.push({
        ix: (Math.random() - 0.5) * 3000,
        iy: (Math.random() - 0.5) * 3000,
        iz: (Math.random() - 0.5) * 3000,
        tx, ty, tz,
        size: Math.random() * 2 + 1,
        color: i % 4 === 0 ? '#ffffff' : (i % 4 === 1 ? '#ffb700' : (i % 4 === 2 ? '#ff8800' : '#ffd700')),
        alpha: Math.random() * 0.6 + 0.3
      });
    }
    particles.current = pts;
  }, []);

  const startTimeRef = React.useRef(performance.now() * 0.001);
  const lastTimeRef = React.useRef(performance.now() * 0.001);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isInView) return;
    const ctx = canvas.getContext('2d');
    let animationFrame;
    let isFocused = true;
    
    const handleFocus = () => { isFocused = true; };
    const handleBlur = () => { isFocused = false; };
    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('resize', handleResize, { passive: true });
    handleResize();

    const render = () => {
      if (!isFocused) {
        animationFrame = requestAnimationFrame(render);
        return;
      }
      const time = performance.now() * 0.001;
      const dt = time - lastTimeRef.current;
      lastTimeRef.current = time;
      const entryProgress = Math.min(1, (time - startTimeRef.current) / 2);
      // Dimension check optimized: Use canvas dimensions instead of window.innerWidth
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);
      rotationRef.current.y += dt * 0.4;
      rotationRef.current.x += dt * 0.2;
      const cosY = Math.cos(rotationRef.current.y);
      const sinY = Math.sin(rotationRef.current.y);
      const cosX = Math.cos(rotationRef.current.x);
      const sinX = Math.sin(rotationRef.current.x);
      
      // SUPER ROBUST POSITIONING: Force center to 80% width on desktop
      const isMobile = width < 768;
      const centerX = isMobile ? (width / 2) : (width * 0.82);
      const centerY = isMobile ? (height * 0.6) : (height * 0.45);
      const radius = isMobile ? (width * 0.5) : (width * 0.18);

      particles.current.forEach((p) => {
        let x1 = p.tx * radius;
        let y1 = p.ty * radius;
        let x1_r = x1 * cosY - p.tz * radius * sinY;
        let z1_r = x1 * sinY + p.tz * radius * cosY;
        x1 = x1_r;
        let y1_r = y1 * cosX - z1_r * sinX;
        let z1_f = y1 * sinX + z1_r * cosX;
        y1 = y1_r;
        
        let curX = p.ix * (1 - entryProgress) + x1 * entryProgress;
        let curY = p.iy * (1 - entryProgress) + y1 * entryProgress;
        let curZ = p.iz * (1 - entryProgress) + z1_f * entryProgress;
        
        const perspective = 1000 / (1000 + curZ);
        const screenX = centerX + curX * perspective;
        const screenY = centerY + curY * perspective;
        
        if (perspective > 0 && screenX > -50 && screenX < width + 50 && screenY > -50 && screenY < height + 50) {
          ctx.beginPath();
          ctx.arc(screenX, screenY, Math.max(0, p.size * perspective), 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha * Math.min(1, perspective);
          ctx.fill();
        }
      });
      animationFrame = requestAnimationFrame(render);
    };
    render();
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('resize', handleResize);
    };
  }, [isInView]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none" />;
}

function HeroScrollSection({ features, theme, name, description, getLocalized, activeLang, handleShowcaseQuestion, heroImage, contact, isMobile }) {
  const primaryCta = features?.mastertapOnly?.primaryCta || { el: "ΠΑΡΤΕ ΤΟΝ ΕΛΕΓΧΟ", en: "TAKE CONTROL", uk: "ВІЗЬΜΙТЬ ΚΟΗΤΡΟЛЬ" };
  const fadeUpVariant = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8 } } };

  return (
    <>
      <section className="relative bg-[#050505]">
      {/* Particle Vortex - Fixed Fullscreen Satellite */}
      <div className="absolute inset-0 pointer-events-none z-[5] hidden md:block">
        {!isMobile && <ParticleVortex />}
      </div>
      {/* Dynamic Background Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-blue-600/10 blur-[60px] md:blur-[150px] rounded-full will-change-transform" />
        <div className="absolute top-[30%] -right-[10%] w-[50%] h-[70%] bg-purple-600/10 blur-[60px] md:blur-[150px] rounded-full will-change-transform" />
      </div>

      {/* Section 1: Hero Section */}
      <div className="relative z-10 min-h-[80vh] md:min-h-screen w-full flex items-center justify-center px-0 md:px-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center py-24">
          <motion.div 
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { 
                  staggerChildren: isMobile ? 0.05 : 0.1, 
                  delayChildren: 0 
                }
              }
            }}
            className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left relative z-[60]"
          >
            <motion.div 
              variants={fadeUpVariant} 
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-8 shadow-lg",
                !isMobile && "backdrop-blur-md"
              )}
            >
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" aria-hidden="true" />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-black">
                {getLocalized(features?.mastertapOnly?.tagline) || "NEXT GENERATION TECHNOLOGY"}
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeUpVariant}
              className="text-4xl lg:text-7xl font-bold text-white tracking-tighter leading-[0.9] mb-8 uppercase"
            >
              {getLocalized(features?.mastertapOnly?.heroTitle)?.split('|').map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: isMobile ? 0.3 : 0.8, 
                      ease: [0.16, 1, 0.3, 1], 
                      delay: isMobile ? 0 : i * 0.1 
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              )) || "WEB DESIGN | REINVENTED"}
            </motion.h1>

            <motion.p 
              variants={fadeUpVariant}
              className="max-w-lg text-base md:text-lg text-white leading-relaxed mb-12 font-medium"
            >
              {getLocalized(features?.mastertapOnly?.description) || "We build websites that don't just look good—they perform. Integrated AI, seamless bookings, and cutting-edge aesthetics."}
            </motion.p>

            <motion.div variants={fadeUpVariant} className="flex flex-wrap gap-8 items-center">
              <button 
                onClick={() => handleShowcaseQuestion(getLocalized(primaryCta))}
                className="group relative px-10 py-5 bg-white text-black font-black text-xs uppercase tracking-[0.2em] rounded-xl overflow-hidden transition-transform active:scale-95 shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-glint" aria-hidden="true" />
                <span className="relative z-10">{getLocalized(primaryCta)}</span>
              </button>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-4 hidden lg:block" />
        </div>
      </div>
      </section>
    </>
  );
}


function MethodologyShowcase({ isMobile, getLocalized, features }) {
  const [activeStep, setActiveStep] = React.useState(0);
  
  const steps = [
    {
      id: "01",
      title: getLocalized?.(features?.mastertapOnly?.methodologyStep1Title) || "ΘΕΜΕΛΙΑ",
      desc: getLocalized?.(features?.mastertapOnly?.methodologyStep1Desc) || "Σχεδιάζουμε την ψηφιακή σας βάση με έμφαση στην αισθητική και την ταχύτητα.",
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      id: "02",
      title: getLocalized?.(features?.mastertapOnly?.methodologyStep2Title) || "ΜΗΧΑΝΗ AI",
      desc: getLocalized?.(features?.mastertapOnly?.methodologyStep2Desc) || "Ενσωματώνουμε τεχνητή νοημοσύνη που αυτοματοποιεί τις πωλήσεις σας.",
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      id: "03",
      title: getLocalized?.(features?.mastertapOnly?.methodologyStep3Title) || "ΣΤΡΑΤΗΓΙΚΗ",
      desc: getLocalized?.(features?.mastertapOnly?.methodologyStep3Desc) || "Βελτιστοποιούμε την απόδοση για μέγιστη ανάπτυξη και κέρδος.",
      color: "text-green-500",
      bg: "bg-green-500/10"
    }
  ];

  if (isMobile) {
    return (
      <section className="py-24 bg-black px-6 relative overflow-hidden">
        <div className="absolute top-0 left-10 w-px h-full bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 opacity-20" />
        
        <div className="relative z-10 space-y-20">
          <div className="mb-16">
            <span className="text-blue-500 font-black tracking-[0.3em] text-[10px] uppercase block mb-2">{getLocalized(features?.mastertapOnly?.methodologySubtitle, "methodologySubtitle") || "ΣΤΡΑΤΗΓΙΚΗ MASTERTAP"}</span>
            <h2 className="text-4xl font-black text-white uppercase italic italic">{getLocalized(features?.mastertapOnly?.methodologyTitle, "methodologyTitle") || "Η ΜΕΘΟΔΟΣ ΜΑΣ."}</h2>
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative pl-16"
            >
              {/* Step Number Bubble */}
              <div className={cn(
                "absolute left-0 top-0 w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm border border-white/10 shadow-xl",
                step.bg, step.color
              )}>
                {step.id}
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-black text-white uppercase italic tracking-tight">{step.title}</h3>
                <p className="text-white/60 text-base leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>

              {/* Decorative Big Number Background */}
              <span className="absolute -right-4 -bottom-8 text-8xl font-black text-white/[0.03] select-none italic pointer-events-none">
                {step.id}
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <span className="text-blue-500 font-black tracking-[0.3em] text-[10px] uppercase block mb-4">{getLocalized(features?.mastertapOnly?.methodologySubtitle, "methodologySubtitle") || "ΣΤΡΑΤΗΓΙΚΗ MASTERTAP"}</span>
          <h2 className="text-5xl md:text-8xl font-black text-white uppercase italic tracking-tighter">{getLocalized(features?.mastertapOnly?.methodologyTitle, "methodologyTitle") || "Η ΜΕΘΟΔΟΣ ΜΑΣ."}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: Big Visual Reveal */}
          <div className="lg:col-span-7 relative aspect-square flex items-center justify-center">
             <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="relative"
                >
                  <span className="text-[250px] md:text-[450px] font-black text-white/[0.03] leading-none select-none italic">
                    {steps[activeStep].id}
                  </span>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                     <h3 className={cn("text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-4", steps[activeStep].color)}>
                       {steps[activeStep].title}
                     </h3>
                     <p className="text-white/60 text-lg md:text-xl max-w-md font-medium leading-relaxed">
                       {steps[activeStep].desc}
                     </p>
                  </div>
                </motion.div>
             </AnimatePresence>
          </div>

          {/* Right: Interactive List */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                onMouseEnter={() => setActiveStep(i)}
                className={cn(
                  "p-8 rounded-[2.5rem] border transition-all duration-500 cursor-pointer group",
                  activeStep === i 
                    ? "bg-white/5 border-white/10 shadow-2xl scale-[1.02]" 
                    : "bg-transparent border-transparent opacity-40 hover:opacity-100"
                )}
              >
                <div className="flex items-center gap-6">
                  <span className={cn("font-black text-xs transition-colors", activeStep === i ? step.color : "text-white")}>
                    {step.id}
                  </span>
                  <h4 className="text-2xl font-black text-white uppercase italic tracking-tight">
                    {step.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection({ isMobile, getLocalized, features, activeLang }) {
  const pricingFeatures = features?.mastertapOnly?.pricing || {};
  
  const defaultPlans = [
    {
      name: "CORE",
      tagline: "ΨΗΦΙΑΚΗ ΠΑΡΟΥΣΙΑ",
      price: "1,490",
      setup: "One-time setup",
      color: "from-blue-600 to-blue-400",
      features: [
        "Παράδοση σε 24 Ώρες",
        "Full Mobile Friendly",
        "150 Smart Interactions / μήνα",
        "Email Notifications",
        "Βασικό Dashboard",
        "1 Γλώσσα Περιεχομένου"
      ],
      btn: "ΞΕΚΙΝΗΣΤΕ ΤΩΡΑ"
    },
    {
      name: "PERFORMANCE",
      tagline: "AI ΑΥΤΟΜΑΤΙΣΜΟΣ",
      price: "2,890",
      setup: "7-Day Free Trial",
      color: "from-purple-600 to-purple-400",
      featured: true,
      features: [
        "Όλα τα CORE χαρακτηριστικά",
        "1.000 Smart Interactions / μήνα",
        "AI Booking & Leads",
        "Telegram Notification Bot",
        "Automated Email Alerts",
        "3 Γλώσσες Περιεχομένου"
      ],
      btn: "ΑΠΟΚΤΗΣΤΕ ΤΗΝ ΙΣΧΥ"
    },
    {
      name: "ELITE",
      tagline: "ΣΤΡΑΤΗΓΙΚΗ ΥΠΕΡΟΧΗ",
      price: "4,500",
      setup: "Full Custom Scale",
      color: "from-green-600 to-green-400",
      features: [
        "Όλα τα PERFORMANCE χαρακτηριστικά",
        "5.000 Smart Interactions / μήνα",
        "GBP Management (Negative Filter)",
        "Telegram Service Bot",
        "Priority 24/7 Support",
        "Unlimited Languages"
      ],
      btn: "ΚΥΡΙΑΡΧΗΣΤΕ ΣΤΗΝ ΑΓΟΡΑ"
    }
  ];

  const plans = (pricingFeatures.plans && pricingFeatures.plans.length > 0 ? pricingFeatures.plans : defaultPlans).map((plan, idx) => {
    const defaultPlan = defaultPlans[idx] || {};
    return {
      ...defaultPlan,
      ...plan,
      name: getLocalized(plan.name) || plan.name || defaultPlan.name,
      tagline: getLocalized(plan.tagline) || plan.tagline || defaultPlan.tagline,
      price: getLocalized(plan.price) || plan.price || defaultPlan.price,
      setup: getLocalized(plan.setup) || plan.setup || defaultPlan.setup,
      btn: getLocalized(plan.btn) || plan.btn || defaultPlan.btn,
      features: (Array.isArray(plan.features) ? plan.features : getLocalized(plan.features)) || defaultPlan.features || []
    };
  });

  return (
    <section className="relative z-10 w-full bg-[#050505] py-16 md:py-40 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 md:mb-32">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-400 text-[10px] font-black uppercase tracking-[0.5em] mb-4"
          >
            {getLocalized(pricingFeatures.sectionSubtitle) || "ΕΠΕΝΔΥΣΗ MASTERTAP"}
          </motion.div>
          <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-8">
            {getLocalized(pricingFeatures.sectionTitle) || (
              <>ΕΠΙΛΕΞΤΕ ΤΗΝ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-green-500">ΙΣΧΥ ΣΑΣ</span></>
            )}
          </h2>
          <p className="text-white text-lg md:text-xl max-w-3xl font-medium">
            {getLocalized(pricingFeatures.sectionDescription) || "Κάθε site μας διαθέτει την πανίσχυρη MasterTap AI. Εσείς επιλέγετε την ένταση και το επίπεδο διαχείρισης που χρειάζεστε."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={!isMobile ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              whileHover={!isMobile ? { y: -20 } : {}}
              className={cn(
                "relative p-12 rounded-[4rem] border transition-all duration-700 overflow-hidden group h-full flex flex-col",
                isMobile && "!opacity-100 !transform-none !visible",
                plan.featured 
                  ? "bg-white/[0.05] border-white/20 shadow-2xl scale-105 z-20" 
                  : "bg-white/[0.02] border-white/5 z-10"
              )}
            >
              {plan.featured && (
                <div className="absolute top-5 right-5 md:top-8 md:right-12 bg-purple-600 text-white text-[9px] font-black px-4 py-1.5 rounded-full z-30 uppercase tracking-widest shadow-lg shadow-purple-600/20">
                  ΠΡΟΤΕΙΝΟΜΕΝΟ
                </div>
              )}

              {/* Background Glow */}
              <div className={cn(
                "absolute -top-24 -right-24 w-64 h-64 blur-[100px] opacity-20 transition-opacity group-hover:opacity-40",
                plan.color.includes("blue") ? "bg-blue-600" : plan.color.includes("purple") ? "bg-purple-600" : "bg-green-600"
              )} />

              <div className="relative z-10 flex-grow">
                <div className="mb-12">
                  <span className={cn("text-[10px] font-black tracking-[0.4em] mb-4 block", plan.featured ? "text-purple-400" : "text-white")}>
                    {plan.tagline}
                  </span>
                  <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-white text-xl font-light">{getLocalized(pricingFeatures.currencySymbol, "currencySymbol") || "€"}</span>
                    <span className="text-5xl font-black text-white">{plan.price}</span>
                  </div>
                  <div className={cn("text-[10px] font-bold uppercase tracking-widest mt-2 block", plan.featured ? "text-purple-400" : "text-blue-400")}>
                    {plan.setup}
                  </div>
                </div>

                <div className="space-y-6 mb-16">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-4 group/item">
                      <div className={cn("w-1.5 h-1.5 rounded-full mt-2 bg-white/40 group-hover/item:scale-150 transition-transform", plan.featured && "bg-purple-500/60")} />
                      <span className="text-white/95 group-hover/item:text-white transition-colors text-sm font-medium leading-tight">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "w-full py-6 rounded-2xl font-black text-xs tracking-widest transition-all relative overflow-hidden group/btn",
                  plan.featured 
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20" 
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <span className="relative z-10">{plan.btn}</span>
                {plan.featured && (
                  <motion.div 
                    animate={{ x: ['100%', '-100%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                  />
                )}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Support Note */}
        <div className="mt-12 md:mt-32 pt-10 md:pt-16 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left opacity-90">
           <div className="space-y-2">
             <div className="text-[10px] font-black text-white uppercase tracking-widest">
               {getLocalized(pricingFeatures.footerNote1Title) || "HOSTING & SSL"}
             </div>
             <p className="text-xs">
               {getLocalized(pricingFeatures.footerNote1Desc) || "Περιλαμβάνονται σε όλα τα ενεργά πακέτα συνδρομής."}
             </p>
           </div>
           <div className="space-y-2">
             <div className="text-[10px] font-black text-white uppercase tracking-widest">
               {getLocalized(pricingFeatures.footerNote2Title) || "SETUP FEE: €299"}
             </div>
             <p className="text-xs">
               {getLocalized(pricingFeatures.footerNote2Desc) || "Καλύπτει την κατοχύρωση domain και το αρχικό configuration της MasterTap AI."}
             </p>
           </div>
           <div className="space-y-2">
             <div className="text-[10px] font-black text-white uppercase tracking-widest">
               {getLocalized(pricingFeatures.footerNote3Title) || "SUPPORT"}
             </div>
             <p className="text-xs">
               {getLocalized(pricingFeatures.footerNote3Desc) || "Πρόσβαση στο MasterTap Help Center 24/7."}
             </p>
           </div>
        </div>
      </div>
    </section>
  );
}

const Zap = (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const TrendingUp = (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>;

function AIAssistantShowcase({ features, activeLang, onQuestionClick, ui, isMobile }) {
  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;
  const showcase = features?.aiShowcase || {
    title: { el: "Έχεις απορίες; Ρώτα μας.", en: "Have questions? Ask us.", uk: "Маєте запитання? Запитайте нас." },
    subtitle: { el: "Ο ψηφιακός μας βοηθός είναι εδώ 24/7...", en: "Our digital assistant is here 24/7...", uk: "Наш цифровий помічник тут 24/7..." },
    questions: {
      el: ["Ποιες είναι οι τιμές σας;", "Τι ώρες είστε ανοιχτά;", "Πού ακριβώς βρίσκεστε;", "Πόσο διαρκεί μια επίσκεψη;"]
    }
  };
  const statusLabels = { el: "ΠΑΝΤΑ ΔΙΑΘΕΣΙΜΟ", en: "ALWAYS AVAILABLE", uk: "ЗАВЖДИ ДОСТΥΠНИЙ" };
  const questions = (showcase.questions?.[activeLang] || showcase.questions?.['el'] || []).filter(q => q && q.trim() !== "");

  return (
    <section className="py-16 md:py-32 px-6 bg-black">
      <div className={cn(
        "max-w-5xl mx-auto bg-white/5 p-12 md:p-24 rounded-[4rem] text-center space-y-12 shadow-2xl border border-white/10 relative overflow-hidden",
        !isMobile && "backdrop-blur-md md:backdrop-blur-3xl"
      )}>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-50" />
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className={cn(
              "flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/5 shadow-sm",
              !isMobile && "backdrop-blur-md"
            )}>
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90">{statusLabels[activeLang] || statusLabels.en}</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-black uppercase tracking-tight text-white">{getLocalized(showcase.title)}</h2>
          {getLocalized(showcase.subtitle) && <p className="text-lg md:text-xl font-medium text-white max-w-2xl mx-auto leading-relaxed">{getLocalized(showcase.subtitle)}</p>}
        </div>
        <div className={cn("grid gap-4 mx-auto", questions.length === 1 ? "grid-cols-1 max-w-xl" : "grid-cols-1 md:grid-cols-2 max-w-3xl")}>
          {questions.map((q, i) => (
            <motion.button 
              key={i} 
              initial={false}
              animate={{ opacity: 1, x: 0, y: 0 }}
              whileHover={!isMobile ? { y: -4, borderColor: 'var(--color-primary)', boxShadow: '0 20px 40px rgba(255, 255, 255, 0.05)' } : {}} 
              whileTap={{ scale: 0.98 }} 
              onClick={() => onQuestionClick(q)} 
              className={cn(
                "flex items-center gap-5 p-6 rounded-3xl border border-white/5 bg-white/5 text-left transition-all group relative overflow-hidden",
                isMobile && "!opacity-100 !transform-none !visible"
              )}
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-primary)] transition-colors duration-500">
                <MessageCircle className="w-5 h-5 text-white/40 group-hover:text-white" />
              </div>
              <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{q}</span>
              <div className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0"><ChevronRight className="w-4 h-4 text-[var(--color-primary)]" /></div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
