"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

/**
 * SmartForm v2 - Premium Conversational Experience.
 * Minimalist, theme-aware, and high-end.
 */
export const SmartForm = ({ className }) => {
  const [status, setStatus] = useState("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus("success");
  };

  return (
    <div className={cn("glass-panel p-10 space-y-10", className)}>
      <div className="space-y-2">
        <h2 className="text-4xl font-serif">Πείτε μας ένα γεια.</h2>
        <p className="text-muted-foreground text-xs font-black uppercase tracking-[0.2em]">Ξεκινήστε μια συζήτηση μαζί μας</p>
      </div>

      <AnimatePresence mode="wait">
        {status !== "success" ? (
          <motion.form 
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit} 
            className="space-y-8"
          >
            <div className="space-y-6">
              <div className="relative group">
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="peer w-full bg-transparent border-b-2 border-black/5 py-4 outline-none focus:border-primary transition-all font-bold text-lg"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-muted-foreground pointer-events-none transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:font-black peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-[10px]">
                  ΤΟ ΟΝΟΜΑ ΣΑΣ
                </label>
              </div>

              <div className="relative group">
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="peer w-full bg-transparent border-b-2 border-black/5 py-4 outline-none focus:border-primary transition-all font-bold text-lg"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-muted-foreground pointer-events-none transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:font-black peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-[10px]">
                  ΤΟ EMAIL ΣΑΣ
                </label>
              </div>

              <div className="relative group">
                <textarea 
                  required
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="peer w-full bg-transparent border-b-2 border-black/5 py-4 outline-none focus:border-primary transition-all font-bold text-lg resize-none"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-muted-foreground pointer-events-none transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:font-black peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-[10px]">
                  ΠΩΣ ΜΠΟΡΟΥΜΕ ΝΑ ΒΟΗΘΗΣΟΥΜΕ;
                </label>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={status === "loading"}
              className="w-full btn-primary flex items-center justify-between py-6 px-10"
            >
              {status === "loading" ? (
                <Loader2 className="w-5 h-5 animate-spin mx-auto" />
              ) : (
                <>
                  <span className="text-xs font-black tracking-[0.3em]">ΑΠΟΣΤΟΛΗ ΑΙΤΗΜΑΤΟΣ</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 space-y-6"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif">Ευχαριστούμε!</h3>
              <p className="text-muted-foreground text-sm">Θα λάβετε νέα μας πολύ σύντομα.</p>
            </div>
            <button onClick={() => setStatus("idle")} className="text-[10px] font-black uppercase tracking-widest text-primary border-b border-primary/20 pb-1">
              ΕΠΙΣΤΡΟΦΗ ΣΤΗ ΦΟΡΜΑ
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
