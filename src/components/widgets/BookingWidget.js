"use client";

import React, { useState } from "react";
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Clock, 
  Calendar, 
  User, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Phone,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Premium Booking Widget
 * Responsive, multi-step, and fully parameterized via config.
 */
export const BookingWidget = ({ isOpen, onClose, config, projectId, activeLang = "el" }) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [formData, setFormData] = useState({ name: "", phone: "" });

  const ui = {
    el: { step: "Bήμα", of: "από", h1: "Επιλέξτε Υπηρεσία", h2: "Επιλέξτε Ημερομηνία", h3: "Επιλέξτε Ώρα", h4: "Στοιχεία Επικοινωνίας", h5: "Επιτυχία!", available: "Διαθέσιμες Ημερομηνίες", time: "Επιλέξτε Ώρα", apr: "Απρ", name: "Ονοματεπώνυμο", phone: "Τηλέφωνο Επικοινωνίας", summary: "Σύνοψη Ραντεβού", success: "Το ραντεβού σας έκλεισε!", sms: "Θα λάβετε σύντομα ένα SMS επιβεβαίωσης.", back: "Επιστροφη στο Studio", next: "ΣΥΝΕΧΕΙΑ", placeholderName: "π.χ. Μαρία Παπαδοπούλου", placeholderPhone: "π.χ. +30 698..." },
    en: { step: "Step", of: "of", h1: "Select Service", h2: "Select Date", h3: "Select Time", h4: "Contact Details", h5: "Success!", available: "Available Dates", time: "Select Time", apr: "Apr", name: "Full Name", phone: "Phone Number", summary: "Booking Summary", success: "Your appointment is booked!", sms: "You will receive an SMS confirmation shortly.", back: "Back to Studio", next: "CONTINUE", placeholderName: "e.g. John Doe", placeholderPhone: "e.g. +30 698..." },
    uk: { step: "Крок", of: "з", h1: "Виберіть послугу", h2: "Дата та час", h3: "Контактні дані", h4: "Успішно!", available: "Доступні дати", time: "Виберіть час", apr: "Кві", name: "Повне ім'я", phone: "Номер телефону", summary: "Деталі бронювання", success: "Ваш запис створено!", sms: "Ви незабаром отримаєте SMS-підтвердження.", back: "Назад до студії", next: "ДАЛІ", placeholderName: "напр. Іван Іванов", placeholderPhone: "напр. +30 698..." }
  }[activeLang] || ui.el;

  const services = config?.features?.booking?.services || [];
  const primaryColor = config?.theme?.colors?.primary || "#C5A059";

  const [loading, setLoading] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverMessage, setServerMessage] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);

  // 1. Generate real available days based on Admin config
  const daysAhead = config?.features?.booking?.days_ahead || 30;
  const workingDays = config?.features?.booking?.working_days || [1,2,3,4,5,6];

  const availableDays = Array.from({ length: daysAhead }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    let dayOfWeek = d.getDay();
    if (dayOfWeek === 0) dayOfWeek = 7;
    
    if (!workingDays.includes(dayOfWeek)) return null;

    const dayName = d.toLocaleDateString(activeLang === 'el' ? 'el-GR' : 'en-US', { weekday: 'short' });
    return {
      day: d.getDate(),
      dayName: dayName.replace('.', ''),
      month: d.toLocaleDateString(activeLang === 'el' ? 'el-GR' : 'en-US', { month: 'short' }),
      dateStr: d.toISOString().split('T')[0]
    };
  }).filter(Boolean);

  // 2. Fetch Slots when Date, Service, or Project changes
  React.useEffect(() => {
    if (selectedDate && selectedService && projectId) {
      fetchSlots();
    }
  }, [selectedDate, selectedService, projectId]);

  const fetchSlots = async () => {
    setLoadingSlots(true);
    setAvailableSlots([]); // Clear previous slots while loading
    setSelectedTime(null); // Reset choice
    try {
      const duration = selectedService.duration || "60";
      const res = await fetch(`/api/bookings/availability?projectId=${projectId}&date=${selectedDate}&duration=${encodeURIComponent(duration)}`);
      const data = await res.json();
      if (res.ok) {
        setAvailableSlots(data.slots || []);
      }
    } catch (e) {
      console.error("Error fetching slots:", e);
    } finally {
      setLoadingSlots(false);
    }
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleBooking = async () => {
    setLoading(true);
    try {
      // Helper to parse "60'" into 60
      const parseDurToInt = (d) => {
        if (typeof d === 'number') return d;
        return parseInt(d?.toString().replace(/'/g, '').replace(/[^0-9]/g, '')) || 60;
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId,
          customerName: formData.name,
          customerPhone: formData.phone,
          serviceName: getLocalized(selectedService?.name),
          durationMinutes: parseDurToInt(selectedService?.duration),
          date: selectedDate, // ISO string
          time: selectedTime,
          lang: activeLang
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setServerMessage(data.message);
      setIsSuccess(true);
    } catch (e) {
      alert("Booking failed: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setIsSuccess(false);
      setSelectedService(null);
      setSelectedDate(null);
      setSelectedTime(null);
      setFormData({ name: "", phone: "" });
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-8 border-b border-black/5 flex items-center justify-between bg-[#FAF9F6]">
            <div>
              {!isSuccess && <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-1">{ui.step} {step} {ui.of} 4</p>}
              <h3 className="text-2xl font-serif italic tracking-tight">
                {isSuccess ? ui.h5 : (
                  <>
                    {step === 1 && ui.h1}
                    {step === 2 && ui.h2}
                    {step === 3 && ui.h3}
                    {step === 4 && ui.h4}
                  </>
                )}
              </h3>
            </div>
            <button onClick={resetAndClose} className="w-12 h-12 rounded-full hover:bg-black/5 flex items-center justify-center transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-8 bg-white">
            {isSuccess ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center space-y-6">
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center"><CheckCircle2 className="w-6 h-6 text-green-500" /></div>
                <div className="space-y-2 px-6">
                  <h4 className="text-3xl font-serif italic">{ui.h5}</h4>
                  <p className="text-base font-bold text-primary">{serverMessage}</p>
                </div>
                <button onClick={resetAndClose} className="bg-black text-white px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest">{ui.back}</button>
              </motion.div>
            ) : (
              <>
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    {services.map((service) => (
                      <button 
                        key={service.id} 
                        onClick={() => { 
                          setSelectedService(service); 
                          setSelectedDate(null); // RESET SUBSEQUENT STEPS
                          setSelectedTime(null);
                          nextStep(); 
                        }} 
                        className={cn("w-full p-6 rounded-[2rem] border transition-all flex items-center justify-between group", selectedService?.id === service.id ? "border-[#C5A059] bg-[#C5A059]/5" : "border-black/5 bg-white hover:border-black/20")}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-[#FAF9F6] flex items-center justify-center text-[#C5A059]"><Sparkles className="w-5 h-5" /></div>
                          <div className="text-left">
                            <p className="font-serif text-lg tracking-tight">{getLocalized(service.name)}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black text-[#C5A059] uppercase tracking-widest">{getLocalized(service.price)}</span>
                              <span className="text-[10px] font-bold opacity-30 uppercase tracking-widest">•</span>
                              <span className="text-[10px] font-bold opacity-30 uppercase tracking-widest">{getLocalized(service.duration)}</span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 opacity-20 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="grid grid-cols-5 gap-2">
                      {availableDays.map(d => (
                        <button 
                          key={d.dateStr} 
                          onClick={() => { 
                            setSelectedDate(d.dateStr); 
                            setSelectedTime(null); // RESET TIME ON DATE CHANGE
                            nextStep(); 
                          }} 
                          className={cn("py-3 rounded-xl border text-sm font-bold transition-all flex flex-col items-center justify-center", selectedDate === d.dateStr ? "bg-black text-white border-black" : "border-black/5 hover:bg-black/5 text-black/60")}
                        >
                          <span className="text-[7px] font-black uppercase tracking-tighter opacity-40 mb-1">{d.dayName}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-[8px] opacity-60 uppercase">{d.month}</span>
                            <span className="text-xs">{d.day}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <div className="flex items-center justify-between px-2">
                       <p className="text-[10px] font-black uppercase tracking-widest opacity-40">{ui.time}</p>
                       <button onClick={fetchSlots} className="text-[9px] font-bold text-[#C5A059] uppercase tracking-wider hover:underline flex items-center gap-1">
                         <Loader2 className={cn("w-3 h-3", loadingSlots && "animate-spin")} />
                         ΑΝΑΝΕΩΣΗ
                       </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {loadingSlots ? (
                        <div className="col-span-3 py-10 flex flex-col items-center justify-center gap-3 opacity-20">
                          <Loader2 className="w-6 h-6 animate-spin" /><p className="text-[10px] uppercase font-black tracking-widest">Searching Slots...</p>
                        </div>
                      ) : availableSlots.length > 0 ? (
                        availableSlots.map(time => (
                          <button key={time} onClick={() => { setSelectedTime(time); nextStep(); }} className={cn("py-3 rounded-2xl border text-sm font-medium transition-all flex items-center justify-center gap-2", selectedTime === time ? "border-[#C5A059] bg-[#C5A059]/5 text-[#C5A059]" : "border-black/5 hover:bg-black/5 text-black/60")}>
                            <Clock className="w-3 h-3" />{time}
                          </button>
                        ))
                      ) : (
                        <div className="col-span-3 py-10 text-center border border-dashed border-black/10 rounded-[2rem] opacity-30">
                          <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Δεν υπάρχουν διαθέσιμες ώρες</p>
                          <button onClick={fetchSlots} className="mt-2 text-[8px] font-black underline uppercase tracking-widest">Δοκιμαστε ξανα</button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 text-black">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">{ui.name}</label>
                      <div className="relative"><User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 opacity-20 text-black" /><input autoFocus type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder={ui.placeholderName} className="w-full bg-[#FAF9F6] border-0 rounded-3xl py-5 px-14 text-sm font-bold outline-none" /></div>
                    </div>
                    <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">{ui.phone}</label><div className="relative"><Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 opacity-20 text-black" /><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder={ui.placeholderPhone} className="w-full bg-[#FAF9F6] border-0 rounded-3xl py-5 px-14 text-sm font-bold outline-none" /></div></div>
                    <div className="p-6 bg-[#FAF9F6] rounded-[2rem] border border-black/5 flex items-start gap-4 mt-8">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm"><Calendar className="w-5 h-5 text-[#C5A059]" /></div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-30">{ui.summary}</p>
                        <p className="text-sm font-bold">{getLocalized(selectedService?.name)} ({getLocalized(selectedService?.duration)})</p>
                        <p className="text-xs opacity-50 font-medium capitalize">
                          {selectedDate && new Date(selectedDate).toLocaleDateString(activeLang === 'el' ? 'el-GR' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' })}, {selectedTime}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </div>

          {!isSuccess && (
            <div className="p-8 border-t border-black/5 bg-[#FAF9F6] flex gap-4">
              {step > 1 && (
                <button disabled={loading} onClick={prevStep} className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center hover:bg-black/5 transition-all text-black"><ChevronLeft className="w-6 h-6" /></button>
              )}
              {step === 4 && (
                <button disabled={loading || !formData.name || !formData.phone} onClick={handleBooking} className="flex-1 rounded-full py-5 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-4 bg-black text-white disabled:opacity-20 shadow-xl">
                  {loading ? <Clock className="w-4 h-4 animate-spin" /> : <>{ui.next}<ArrowRight className="w-4 h-4" /></>}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
