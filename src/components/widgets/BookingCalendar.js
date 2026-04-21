"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon, Clock, ChevronRight, User, Coffee, Check, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

/**
 * BookingCalendar v2 - Premium Multi-step Experience.
 * Themeable & Animated.
 */
export const BookingCalendar = ({ className }) => {
  const [step, setStep] = useState(1); // 1: Service, 2: Staff, 3: Time, 4: Done
  const [selection, setSelection] = useState({ servicePath: null, staff: null, slot: null });

  const services = [
    { id: 1, name: "Premium Coffee Tasting", price: "€15", icon: <Coffee className="w-5 h-5" /> },
    { id: 2, name: "Private Workshop", price: "€45", icon: <Check className="w-5 h-5" /> },
    { id: 3, name: "Business Meeting", price: "€0", icon: <User className="w-5 h-5" /> },
  ];

  const staff = ["Νίκος", "Μαρία", "Γιώργος"];
  const slots = ["09:00", "11:30", "14:00", "16:30", "18:00"];

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  if (!siteConfig.features.booking.enabled) return null;

  return (
    <div className={cn("glass-panel p-8 min-h-[500px] flex flex-col justify-between relative overflow-hidden", className)}>
      {/* Background Pattern */}
      <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-3xl -z-10" />

      {/* Progress Indicator */}
      {step < 4 && (
        <div className="flex gap-1 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className={cn(
              "h-1 flex-1 rounded-full transition-all duration-500",
              step >= s ? "bg-primary" : "bg-black/5"
            )} />
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-3xl font-serif">Τι θα θέλατε σήμερα;</h2>
              <p className="text-muted-foreground text-sm uppercase tracking-widest font-black mt-2">Βήμα 1: Επιλογή Υπηρεσίας</p>
            </div>
            <div className="space-y-3">
              {services.map(s => (
                <button
                  key={s.id}
                  onClick={() => { setSelection({ ...selection, servicePath: s }); nextStep(); }}
                  className="w-full flex items-center justify-between p-5 bg-white border border-black/5 hover:border-primary/30 hover:bg-primary/[0.02] transition-all rounded-[var(--radius-input)] group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      {s.icon}
                    </div>
                    <span className="font-bold text-sm">{s.name}</span>
                  </div>
                  <span className="text-xs font-black text-muted-foreground">{s.price}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <button onClick={prevStep} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-black">
              <ArrowLeft className="w-3 h-3" /> ΠΙΣΩ
            </button>
            <h2 className="text-3xl font-serif">Με ποιον θα θέλατε;</h2>
            <div className="grid grid-cols-1 gap-3">
              {staff.map((name, i) => (
                <button
                  key={i}
                  onClick={() => { setSelection({ ...selection, staff: name }); nextStep(); }}
                  className="flex items-center gap-4 p-5 bg-white border border-black/5 hover:border-primary/30 rounded-[var(--radius-input)] transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <User className="w-6 h-6" />
                  </div>
                  <span className="font-bold tracking-tight">{name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <button onClick={prevStep} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-black">
              <ArrowLeft className="w-3 h-3" /> ΠΙΣΩ
            </button>
            <h2 className="text-3xl font-serif">Πότε σας βολεύει;</h2>
            <div className="grid grid-cols-2 gap-3">
              {slots.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { setSelection({ ...selection, slot: s }); nextStep(); }}
                  className="flex items-center justify-center gap-3 p-4 bg-white border border-black/5 hover:border-primary/30 rounded-[var(--radius-input)] transition-all group"
                >
                  <Clock className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="font-black text-xs uppercase tracking-widest">{s}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div 
            key="step4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col items-center justify-center text-center space-y-6"
          >
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-white shadow-xl">
              <Check className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-3xl font-serif">Η κράτηση ολοκληρώθηκε!</h2>
              <p className="text-muted-foreground text-sm mt-3">
                Σας περιμένουμε για το <b>{selection.servicePath.name}</b> <br /> 
                με τον/την <b>{selection.staff}</b> στις <b>{selection.slot}</b>.
              </p>
            </div>
            <button onClick={() => setStep(1)} className="btn-secondary">ΝΕΑ ΚΡΑΤΗΣΗ</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Branding */}
      {step < 4 && (
        <div className="pt-8 flex items-center justify-between border-t border-black/5">
          <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Certified MasterTap Experience</span>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="w-2 h-2 rounded-full bg-secondary opacity-20" />
            <div className="w-2 h-2 rounded-full bg-accent opacity-20" />
          </div>
        </div>
      )}
    </div>
  );
};
